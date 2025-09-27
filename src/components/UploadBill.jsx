import React, { useRef, useState } from "react";
import Tesseract from "tesseract.js";

export default function UploadBill({ goToStep, setItems }) {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setProgress(0);

    try {
     
      const { data: { text } } = await Tesseract.recognize(file, "eng", {
        logger: (m) => {
          if (m.status === "recognizing text") {
            setProgress(Math.floor(m.progress * 100));
          }
        },
      });

      console.log("Extracted text:", text);

      // Parse items: name + price 
      const lines = text.split("\n").map(l => l.trim()).filter(l => l);
      const items = [];

      lines.forEach(line => {
        // will match: "NAME ... PRICE"
        const match = line.match(/([A-Za-z ]+)\s+([\d.]+)/);
        if (match) {
          items.push({
            name: match[1].trim(),
            price: parseFloat(match[2])
          });
        }
      });

      // if (items.length === 0) {
      //   items.push({ name: "Sample Item", price: 100 });
      // }

      setItems(items);
      goToStep(2);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to parse the bill. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCameraScan = () => fileInputRef.current.click();

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFileUpload({ target: { files: e.dataTransfer.files } });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1>Scan.Tap.Split</h1>
      <p>Upload your bill or scan to automatically extract items</p>

      {loading && <p>Processing... {progress}%</p>}

      <label
        htmlFor="file-upload"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{
          border: "2px dashed gray",
          borderRadius: "12px",
          padding: "40px",
          margin: "20px auto",
          cursor: "pointer",
          width: "60%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <p>Drag & Drop / Click to Upload</p>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </label>

      <button className="buttons" onClick={handleCameraScan}>
        Scan with Camera
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileUpload}
      />

      <button className="buttons" onClick={() => goToStep(2)}>
        Continue
      </button>
    </div>
  );
}
