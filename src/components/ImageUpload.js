import React, { useState } from "react";

function ImageUpload({ onAnalyze }) {
  const [imagePreview, setImagePreview] = useState(null);

  const analyzeImage = (source) =>
    new Promise((resolve, reject) => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
          reject(new Error("Unable to access image data"));
          return;
        }

        context.drawImage(image, 0, 0);
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);

        let greenScore = 0;
        let dryScore = 0;

        for (let index = 0; index < data.length; index += 16) {
          const red = data[index];
          const green = data[index + 1];
          const blue = data[index + 2];

          if (green > red * 1.1 && green > blue * 1.1 && green > 70) {
            greenScore += 1;
          } else {
            dryScore += 1;
          }
        }

        const condition = greenScore >= dryScore ? "green" : "dry";
        resolve({
          condition,
          label: condition === "green" ? "Green / Healthy Crop" : "Dry / Low Moisture",
          confidence:
            greenScore + dryScore === 0
              ? 0
              : Math.round((Math.max(greenScore, dryScore) / (greenScore + dryScore)) * 100),
        });
      };

      image.onerror = () => reject(new Error("Unable to load selected image"));
      image.src = source;
    });

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();

      reader.onload = async () => {
        const imageData = reader.result;
        setImagePreview(imageData);

        try {
          const result = await analyzeImage(imageData);
          onAnalyze(result);
        } catch (error) {
          onAnalyze({
            condition: "dry",
            label: "Dry / Low Moisture",
            confidence: 0,
          });
        }
      };

      reader.onerror = () => {
        onAnalyze({
          condition: "dry",
          label: "Dry / Low Moisture",
          confidence: 0,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="feature-panel">
      <h3>Upload Land Image</h3>
      <p>Upload a land or crop image and the app will classify it as green or dry.</p>

      <label className="file-label" htmlFor="land-image">
        Choose Image
      </label>
      <input
        id="land-image"
        type="file"
        accept="image/*"
        className="file-input"
        onChange={handleImageChange}
      />

      {imagePreview && (
        <img src={imagePreview} alt="Uploaded land preview" className="preview-image" />
      )}
    </section>
  );
}

export default ImageUpload;
