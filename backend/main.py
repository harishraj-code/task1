import bcrypt
from pathlib import Path
from uuid import uuid4

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.orm import Session

import models
import schemas
from database import engine, Base, get_db

app = FastAPI(title="Project Management System")
UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
ALLOWED_IMAGE_TYPES = [".jpg", ".jpeg", ".png", ".webp"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploaded_images")

Base.metadata.create_all(bind=engine)

if engine.dialect.name == "postgresql":
    with engine.begin() as connection:
        connection.execute(text("ALTER TABLE projects ALTER COLUMN user_id DROP NOT NULL"))

@app.get("/")
def home():
    return {"message": "Project Management API is running"}

@app.post("/auth/register", response_model=schemas.UserResponse)
def register(user: schemas.UserRegister, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    hashed_password = bcrypt.hashpw(
        user.password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    new_user = models.User(
        name=user.name,
        email=user.email,
        password=hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@app.post("/auth/login", response_model=schemas.UserResponse)
def login(credentials: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        models.User.email == credentials.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    password_check = bcrypt.checkpw(
        credentials.password.encode("utf-8"),
        user.password.encode("utf-8")
    )

    if not password_check:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return user


@app.post("/projects/upload", response_model=schemas.ProjectResponse, status_code=201)
async def upload_project(
    image: UploadFile = File(...),
    title: str = Form(...),
    description: str = Form(...),
    tools_used: str = Form(""),
    tags: str = Form(""),
    db: Session = Depends(get_db)
):
    extension = Path(image.filename or "").suffix.lower()
    if extension not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Upload a JPG, JPEG, PNG, or WEBP image")

    image_name = f"{uuid4().hex}{extension}"
    image_file_path = UPLOAD_DIR / image_name
    image_path = f"/uploads/{image_name}"
    image_file_path.write_bytes(await image.read())

    project = models.Project(
        title=title,
        description=description,
        tools_used=tools_used,
        tags=tags,
        image_path=image_path
    )
    db.add(project)
    db.commit()
    db.refresh(project)

    return project


@app.get("/projects/", response_model=list[schemas.ProjectResponse])
def get_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).order_by(models.Project.created_at.desc()).all()


@app.delete("/projects/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db)
):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    image_file_path = UPLOAD_DIR / Path(project.image_path).name
    db.delete(project)
    db.commit()

    if image_file_path.exists():
        image_file_path.unlink()

    return {"message": "Project deleted"}
