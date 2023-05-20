import React, { useEffect, useState } from "react";
import Link from "next/link";
import userStyles from "../../styles/User.module.scss";
import { Button, Descriptions, Spin } from "antd";
import baseAxios from "../../store/services/baseAxios";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import moment from "moment";

const Subscription = () => {
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(true);
  const [planDetails, setPlanDetails] = useState<any>();
  const { user } = useSelector((state: RootState) => state.auth);
  const handlePurchaseSubscription = async () => {
    setLoading(true);
    const subscription = await baseAxios.get(
      "payments/create-customer-portal-session"
    );
    window.location = subscription.data.url;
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
    <div className={`${userStyles.subscription} text-center`}>
      {/* {!isLoading ? (
      currentSubscription && currentSubscription.subscription_plan ?  */}
      {/* <> */}
      {/* <div className='subscriptionPlan'>
        {/* <div className='aboutPlan'>
          {/* <span className="planType">{currentSubscription.subscription_plan.name}</span> */}
      {/* <span className="planDuration">{currentSubscription.subscription_date.duration}</span> 
        </div> 
        {/* <div className='planPrice'>
          {/* <span>${currentSubscription.subscription_plan.price}</span> 
        </div> 
      </div>
      <div
      //    className={user.subscriptionPeriod}
      >
        {/* <span className={user.subscriptionLabel}> 
          Current Subscription Period
         </span> */}
      {/* <span className={user.subscriptionFromTo}>{currentSubscription.subscription_date.starting_date} - {currentSubscription.subscription_date.ending_date}</span>
      </div> */}
      {/* <div className='col-md-12 pt-3 text-center'> 
         <Link legacyBehavior href='/user/subscription'>
          <a className='btn btnMainLarge'>Edit Subscription</a>
        </Link>
      </div> */}
      {/* </> :
        // <> */}

      {user?.stripeSubscriptionStatus == "active" ? (
        <Spin spinning={detailsLoading}>
          <Descriptions>
            <Descriptions.Item label="Name">
              {planDetails?.name}
            </Descriptions.Item>
            <Descriptions.Item label="Price">
              {planDetails?.monthlyPriceID == user?.stripePriceId
                ? planDetails?.monthlyPrice
                : planDetails?.yearlyPrice}
              $
            </Descriptions.Item>
            <Descriptions.Item label="Type">
              {planDetails?.type}
            </Descriptions.Item>
            <Descriptions.Item label="Validity">
              {moment(user?.stripeValidity).format("YYYY-MM-DD")}
            </Descriptions.Item>
          </Descriptions>
        </Spin>
      ) : (
        <span>No Active subscription</span>
      )}
      <br></br>
      <Button
        className="btn btnMainLarge"
        onClick={handlePurchaseSubscription}
        loading={loading}
        style={{ color: "#1a1c1d" }}
      >
        Purchase Subscription
      </Button>

      {/* // </> */}
      {/* ) : (
      <InpageLoader/>
    )} */}
    </div>
  );
};

export default Subscription;
