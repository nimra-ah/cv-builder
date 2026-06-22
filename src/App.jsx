import { useState } from "react";
import "./styles/App.css";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import CVPreview from "./components/CVPreview";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [educationList, setEducationList] = useState([
    {
      school: "",
      studyTitle: "",
      startDate: "",
      endDate: "",
    },
  ]);

  const [experienceList, setExperienceList] = useState([
    {
      company: "",
      position: "",
      fromDate: "",
      toDate: "",
      responsibilities: "",
    },
  ]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-brand">
            <span className="app-brand__dot"></span>
            CV Builder
          </div>

          <h1 className="app-title">CV Builder</h1>

          <p className="app-subtitle">Build your professional CV with ease.</p>
        </div>
      </header>

      <main className="app-main">
        <div className="cv-stack">
          <GeneralInfo
            generalInfo={generalInfo}
            setGeneralInfo={setGeneralInfo}
          />
          <Education
            educationList={educationList}
            setEducationList={setEducationList}
          />
          <Experience
            experienceList={experienceList}
            setExperienceList={setExperienceList}
          />
          <CVPreview
            generalInfo={generalInfo}
            educationList={educationList}
            experienceList={experienceList}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
