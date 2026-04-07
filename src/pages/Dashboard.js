import React, { useMemo, useState } from "react";
import ImageUpload from "../components/ImageUpload";
import SchemeCard from "../components/SchemeCard";

const schemesByCondition = {
  green: [
    {
      name: "Crop Growth Advisory",
      description:
        "Best suited for healthy green fields with ongoing crop growth and monitoring.",
    },
    {
      name: "PM Krishi Sinchayee Yojana",
      description:
        "Supports irrigation planning and water-use efficiency for active crop areas.",
    },
    {
      name: "Soil Health Card Scheme",
      description:
        "Helps maintain soil balance and improve nutrition for healthy crops.",
    },
  ],
  dry: [
    {
      name: "PM Fasal Bima Yojana",
      description:
        "Provides crop insurance support for stressed land and weather-related risk.",
    },
    {
      name: "Micro Irrigation Support",
      description:
        "Helps improve watering efficiency for dry or moisture-starved land.",
    },
    {
      name: "Rashtriya Krishi Vikas Yojana",
      description:
        "Supports farm development projects that improve recovery and productivity.",
    },
  ],
};

function Dashboard({ initialTab }) {
  const [analysis, setAnalysis] = useState(null);

  const showSchemesFirst = useMemo(() => initialTab === "schemes", [initialTab]);
  const schemes = analysis ? schemesByCondition[analysis.condition] : [];

  return (
    <section className="dashboard-section">
      <h2>Farmer Dashboard</h2>

      <div className="dashboard-cards">
        <article className="dashboard-card">
          <h3>🖼️ Upload Land Image</h3>
          <p>Upload crop/land photo and review land condition.</p>
        </article>

        <article className="dashboard-card">
          <h3>📋 Scheme Recommendation</h3>
          <p>Get relevant schemes based on land condition results.</p>
        </article>

        <article className="dashboard-card">
          <h3>⛅ Weather Updates</h3>
          <p>Placeholder: Daily weather alerts for your location.</p>
        </article>
      </div>

      <div className={`dashboard-grid ${showSchemesFirst ? "reverse-layout" : ""}`}>
        <ImageUpload onAnalyze={setAnalysis} />

        <section className="feature-panel">
          <h3>Scheme Recommendation</h3>
          {analysis ? (
            <>
              <p className="result-text">
                Land Condition: <strong>{analysis.label}</strong>
              </p>
              <p className="analysis-note">
                Pixel match confidence: <strong>{analysis.confidence}%</strong>
              </p>
              <div className="scheme-list">
                {schemes.map((scheme) => (
                  <SchemeCard
                    key={scheme.name}
                    name={scheme.name}
                    description={scheme.description}
                  />
                ))}
              </div>
            </>
          ) : (
            <p>
              Upload an image to view recommended schemes for the detected land condition.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}

export default Dashboard;
