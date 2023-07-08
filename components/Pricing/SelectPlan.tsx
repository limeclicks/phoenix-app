import React from "react";
import pricingStyles from "../../styles/Pricing.module.scss";

const SelectPlan = ({ personalMonthlyAnnual, planTitle, onClick, price }) => {
  return (
    <>
      <div className={pricingStyles.planIndividual} onClick={onClick}>
        <div className={pricingStyles.planType}>
          <span>Select Plan</span>
          <p className={pricingStyles.planName}>{planTitle}</p>
        </div>
        <div className={pricingStyles.planPriceDuration}>
          <span className={pricingStyles.planAmount}>${price}</span>
          <span className={pricingStyles.planDuration}>
            /Month<sup>{personalMonthlyAnnual == "Annually" ? "*" : ""}</sup>
          </span>
        </div>
      </div>
      <small>
        <strong>
          {personalMonthlyAnnual == "Annually"
            ? `$${Math.round(price * 12)} / Year`
            : ""}
        </strong>
      </small>
    </>
  );
};

export default SelectPlan;
