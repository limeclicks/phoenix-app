import React, { useState } from "react";
import { Button, Card, Radio, RadioChangeEvent, Spin } from "antd";
import SelectPlan from "./SelectPlan";
import SingleTrack from "./SingleTrack";
import ProsCons from "./propsCons";
import {
  setDrawerStatus,
  setIsLoading,
  setStripePopup,
} from "../../store/checkoutSlice";
import { useDispatch } from "react-redux";
import { RootState } from "../../store";
import { useSelector } from "react-redux";
import { getCheckOutLink } from "../../store/services/payments";

const options = [
  { label: "Annually", value: "annually", disabled: false },
  { label: "Monthly", value: "monthly", disabled: false },
];

const PurchaseOption = ({ type }) => {
  const dispatch = useDispatch();
  const { plans, isLoading } = useSelector(
    (state: RootState) => state.checkout
  );
  const [plan, setPlan] = useState("annually");

  const handlePlanChange = ({ target: { value } }: RadioChangeEvent) => {
    setPlan(value);
  };

  const handlePlanSelect = ({ target: { value } }: RadioChangeEvent) => {
    dispatch(setStripePopup(true));
    dispatch(setDrawerStatus(false));
  };

  const checkOutStripe = async (priceId) => {
    dispatch(setIsLoading(true));
    const resp = await getCheckOutLink(priceId);
    dispatch(setIsLoading(false));
    window.location = resp.url;
  };

  return (
    <div>
      <Spin spinning={isLoading}>
        <Card
          style={{
            marginTop: 15,
            borderRadius: 30,
            boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
          }}
        >
          <h5 className="text-center" style={{ fontWeight: 600 }}>
            Unlimited Songs
          </h5>
          <p
            className="text-center"
            style={{
              fontSize: 14,
              fontWeight: 100,
              color: "#6e7377",
              margin: 0,
            }}
          >
            Subscription
          </p>
          <p
            className="text-center"
            style={{ fontSize: 16, margin: 0, marginTop: 10 }}
          >
            Billing Frequency
          </p>
          <div className="text-center">
            <Radio.Group
              options={options}
              value={plan}
              onChange={handlePlanChange}
              optionType="button"
              buttonStyle="solid"
              size="large"
              style={{
                padding: "8px 20px",
              }}
            />
          </div>
          <p className="text-center" style={{ color: "#a73c1c", fontSize: 13 }}>
            Save 33% with an annual plan
          </p>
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
                    value={plan == "annually" ? "Year" : "Month"}
                    onClick={() => {
                      plan == "annually"
                        ? checkOutStripe(planItem.yearlyPriceID)
                        : checkOutStripe(planItem.monthlyPriceID);
                    }}
                  />
                  <p
                    className="text-center"
                    style={{ fontSize: 12, marginTop: 5 }}
                  >
                    {plan != "annually"
                      ? `$${planItem.monthlyPrice * 12} / year`
                      : null}
                  </p>
                </>
              );
            }
          })}
          {plan == "annually" ? (
            <p
              className="text-center mt-4"
              style={{ fontSize: 12, fontWeight: 500 }}
            >
              {" "}
              *Monthly rates when billed annually
            </p>
          ) : null}
        </Card>
        {/* <SingleTrack /> */}
        <ProsCons />
        <div className="text-center m-4">
          <Button type="primary" shape="round" size="large">
            Add to Cart
          </Button>
        </div>
      </Spin>
    </div>
  );
};

export default PurchaseOption;
