import { useState } from "react";
import { Plus, X } from "lucide-react";
import "./UploadPopup.css";

function UploadPopup({ closePopup, saveProject }) {
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tools, setTools] = useState("");
  const [tags, setTags] = useState("");

  function handleImage(event) {
    setImage(event.target.files[0]);
  }

  function handleUpload(event) {
    event.preventDefault();

    if (!image) {
      alert("Please select an image");
      return;
    }

    const project = {
      image: URL.createObjectURL(image),
      title: title,
      description: description,
      tools: tools,
      tags: tags
    };

    saveProject(project);
    closePopup();
  }

  return (
    <div className="popup-background">
      <div className="upload-popup">
        <button className="close-button" onClick={closePopup}>
          <X size={22} />
        </button>
        <div className="popup-image">
          {image ? (
            <img src={URL.createObjectURL(image)} alt="Project" />
          ) : (
            <label htmlFor="project-image">
              <Plus size={25} />
            </label>
          )}
          <input
            type="file"
            id="project-image"
            accept="image/*"
            onChange={handleImage}
            hidden />
        </div>

        <form className="popup-form" onSubmit={handleUpload}>
          <h3>Upload Your Works</h3>
          <input
            type="text"
            placeholder="Enter your project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required />
          <textarea
            placeholder="Add some Details about your project"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required />
          <input
            type="text"
            placeholder="Add Your Tools used"
            value={tools}
            onChange={(e) => setTools(e.target.value)} />
          <input
            type="text"
            placeholder="Add some tags for people find easily"
            value={tags}
            onChange={(e) => setTags(e.target.value)} />

          <div className="popup-buttons">
            <button type="button" className="cancel-button" onClick={closePopup}>
              Cancel
            </button>
            <button type="submit" className="upload-button">
              {image ? "Update" : "Upload"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UploadPopup;
