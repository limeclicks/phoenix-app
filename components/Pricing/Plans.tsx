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
                Perfect if you&#39;re creating and publishing videos or podcasts
                on your personal web channels. This is a single user account.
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
                Perfect for the freelancer or business with up to 50 employees
                creating web media for commercial purposes. This is a single
                user account.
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
                <p className="planPriceText">Starting at</p>
                <p className="planPriceAmount">
                  <span>$625</span>
                  &nbsp;/Month
                </p>
              </div>
              <p className="planDescription">
                Do you need to integrate music into your apps, games, worlds or
                tools? MaaS gives your Company the rights to build music into
                your products.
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
                  <a
                    className="btn btnMainLarge"
                    style={{ borderColor: "#ccc", color: "#ccc" }}
                  >
                    Coming Dec. 7
                  </a>
                </Link>
              </div>
            </div>
          </div>
          <div className="pricingPlans singleEnerprise">
            <div className="plan enterprises">
              {/* <h4 className="planHeading">enterprises</h4> */}
              <div className="planPrice">
                <p className="planPriceText">
                  Customized quote to meet your needs
                </p>
              </div>
              <p className="planDescription">
                Our music is available to license for ALL MEDIA, GLOBALLY so
                whether you need a commercial plan for a large business, a team
                account with multiple seats, or TV, Film, Radio, VOD or expanded
                media rights, we&apos;ve got you covered. Just ask!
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
