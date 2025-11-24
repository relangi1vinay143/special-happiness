import React,{useState} from 'react'
import './PatientExperience.css'
function PatientExperience() {
  const [hover, setHover] = useState(false);
  
    const paragraph =
      "Modern tools that make it easier for patients to book, communicate, and share feedback. Fully integrated with your EHR and patient communication workflows.";
  
    const listOperations = (
      <ul className='PatientExperience_ul'>
        <li><img src="/images/checked.png" className="PatientExperience_checked_icon_logo" />Online scheduling and appointment reminders</li>
        <li><img src="/images/checked.png" className="PatientExperience_checked_icon_logo" />Digital intake that reduces waiting room time</li>
        <li><img src="/images/checked.png" className="PatientExperience_checked_icon_logo" />HIPAA-compliant two-way messaging</li>
        <li><img src="/images/checked.png" className="PatientExperience_checked_icon_logo" />Smart reminders that reduce no-shows</li>
        <a href="https://www.tebra.com/patient-experience"><button className="PatientExperience_btn">Learn More</button></a>
      </ul>
    );
  
    return (
      <div
        className="PatientExperience_background"
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}
      >
  
        <div className='PatientExperience_adjustment'>
          <img src="https://www.tebra.com/tebranew/_next/static/media/pe.a349bc1e.svg" alt="In_Valid" className='PatientExperience_setascope' />
          <h3>Patient Experience</h3>
        </div>
  
  
        <div className="PatientExperience_content_container">
          {hover ? listOperations : <p className="PatientExperience_paragraph">{paragraph}</p>}
        </div>
  
  
        <div className='PatientExperience_image_container'>
          <img
            src='/images/PatientExperience.png'
            alt="constant"
            className='PatientExperience_account_created_img'
            style={{
              opacity: hover ? 0.3 : 1,
              transition: 'opacity 0.3s ease'
            }}
          />
        </div>
      </div>
    );
  }

export default PatientExperience