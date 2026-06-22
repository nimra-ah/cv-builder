import { useState } from "react";
import "../styles/Education.css";

function Education({ educationList, setEducationList }) {
  const [isEditing, setIsEditing] = useState(true);

  function addEducation() {
    setEducationList([
      ...educationList,
      {
        school: "",
        studyTitle: "",
        startDate: "",
        endDate: "",
      },
    ]);
  }

  function removeEducation(index) {
    const updatedList = educationList.filter((_, i) => i !== index);

    setEducationList(updatedList);
  }

  function handleChange(index, e) {
    const updatedList = [...educationList];

    updatedList[index][e.target.name] = e.target.value;

    setEducationList(updatedList);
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
        <h2 className="section-title">Educational Experience</h2>

        <p className="section-subtitle">Add your educational background.</p>
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="entry-list">
            {educationList.map((education, index) => (
              <div key={index} className="entry-card">
                {educationList.length > 1 && (
                  <button type="button" onClick={() => removeEducation(index)}>
                    Remove
                  </button>
                )}

                <label>School Name</label>
                <input
                  required
                  type="text"
                  name="school"
                  placeholder="School Name"
                  value={education.school}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>Title of Study</label>
                <input
                  required
                  type="text"
                  name="studyTitle"
                  placeholder="Title of Study"
                  value={education.studyTitle}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>Date of Study</label>
                <label>From</label>
                <input
                  type="date"
                  name="startDate"
                  value={education.startDate}
                  onChange={(e) => handleChange(index, e)}
                />

                <label>To</label>
                <input
                  type="date"
                  name="endDate"
                  value={education.endDate}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>
            ))}
          </div>

          <button type="button" onClick={addEducation}>
            Add Education
          </button>

          <button type="submit">Save Education</button>
        </form>
      ) : (
        <div className="info-display">
          {educationList.map((education, index) => (
            <div key={index} className="info-card">
              <h3>{education.studyTitle}</h3>

              <p>
                <span className="info-label">School:</span>
                {education.school}
              </p>

              <p>
                <span className="info-label">From:</span>
                {education.startDate}
              </p>

              <p>
                <span className="info-label">To:</span>
                {education.endDate}
              </p>
            </div>
          ))}

          <button className="edit-btn" onClick={handleEdit}>
            Edit Education
          </button>
        </div>
      )}
    </section>
  );
}

export default Education;
