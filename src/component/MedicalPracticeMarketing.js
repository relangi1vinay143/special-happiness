import React,{useState} from 'react'
import './MedicalPracticeMarketing.css'
function MedicalPracticeMarketing() {
  const [hover, setHover] = useState(false);
  
    const paragraph =
      "Attract new patients and grow your practice with marketing tools that help you manage your online presence, reputation, and website, all from one place.";
  
    const listOperations = (
      <ul className='MedicalPracticeMarketing_ul'>
        <li><img src="/images/checked.png" className="MedicalPracticeMarketing_checked_icon_logo" />Custom website that reflects your brand</li>
        <li><img src="/images/checked.png" className="MedicalPracticeMarketing_checked_icon_logo" />Up-to-date profiles across Google and more</li>
        <li><img src="/images/checked.png" className="MedicalPracticeMarketing_checked_icon_logo" />AI-powered replies that respond to reviews in seconds</li>
        <li><img src="/images/checked.png" className="MedicalPracticeMarketing_checked_icon_logo" />AI insights that reveal trends and improve retention</li>
        <a href="https://www.tebra.com/marketing"><button className="MedicalPracticeMarketing_btn">Learn More</button></a>
      </ul>
    );
  
    return (
      <div
        className="MedicalPracticeMarketing_background"
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}
      >
  
        <div className='MedicalPracticeMarketing_adjustment'>
          <img src="https://www.tebra.com/tebranew/_next/static/media/mpm.c0d8002d.svg" alt="In_Valid" className='MedicalPracticeMarketing_setascope' />
          <h3>Medical Practice Marketing</h3>
        </div>
  
  
        <div className="MedicalPracticeMarketing_content_container">
          {hover ? listOperations : <p className="MedicalPracticeMarketing_paragraph">{paragraph}</p>}
        </div>
  
  
        <div className='MedicalPracticeMarketing_image_container'>
          <img
            src='/images/MedicalPracticeMarketing.png'
            alt="constant"
            className='MedicalPracticeMarketing_account_created_img'
            style={{
              opacity: hover ? 0.3 : 1,
              transition: 'opacity 0.3s ease'
            }}
          />
        </div>
      </div>
    );
  }
export default MedicalPracticeMarketing;