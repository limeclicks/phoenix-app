import Link from "next/link";
import React from "react";

const Plans = () => {
  return (
    <section className="pricing">
      <div className="bgWave">
        <div className="pricingContainer">
          <h2>Unlimited Music, One Subscription.</h2>
          <div className="pricingPlans">
            <div className="plan personal">
              <h4 className="planHeading">personal</h4>
              <div className="planPrice">
                <p className="planPriceText">Starting at</p>
                <p className="planPriceAmount">
                  <span>$10</span>&nbsp;/Month
                </p>
              </div>
              <p className="planDescription">
              Perfect if you&#39;re creating and publishing videos or podcasts on your
               personal web channels. This is a single user account.
              </p>
              <div className="PlanBtnContainer">
                <Link
                  legacyBehavior
                  href={{
                    pathname: "pricing",
                    query: {
                      type: "personal"
                    }
                  }}
                >
                  <a className="btn btnMainLarge">Learn More</a>
                </Link>
              </div>
            </div>

            <div className="plan commercial">
              <h4 className="planHeading">commercial</h4>
              <div className="planPrice">
                <p className="planPriceText">Starting at</p>
                <p className="planPriceAmount">
                  <span>
                    $33.25
                    {/* <small className="index-very-small-amount">.25</small> */}
                  </span>
                  &nbsp;/Month
                </p>
              </div>
              <p className="planDescription">
              Perfect for the freelancer or business with up to 50 employees creating
               web media for commercial purposes. This is a single user account.
              </p>
              <div className="PlanBtnContainer">
                <Link
                  legacyBehavior
                  href={{
                    pathname: "pricing",
                    query: {
                      type: "commercial"
                    }
                  }}
                >
                  <a className="btn btnMainLarge">Learn More</a>
                </Link>
              </div>
            </div>

            <div className="plan enterprises">
              <h4 className="planHeading">MaaS Integration - Coming Dec. 7</h4>
              <div className="planPrice">
                <p className="planPriceText needs-text">Customized quote to meet your needs.</p>
                {/* <p className="planPriceAmount">
                  <span>$625</span>
                  &nbsp;/Month
                </p> */}
              </div>
              <p className="planDescription">
              Need a plan for a large business (more than 50 employees), a team account
               with multiple seats, or TV, Film, Radio, VOD or expanded media rights?
              </p>
              <div className="PlanBtnContainer">
                <Link
                  legacyBehavior
                  href={{
                    pathname: "pricing",
                    query: {
                      type: "MaaS"
                    }
                  }}
                >
                  <a className="btn btnMainLarge">Request a Custom Quote</a>
                </Link>
              </div>
            </div>
          </div>
          <div className="pricingPlans singleEnerprise">
            <div className="plan enterprises">
              {/* <h4 className="planHeading">enterprises</h4> */}
              <div className="planPrice">
                <p className="planPriceText">
                  Music-as-a-Service (MaaS)™ Integration Plan
                </p>
              </div>
              <p className="planDescription">
              Tap into our vast commercial catalog of globally-cleared audio to power your app, game, creator platform, virtual world, metaverse, and more.
              </p>
              <div className="PlanBtnContainer">
                <Link
                  legacyBehavior
                  href={{
                    pathname: "pricing",
                    query: {
                      type: "enterprise"
                    }
                  }}
                >
                  <a className="btn btnMainLarge">Request a Custom Quote</a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
