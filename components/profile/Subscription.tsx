import React, { useEffect, useState } from "react";
import Link from "next/link";
import userStyles from "../../styles/User.module.scss";
import { Button, Descriptions, Spin } from "antd";
import moment from "moment";
import { useRouter } from "next/router";
import baseAxios from "../../store/services/baseAxios";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

const Subscription = () => {
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(true);
  const [planDetails, setPlanDetails] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const handlePurchaseSubscription = async () => {
    setLoading(true);
    const subscription = await baseAxios.get(
      "payments/create-customer-portal-session"
    );
    router.push(subscription.data.url);
    setLoading(false);
  };

  const getPlanDetails = async () => {
    if (user?.stripeSubscriptionStatus == "active") {
      let plans = await baseAxios.get("/v1/plans");
      plans = plans.data.filter(
        (plan) =>
          plan.yearlyPriceID == user.stripePriceId ||
          plan.monthlyPriceID == user.stripePriceId
      );
      setDetailsLoading(false);
      setPlanDetails(plans[0]);
    }
  };

  useEffect(() => {
    getPlanDetails();
  }, [user]);

  return (
    <div className={`${userStyles.subscription} `}>
      {user?.stripeSubscriptionStatus == "active" ? (
        <Spin spinning={detailsLoading}>
          <>
            <div className="subscriptionPlan">
              <div className="aboutPlan">
                <span className="planType">{planDetails?.name}</span>
                <span className="planDuration">
                  {planDetails?.monthlyPriceID == user?.stripePriceId
                    ? "Monthly"
                    : "Yearly"}
                </span>
              </div>
              <div className="planPrice">
                <span>
                  $
                  {planDetails?.monthlyPriceID == user?.stripePriceId
                    ? planDetails?.monthlyPrice
                    : planDetails?.yearlyPrice}
                </span>
              </div>
            </div>
            <div className={userStyles.subscriptionPeriod}>
              <span className={userStyles.subscriptionLabel}>
                Current Subscription Period
              </span>
              <span className={userStyles.subscriptionFromTo}>
                {moment(user?.stripeValidity).format("YYYY-MM-DD")} -{" "}
                {moment(user?.stripeValidity).format("YYYY-MM-DD")}
              </span>
            </div>
            <div className={userStyles.subscriptionPeriod}>
              <span className={userStyles.subscriptionLabel}>Status</span>
              <span className={userStyles.subscriptionFromTo}>
                {user?.stripeSubscriptionStatus.toUpperCase()}
              </span>
            </div>
          </>
        </Spin>
      ) : (
        <div className="text-center">
          <span>No Active subscription</span>
        </div>
      )}
      <div className="col-md-12 pt-3 text-center">
        <Button
          className="btn btnMainLarge"
          onClick={handlePurchaseSubscription}
          loading={loading}
          style={{ color: "#1a1c1d" }}
        >
          {user?.stripeSubscriptionStatus == "active" ? "Edit" : "Purchase"}{" "}
          Subscription
        </Button>
      </div>
    </div>
  );
};

export default Subscription;
