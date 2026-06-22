import { useState } from "react";
import "../styles/GeneralInfo.css";

function GeneralInfo({ generalInfo, setGeneralInfo }) {
  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    setGeneralInfo({
      ...generalInfo,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
  }
  return (
    <section className="cv-section">
      <div className="section-header">
        <h2 className="section-title">General Information</h2>

        <p className="section-subtitle">Enter your personal details.</p>
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="general-card">
            <input
              required
              name="name"
              type="text"
              placeholder="Enter your Name"
              value={generalInfo.name}
              onChange={handleChange}
            />
            <input
              required
              name="email"
              type="text"
              placeholder="Enter your Email"
              value={generalInfo.email}
              onChange={handleChange}
            />
            <input
              required
              name="phone"
              type="text"
              placeholder="Enter your phone no."
              value={generalInfo.phone}
              onChange={handleChange}
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="info-display">
          <div className="info-card">
            <h3 className="user-name">{generalInfo.name}</h3>

            <p className="info-item">
              <span className="info-label">Email:</span>
              {generalInfo.email}
            </p>

            <p className="info-item">
              <span className="info-label">Phone:</span>
              {generalInfo.phone}
            </p>
          </div>

          <button className="edit-btn" onClick={handleEdit}>
            Edit Information
          </button>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;
