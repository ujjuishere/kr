import React from "react";

function SchemeCard({ name, description }) {
  return (
    <article className="scheme-card">
      <h4>{name}</h4>
      <p>{description}</p>
      <button type="button" className="secondary-btn">
        Learn More
      </button>
    </article>
  );
}

export default SchemeCard;
