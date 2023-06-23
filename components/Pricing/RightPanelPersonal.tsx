import { Spin } from "antd";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setStatus } from "../../store/authSlice";
import { setIsLoading } from "../../store/pricingSlice";
import { getCheckOutLink } from "../../store/services/payments";
import pricingStyles from "../../styles/Pricing.module.scss";
import SelectPlan from "./SelectPlan";

const RightPanelPersonal = ({ type }) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { plans, isLoading } = useSelector((state: RootState) => {
    return state.pricing;
  });

  const [personalMonthlyAnnual, setPersonalMonthlyAnnual] =
    useState("Annually");

  const handlePersonalMonthlyAnnual = (type) => {
    setPersonalMonthlyAnnual(type);
  };

  const checkOutStripe = async (priceId) => {
    if (!user) {
      dispatch(setStatus("in"));
      return;
    }
    dispatch(setIsLoading(true));
    const resp = await getCheckOutLink(priceId);
    dispatch(setIsLoading(false));
    router.push(resp.url);
  };

  return (
    <Spin spinning={isLoading}>
      <div
        className={pricingStyles.pricingRightSec}
        style={{ boxShadow: "0 0 6px 0 rgb(0 0 0 / 16%)", borderRadius: 20 }}
      >
        <div className={pricingStyles.planBillingWrapper}>
          <div className="billingFrequency">
            <span>Billing Frequency</span>
            <div className="toggleButton">
              <input
                id="toggle-on"
                className="toggle toggleLeft"
                name="toggle"
                value="false"
                type="radio"
                checked={personalMonthlyAnnual == "Annually" ? true : false}
                onClick={() => handlePersonalMonthlyAnnual("Annually")}
              />
              <label htmlFor="toggle-on" className="movingBtn">
                Annually
              </label>
              <input
                id="toggle-off"
                className="toggle toggleRight"
                name="toggle"
                value="true"
                type="radio"
                checked={personalMonthlyAnnual == "Annually" ? false : true}
                onClick={() => handlePersonalMonthlyAnnual("Monthly")}
              />
              <label htmlFor="toggle-off" className="movingBtn">
                Monthly
              </label>
            </div>
            <em>Save 33% with an annual plan</em>
          </div>
          <div className={pricingStyles.planSelect}>
            <p className={pricingStyles.selectText}>Select:</p>

            {plans.map((plan) => {
              if (plan.type == type) {
                return (
                  <SelectPlan
                    key={plan.name}
                    personalMonthlyAnnual={personalMonthlyAnnual}
                    planTitle={plan.name}
                    price={
                      personalMonthlyAnnual == "Annually"
                        ? plan.yearlyPrice
                        : plan.monthlyPrice
                    }
                    onClick={() => {
                      personalMonthlyAnnual == "Annually"
                        ? checkOutStripe(plan.yearlyPriceID)
                        : checkOutStripe(plan.monthlyPriceID);
                    }}
                  />
                );
              }
            })}
            <br></br>
            {
              <small className={pricingStyles.billingNote}>
                *Monthly rates when billed annually
              </small>
            }
          </div>
        </div>
      </div>
    </Spin>
  );
};

export default RightPanelPersonal;
