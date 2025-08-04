import React, { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    console.log("Uploading file:", file.name);

    // Uncomment below if backend exists
    /*
    fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        console.log("Success:", data);
      })
      .catch(err => {
        console.error("Error:", err);
      });
    */
  };

  return (
    <div className="file-upload-container">
      <h2>📤 File Upload App</h2>

      <label className="custom-file-upload">
        <input type="file" onChange={handleFileChange} />
        📁 Choose File
      </label>

      {file && (
        <div className="preview">
          <p><strong>Selected:</strong> {file.name}</p>
          {file.type.startsWith("image/") && (
            <img src={URL.createObjectURL(file)} alt="preview" />
          )}
        </div>
      )}

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default App;
