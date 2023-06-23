import React from "react";
import pricingStyles from "../../styles/Pricing.module.scss";

const LeftPanelPersonal = () => {
  return (
    <div className={pricingStyles.pricingLeftSec}>
      <div className={pricingStyles.headingWithIcon}>
        <span
          className={
            pricingStyles.headingIcon + " " + pricingStyles.personalPlanIcon
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22.651"
            height="22.654"
            viewBox="0 0 22.651 22.654"
          >
            <g id="Group_2" data-name="Group 2" transform="translate(1 1)">
              <path
                id="Path_4"
                data-name="Path 4"
                d="M726.184,386.175l-7.511,4.51v1.377a.691.691,0,0,0,.689.689h19.274a.691.691,0,0,0,.689-.689v-1.377h0l-7.511-4.506"
                transform="translate(-718.673 -372.097)"
                fill="none"
                stroke="#1a1c1d"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <path
                id="Path_5"
                data-name="Path 5"
                d="M736.215,372.989a8.3,8.3,0,0,0,2.818-6.04v-4.018c-.406-2.282-3.16-4.02-5.63-4.02h0c-2.471,0-5.224,1.738-5.629,4.02v4.018a8.289,8.289,0,0,0,2.818,6.038"
                transform="translate(-723.075 -358.911)"
                fill="none"
                stroke="#1a1c1d"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </g>
          </svg>
        </span>
        <h3>Personal Plan</h3>
      </div>
      <p className={pricingStyles.plansDesc}>
        The Personal Plan is perfect for you if you’re creating and publishing
        videos or podcasts on your personal web channels. This is a single user
        account.<br></br>
        <br></br>A Personal License does not include sponsored media, work for
        hire or allow anyone else to use your work. If you are creating work for
        use by a business or client, please select Commercial Media.
      </p>
      <div className={pricingStyles.plansFeatures}>
        <div className={pricingStyles.featureInclude}>
          <h4>What it&apos;s good for:</h4>
          <ul>
            <li>
              Web streaming on social media (YouTube, Vimeo, Instagram etc)
            </li>
            <li>YouTube monetization for your personal account</li>
            <li>Personal video projects, school projects</li>
          </ul>
        </div>
        <div className={pricingStyles.featureNotInclude}>
          <h4>What it&apos;s not for:</h4>
          <ul>
            <li>Promoting a product service or brand</li>
            <li>Videos created for a business or a client’s business</li>
            <li>Digital ads</li>
            <li>
              TV, Radio, Video On Demand (Netflix, Hulu, Amazon Prime etc)
            </li>
            <li>Games & Apps</li>
            <li>Theatrical release</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LeftPanelPersonal;
