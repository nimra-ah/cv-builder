import { useState } from "react";
import "../styles/Experience.css";

function Experience({ experienceList, setExperienceList }) {
  const [isEditing, setIsEditing] = useState(true);

  function addExperience() {
    setExperienceList([
      ...experienceList,
      {
        company: "",
        position: "",
        fromDate: "",
        toDate: "",
        responsibilities: "",
      },
    ]);
  }

  function removeExperience(index) {
    const updatedList = experienceList.filter((_, i) => i !== index);

    setExperienceList(updatedList);
  }

  function handleChange(index, e) {
    const updatedList = [...experienceList];

    updatedList[index][e.target.name] = e.target.value;

    setExperienceList(updatedList);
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
        <h2 className="section-title">Practical Experience</h2>

        <p className="section-subtitle">Add your work experience.</p>
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="entry-list">
            {experienceList.map((experience, index) => (
              <div key={index} className="entry-card">
                {experienceList.length > 1 && (
                  <button type="button" onClick={() => removeExperience(index)}>
                    Remove
                  </button>
                )}

                <label>Company Name</label>
                <input
                  required
                  type="text"
                  name="company"
                  placeholder="Google"
                  value={experience.company}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>Position Title</label>
                <input
                  required
                  type="text"
                  name="position"
                  placeholder="Frontend Developer"
                  value={experience.position}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>From Date</label>
                <input
                  required
                  type="date"
                  name="fromDate"
                  value={experience.fromDate}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>To Date</label>
                <input
                  required
                  type="date"
                  name="toDate"
                  value={experience.toDate}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>Responsibilities</label>
                <textarea
                  required
                  name="responsibilities"
                  placeholder="Describe your responsibilities..."
                  value={experience.responsibilities}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>
            ))}
          </div>

          <button type="button" onClick={addExperience}>
            Add Experience
          </button>

          <button type="submit">Save Experience</button>
        </form>
      ) : (
        <div className="info-display">
          {experienceList.map((experience, index) => (
            <div key={index} className="info-card">
              <h3>{experience.position}</h3>

              <p>
                <span className="info-label">Company:</span>
                {experience.company}
              </p>

              <p>
                <span className="info-label">From:</span>
                {experience.fromDate}
              </p>

              <p>
                <span className="info-label">To:</span>
                {experience.toDate}
              </p>

              <p>
                <span className="info-label">Responsibilities:</span>
                {experience.responsibilities}
              </p>
            </div>
          ))}

          <button className="edit-btn" onClick={handleEdit}>
            Edit Experience
          </button>
        </div>
      )}
    </section>
  );
}

export default Experience;
