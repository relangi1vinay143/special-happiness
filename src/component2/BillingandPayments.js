import React, { useState } from 'react';
import './BillingandPayments.css';
function BillingandPayments() {
    const [hover, setHover] = useState(false);

    const paragraph =
        "Simplified medical billing, insurance claims processing, and patient payments, all built into your workflow to help reduce denials and get paid with less effort.";

    const listOperations = (
        <ul className='BillingandPayments_ul'>
            <li><img src="/images/checked.png" className="BillingandPayments_checked_icon_logo" />Practice management</li>
            <li><img src="/images/checked.png" className="BillingandPayments_checked_icon_logo" />Real-time insurance eligibility</li>
            <li><img src="/images/checked.png" className="BillingandPayments_checked_icon_logo" />Claims management</li>
            <li><img src="/images/checked.png" className="BillingandPayments_checked_icon_logo" />Patient payments</li>
            <a href="https://www.tebra.com/billing-payments"><button className="BillingandPayments_btn">Learn More</button></a>
        </ul>
    );

    return (
        <div
            className="BillingandPayments_Background"
            onMouseOver={() => setHover(true)}
            onMouseOut={() => setHover(false)}
        >

            <div className='BillingandPayments_adjustment'>
                <img src="https://www.tebra.com/tebranew/_next/static/media/bp.d22abd5e.svg" alt="In_Valid" className='BillingandPayments_setascope' />
                <h3>Billing and Payments</h3>
            </div>


            <div className="BillingandPayments_content_container">
                {hover ? listOperations : <p className="BillingandPayments_paragraph">{paragraph}</p>}
            </div>


            <div className='BillingandPayment_image_container'>
                <img
                    src='/images/BillingAndPayments.png'
                    alt="constant"
                    className='BillingandPayments_account_created_img'
                    style={{
                        opacity: hover ? 0.3 : 1,
                        transition: 'opacity 0.3s ease'
                    }}
                />
            </div>
        </div>
    );
}

export default BillingandPayments;