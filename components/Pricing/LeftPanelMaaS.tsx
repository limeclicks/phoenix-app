import React from "react";
import pricingStyles from "../../styles/Pricing.module.scss";
import Link from "next/link";

const LeftPanelMaaS = () => {
  return (
    <div className={pricingStyles.pricingLeftSec}>
      <div className={pricingStyles.headingWithIcon}>
        <span className={pricingStyles.headingIcon}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="31.274"
            height="28.142"
            viewBox="0 0 31.274 28.142"
          >
            <g
              id="Group_33"
              data-name="Group 33"
              transform="translate(1.319 1)"
            >
              <g id="business-deal-cash-1" transform="translate(0)">
                <path
                  id="Shape_203"
                  data-name="Shape 203"
                  d="M413.9,333.9s-2.461-1.087-4.181-1.724c-1.128-.419-.967-2.322-.314-3.038a5.217,5.217,0,0,0,1.534-4.3,3.751,3.751,0,1,0-7.477,0,5.217,5.217,0,0,0,1.534,4.3c.653.716.814,2.619-.314,3.038-1.72.637-4.181,1.724-4.181,1.724"
                  transform="translate(-400.5 -308.078)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  id="Shape_204"
                  data-name="Shape 204"
                  d="M425.9,333.9s-2.461-1.087-4.181-1.724c-1.128-.419-.967-2.322-.314-3.038a5.217,5.217,0,0,0,1.534-4.3,3.747,3.747,0,1,0-7.477,0,5.217,5.217,0,0,0,1.534,4.3c.653.716.814,2.619-.314,3.038-1.72.637-4.181,1.724-4.181,1.724"
                  transform="translate(-397.263 -308.079)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  id="Shape_205"
                  data-name="Shape 205"
                  d="M414.933,308.562h4.158a1.04,1.04,0,0,1,1.039,1.039v7.276a1.04,1.04,0,0,1-1.039,1.039h-4.158l-3.118,3.118v-3.118h-7.276a1.04,1.04,0,0,1-1.039-1.039V309.6a1.04,1.04,0,0,1,1.039-1.039H408.7"
                  transform="translate(-397.717 -308.562)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  id="Shape_206"
                  data-name="Shape 206"
                  d="M411.5,314.563V315.6"
                  transform="translate(-397.402 -308.326)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  id="Shape_207"
                  data-name="Shape 207"
                  d="M411.5,309.563V310.6"
                  transform="translate(-397.402 -308.523)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  id="Shape_208"
                  data-name="Shape 208"
                  d="M409.5,314.72h3.118a1.039,1.039,0,0,0,0-2.079h-2.079a1.039,1.039,0,0,1,0-2.079h3.118"
                  transform="translate(-397.481 -308.483)"
                  fill="none"
                  stroke="#1a1c1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </g>
            </g>
          </svg>
        </span>
        <h3>MaaS Integration Plan (Available on Dec. 7) </h3>
      </div>
      <p className={pricingStyles.plansDesc}>
        The MaaS Personal Rights Plan is perfect for companies that need to
        integrate music into their tools, apps, games, worlds and sites for
        personal uses by their end users. Our music and sound effects (SFX) can
        be used for sync or stream. If you need to give your users commercial
        rights (the right to use our music by businesses or in your end users
        business products, media, etc.) please use our custom form and we will
        provide a quote.
        <br />
        <br />
        If you would like to access our MaaS ToolKit features, which includes AI
        search and playlisting, stemming and precision editing & remixing
        features, please use our{" "}
        <Link
          href="/pricing?type=enterprise"
          style={{ textDecoration: "underline" }}
        >
          custom form
        </Link>{" "}
        to inquire.
      </p>
      <div className={pricingStyles.plansFeatures}>
        <div className={pricingStyles.featureInclude}>
          <h4>What it&apos;s good for:</h4>
          <ul>
            <li>
              Integrating music into games, apps, worlds, creator tools, etc.
            </li>
            <li>Streaming within games, apps, worlds</li>
            <li>
              Letting users create customized playlists within your games, apps,
              worlds
            </li>
            <li>
              Granting personal synchronization rights to end users of your
              products within social and personal media (use custom form to
              grant end users commercial rights)
            </li>
            <li>
              Granting personal synchronization rights to end users of your
              products within creator tools (use custom form to grant end users
              commercial rights)
            </li>
          </ul>
        </div>
        <div className={pricingStyles.featureNotInclude}>
          <h4>What it&apos;s not good for:</h4>
          <ul>
            <li>
              TV, Radio, Films, Video On Demand (Netflix, Hulu, Amazon Prime
              etc)
            </li>
            <li>Theatrical release</li>
            <li>
              Commercial Synchronization in ads, games, web media or any other
              media created by or for a business (use custom form for commercial
              rights)
            </li>
            <li>
              Audio-only products. This plan cannot be used to create a product
              whose primary purpose is to stream audio.
            </li>
            <li>
              This plan cannot be used for companies who have more than 500,000
              users or make more than 2.5 Million USD gross annual revenue for
              the year.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LeftPanelMaaS;
