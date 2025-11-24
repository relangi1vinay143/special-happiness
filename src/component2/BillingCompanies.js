import React, { useState } from 'react';
import './BillingCompanies.css';

function BillingCompanies() {
    const [hover, setHover] = useState(false);

    const paragraph =
        "Get more clients, collect more revenue, and run more efficiently with purpose-built tools that simplify billing operations.";

    const listOperations = (
        <ul className='BillingCompanies_ul'>
            <li><img src="/images/checked.png" className="BillingCompanies_checked_icon_logo" />Centralized management across multiple practices</li>
            <li><img src="/images/checked.png" className="BillingCompanies_checked_icon_logo" />Automation for eligibility, claims, and follow-up</li>
            <li><img src="/images/checked.png" className="BillingCompanies_checked_icon_logo" />Streamlined revenue collection</li>
            <li><img src="/images/checked.png" className="BillingCompanies_checked_icon_logo" />Real-time analytics and reporting</li>
            <a href="https://www.tebra.com/theintake/billing-company" target="_blank" rel="noopener noreferrer"><button className="BillingCompanies_btn">Learn More</button></a>
        </ul>
    );

    return (
        <div
            className="BillingCompanies_Background"
            onMouseOver={() => setHover(true)}
            onMouseOut={() => setHover(false)}
        >

            <div className='BillingCompanies_adjustment'>
                <img src="https://www.tebra.com/tebranew/_next/static/media/bc.cf356d43.svg" alt="In_Valid" className='BillingCompanies_setascope' />
                <h3>Billing Companies</h3>
            </div>


            <div className="BillingCompanies_content_container">
                {hover ? listOperations : <p className="BillingCompanies_paragraph">{paragraph}</p>}
            </div>


            <div className='BillingCompanies_image_container'>
                <img
                    src='/images/BillingCompanies.png'
                    alt="constant"
                    className='BillingCompanies_account_created_img'
                    style={{
                        opacity: hover ? 0.3 : 1,
                        transition: 'opacity 0.3s ease'
                    }}
                />
            </div>
        </div>
    );
}
export default BillingCompanies;  