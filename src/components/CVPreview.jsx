import "../styles/CVPreview.css";

function CVPreview({ generalInfo, educationList, experienceList }) {
  return (
    <section className="cv-section preview-section">
      <div className="section-header">
        <h2 className="section-title">CV Preview</h2>
        <p className="section-subtitle">
          Live preview of your professional CV.
        </p>
      </div>

      <div className="cv-preview">
        {/* Header */}
        <div className="preview-header">
          <h1>{generalInfo.name || "Your Name"}</h1>

          <div className="preview-contact">
            <span>{generalInfo.email || "Email"}</span>
            <span>{generalInfo.phone || "Phone"}</span>
          </div>
        </div>

        {/* Education */}
        <div className="preview-section-block">
          <h2>Education</h2>

          {educationList.map((education, index) => (
            <div key={index} className="preview-item">
              <h3>{education.studyTitle || "Study Title"}</h3>

              <p>{education.school || "School / University"}</p>

              <span>
                {education.startDate || "Start"} - {education.endDate || "End"}
              </span>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="preview-section-block">
          <h2>Experience</h2>

          {experienceList.map((experience, index) => (
            <div key={index} className="preview-item">
              <h3>{experience.position || "Position Title"}</h3>

              <p>{experience.company || "Company Name"}</p>

              <span>
                {experience.fromDate || "From"} - {experience.toDate || "To"}
              </span>

              <p className="responsibility">
                {experience.responsibilities ||
                  "Your responsibilities will appear here"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CVPreview;
