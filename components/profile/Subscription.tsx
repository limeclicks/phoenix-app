import React, { useEffect, useState } from "react";
import { capitalize, isEmpty } from "lodash";
import { Button, Spin, Row, Col } from "antd";
import userStyles from "../../styles/User.module.scss";
import moment from "moment";
import { useRouter } from "next/router";
import baseAxios from "../../store/services/baseAxios";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setDrawerStatus } from "../../store/checkoutSlice";
import { setSubsCancelPopupStatus } from "../../store/authSlice";
import SubscriptionCancelPopup from "./SubscriptionCancelPopup";

const Subscription = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(true);
  const [planDetails, setPlanDetails] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const handlePurchaseSubscription = async () => {
    try {
      setLoading(true);
      const subscription = await baseAxios.get(
        "payments/create-customer-portal-session"
      );
      router.push(subscription.data.url);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      dispatch(setSubsCancelPopupStatus(true));
    }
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
                <span className="planType">
                  {capitalize(planDetails?.type)} {planDetails?.name}
                </span>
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
              <span className={userStyles.subscriptionLabel}>Valid Uptil</span>
              <span className={userStyles.subscriptionFromTo}>
                {moment(user?.stripeValidity).format("YYYY-MM-DD")}
              </span>
            </div>
            <div className={userStyles.subscriptionPeriod}>
              <span className={userStyles.subscriptionLabel}>Status</span>
              <span className={userStyles.subscriptionFromTo}>
                {user?.stripeSubscriptionStatus.toUpperCase()}
              </span>
            </div>
            {!isEmpty(user?.cancelSubDate) && (
              <div className={userStyles.subscriptionPeriod}>
                <span className={userStyles.subscriptionLabel}>
                  Canceled At
                </span>
                <span className={userStyles.subscriptionFromTo}>
                  {moment(user?.cancelSubDate).format("YYYY-MM-DD")}
                </span>
              </div>
            )}
          </>
        </Spin>
      ) : (
        <div className="text-center">
          <span>No Active subscription</span>
        </div>
      )}
      <Row className="mt-4">
        <Col md={24} lg={12}>
          {user?.stripeSubscriptionStatus == "active" && (
            <Button
              className="btn btnMainLarge btnDanger"
              onClick={handlePurchaseSubscription}
              loading={loading}
              danger
            >
              Cancel Subscription
            </Button>
          )}
        </Col>
        <Col md={24} lg={12} style={{ textAlign: "right" }}>
          <Button
            className="btn btnMainLarge"
            onClick={() => {
              if(user?.stripeSubscriptionStatus == "active") {
                handlePurchaseSubscription();
              } else {
                dispatch(setDrawerStatus(true));
              }

            }}
            loading={loading}
          >
            {user?.stripeSubscriptionStatus == "active" ? "Manage" : "Purchase"}{" "}
            Subscription
          </Button>
        </Col>
      </Row>
      <SubscriptionCancelPopup />
    </div>
  );
};

export default Subscription;
