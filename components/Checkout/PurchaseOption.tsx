import React, { useState } from "react";
import { Card, RadioChangeEvent, Spin } from "antd";
import SelectPlan from "./SelectPlan";
import ProsCons from "./propsCons";
import {
  setDrawerStatus,
  setIsLoading,
  setStripePopup,
} from "../../store/checkoutSlice";
import { useDispatch } from "react-redux";
import { RootState } from "../../store";
import { useSelector } from "react-redux";
import {
  getCheckOutLink,
  getCheckOutUpdateLink,
} from "../../store/services/payments";

const options = [
  { label: "Annually", value: "annually", disabled: false },
  { label: "Monthly", value: "monthly", disabled: false },
];

const PurchaseOption = ({ type }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { plans, isLoading } = useSelector(
    (state: RootState) => state.checkout
  );
  const [plan, setPlan] = useState("annually");

  const handlePlanChange = (value) => {
    setPlan(value);
  };

  const handlePlanSelect = ({ target: { value } }: RadioChangeEvent) => {
    dispatch(setStripePopup(true));
    dispatch(setDrawerStatus(false));
  };

  const checkOutStripe = async (priceId) => {
    if (user && user.stripeSubscriptionStatus == "active") {
      dispatch(setIsLoading(true));
      const resp = await getCheckOutUpdateLink(priceId);
      dispatch(setIsLoading(false));
      window.location = resp.url;
    } else {
      dispatch(setIsLoading(true));
      const resp = await getCheckOutLink(priceId);
      dispatch(setIsLoading(false));
      window.location = resp.url;
    }
  };

  return (
    <div>
      <Spin spinning={isLoading}>
        <Card>
          <h5
            className="unlimited-songs 
          text-center"
            style={{ textAlign: "center" }}
          >
            Unlimited Songs
          </h5>
          <p
            // className="text-center"
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: "#999999",
              textAlign: "center",
            }}
          >
            Subscription
          </p>
          <p
            // className="text-center"
            style={{
              fontSize: 16,
              color: "#000000",
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            Billing Frequency
          </p>
          <div
            className="text-center options-buttons"
            style={{ textAlign: "center" }}
          >
            <div className="toggleButton">
              <input
                id="toggle-on"
                className="toggle toggleLeft"
                name="toggle"
                value="false"
                type="radio"
                checked={plan == "annually" ? true : false}
                onClick={() => handlePlanChange("annually")}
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
                checked={plan == "annually" ? false : true}
                onClick={() => handlePlanChange("monthly")}
              />
              <label htmlFor="toggle-off" className="movingBtn">
                Monthly
              </label>
            </div>
          </div>
          {plans.map((planItem) => {
            if (planItem.type == type) {
              return (
                <>
                  <SelectPlan
                    key={planItem.monthlyPriceID}
                    price={
                      plan == "annually"
                        ? planItem.yearlyPrice
                        : planItem.monthlyPrice
                    }
                    name={planItem.name}
                    value={plan == "annually" ? "Month" : "Month"}
                    isAnnual={plan == "annually"}
                    onClick={() => {
                      plan == "annually"
                        ? checkOutStripe(planItem.yearlyPriceID)
                        : checkOutStripe(planItem.monthlyPriceID);
                    }}
                  />
                  <p
                    // className="text-center"
                    style={{
                      fontSize: 16,
                      fontWeight: 500,
                      margin: 0,
                      color: "#000000",
                      textAlign: "center",
                    }}
                  >
                    {plan != "annually"
                      ? null
                      : `$${Math.round(planItem.yearlyPrice * 12)} / year`}
                  </p>
                </>
              );
            }
          })}
          {plan == "annually" ? (
            <p
              className="text-center mt-4"
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: "#000000",
                margin: 0,
                textAlign: "center",
              }}
            >
              {" "}
              *Monthly rates when billed annually
            </p>
          ) : null}
        </Card>
        {/* <SingleTrack /> */}
        <ProsCons />
      </Spin>
    </div>
  );
};

export default PurchaseOption;
