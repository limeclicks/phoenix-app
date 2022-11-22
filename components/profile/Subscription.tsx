import React from "react";
import Link from "next/link";
import user from "../../styles/User.module.scss";

const Subscription = () => {
  return (
    <div className={user.subscription}>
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
      <center>
        <span>No Active subscription</span>
        <br></br>
        <Link legacyBehavior href='/user/subscription'>
          <a className='btn btnMainLarge'>Purchase Subscription</a>
        </Link>
      </center>
      {/* // </> */}
      {/* ) : (
      <InpageLoader/>
    )} */}
    </div>
  );
};

export default Subscription;
