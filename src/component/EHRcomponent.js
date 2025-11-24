import React, { useState } from 'react';
import './EHRcomponent.css';

function EHRcomponent() {
  const [hover, setHover] = useState(false);

  const paragraph =
    "At the heart of Tebra's platform is a cloud-based EHR that streamline clinical documentation, helping you chart faster and more accurately. With AI Note Assist, your notes practically write themselves, freeing you up to focus on patient care.";

  const listOperations = (
    <ul className='EHR_ul'>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />Complete patient history</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />AI-generated clinical notes</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />Electronic prescriptions</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />Telehealth</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />Provider scheduling</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />Electronic labs</li>
      <li><img src="/images/checked.png" className="EHR_checked_icon_logo" />MACRA/MIPS support</li>
      <a href="https://www.tebra.com/ehr-software"><button className="EHR_btn" traget="">Learn More</button></a>
    </ul>
  );

  return (
    <div
      className="EHR_Background"
      onMouseOver={() => setHover(true)}
      onMouseOut={() => setHover(false)}
    >

      <div className='EHR_adjustment'>
        <img src="https://www.tebra.com/tebranew/_next/static/media/ehr.a5180656.svg" alt="In_Valid" className='EHR_setascope' />
        <h3>EHR</h3>
      </div>


      <div className="EHR_content_container">
        {hover ? listOperations : <p className="EHR_paragraph">{paragraph}</p>}
      </div>


      <div className='EHR_image_container'>
        <img
          src='/images/account_creater_image.png'
          alt="constant"
          className='EHR_account_created_img'
          style={{
            opacity: hover ? 0.3 : 1,
            transition: 'opacity 0.3s ease'
          }}
        />
      </div>
    </div>
  );
}

export default EHRcomponent;
