import type { NextPage } from "next";
import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import Back from "../components/Checkout/Back";
import CheckoutCard from "../components/Checkout/Card";
import Rob from "../images/Rob.jpg";
import JJ from "../images/JJ.jpg";
import Scott from "../images/Scott.png";
import Joel from "../images/Joel.png";
import Peter from "../images/Peter.jpg";
import Kent from "../images/Kent.jpg";
import Brenda from "../images/Brenda.jpg";
import Zach from "../images/Zach.png";

import { AppDispatch, RootState } from "../store";
import {
  setCommercialOption,
  setOption,
  setOptionSelected,
} from "../store/pricingSlice";
import { getPlans } from "../store/services/checkout";
import pricingStyles from "../styles/Pricing.module.scss";

import LeftPanelPersonal from "../components/Pricing/LeftPanelPersonal";
import LeftPanelMaaS from "../components/Pricing/LeftPanelMaaS";
import RightPanelPersonal from "../components/Pricing/RightPanelPersonal";
import CustomQoute from "../components/Contact/CustomQoute";
import { Carousel } from "antd";

import Faq from "../components/Pricing/Faq";
import Image from "next/image";
import Sponsers from "../components/Pricing/Sponsers";
import LeftPanelCommercial from "../components/Pricing/LeftPanelCommercial";
import Comparison from "../components/Pricing/Comparison";
import Plans from "../components/Pricing/Plans";

// ============================================
// CUSTOM ARROW COMPONENTS
// ============================================
// Add these arrow components (can be inside the file or as separate components)

interface ArrowProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const PrevArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <button
    className="simple-arrow simple-arrow-prev"
    onClick={onClick}
    aria-label="Previous testimonial"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="20"
      viewBox="0 0 12 20"
      fill="none"
    >
      <path
        d="M10 18L2 10L10 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const NextArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <button
    className="simple-arrow simple-arrow-next"
    onClick={onClick}
    aria-label="Next testimonial"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="20"
      viewBox="0 0 12 20"
      fill="none"
    >
      <path
        d="M2 2L10 10L2 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const Pricing: NextPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { option, optionSelected, commercialOption } = useSelector(
    (state: RootState) => {
      return state.pricing;
    }
  );

  const router = useRouter();

  const options = [
    {
      heading: "Personal",
      description:
        "Unlimited music for creating and publishing videos on your personal channels.",
    },
    {
      heading: "Commercial",
      description: "Unlimited music for businesses or freelancers.",
    },
    {
      heading: "MaaS",
      description:
        "Integrate music within your app, tool, metaverse, game, or website.",
    },
  ];

  const commercialOptions = [
    {
      heading: "Web Only",
      description: "Website, social media, web ads",
    },
    {
      heading: "Expanded Rights",
      description: "Film, TV, VOD, Games, Apps",
    },
  ];

  const webOnlyOptions = [
    {
      heading: "Under 50 Employees",
      description: "Commercial License",
    },
    {
      heading: "Over 50 Employees",
      description: "Film, TV, VOD and other",
    },
  ];

  const maasOptions = [
    {
      heading: "Personal Rights",
      description:
        "Our users are individuals. They will only need rights for their personal media or streaming.",
    },
    {
      heading: "Commercial Rights",
      description:
        "Our users may be businesses and /or they can use the music for business purposes.",
    },
  ];

  const personalRights = [
    {
      heading: "Small Business",
      description:
        "The company makes less than 2.5 Million USD per year and has fewer than 500,000 users.",
    },
    {
      heading: "Medium / Large Business",
      description:
        "The company makes more than 2.5 Million USD per year AND / OR has more than 500,000 users.",
    },
  ];

  const handleBackClick = () => {
    dispatch(setOptionSelected(false));
    dispatch(setCommercialOption("Commercial"));
    dispatch(setOption(""));
  };
  const handleClick = (option) => {
    dispatch(setOptionSelected(true));
    dispatch(setOption(option));
  };

  const handleCommercialClick = (option) => {
    dispatch(setOptionSelected(true));
    dispatch(setCommercialOption(option));
  };

  useEffect(() => {
    dispatch(getPlans());
  }, []);

  useEffect(() => {
    if (router.query.type) {
      dispatch(setOptionSelected(true));
      if (router.query.type === "personal") {
        dispatch(setOption("Personal"));
      } else if (router.query.type === "commercial") {
        dispatch(setOption("Commercial"));
        dispatch(setCommercialOption("Under 50 Employees"));
      } else if (router.query.type === "enterprise") {
        dispatch(setOption("Commercial"));
        dispatch(setCommercialOption("Expanded Rights"));
      } else if (router.query.type === "MaaS") {
        dispatch(setOption("MaaS"));
        dispatch(setCommercialOption("Small Business"));
      }
    } else {
      dispatch(setOption(""));
      dispatch(setCommercialOption("Commercial"));
      dispatch(setOptionSelected(false));
    }
  }, [router.query.type]);

  return (
    <>
      <Head>
        <title>Pricing | Simple Licensing | Audiosocket</title>
        <meta
          name="description"
          content="Find the perfect licensing plan with our flexible pricing options. Subscribe to unlimited music or select a single-use license. Priced to fit your needs."
        />
        <meta
          name="keywords"
          content="affordable music licensing, music for videos, music subscriptions, licensing plans, single-use licenses, customizable plans, budget-friendly, music licensing fees, affordable soundtracks"
        />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={pricingStyles.pricingWrapper + " pricingwrapperGlobal"}>
        <div
          className={
            pricingStyles.priceContentContainer + " pricingwrapperGlobal"
          }
        >
          <div className={pricingStyles.contentHeading}>
            <h1>Standout in a sea of content with remarkable music!</h1>
            <p>
              Get unlimited music licensing with access to +80,000 songs and
              over 24,000 sound effects/sound design.
            </p>
            <div></div>
          </div>
          {optionSelected && <Back onClick={handleBackClick} />}

          {/* TODO: Replace react-bootstrap Breadcrumb with Ant Design Breadcrumb */}
          {optionSelected &&
            option == "Commercial" &&
            commercialOption != "Expanded Rights" &&
            commercialOption != "Over 50 Employees" && (
              <div className="themeBreadcrumb inPricingWay mb-5">
                {/* <Breadcrumb>
                  <Breadcrumb.Item
                    href="#"
                    className={commercialOption == "Commercial" ? "active" : ""}
                    onClick={() => dispatch(setCommercialOption("Commercial"))}
                  >
                    Commercial
                  </Breadcrumb.Item>
                  {(commercialOption == "Web Only" ||
                    commercialOption == "Under 50 Employees") && (
                    <Breadcrumb.Item
                      href="#"
                      className={commercialOption == "Web Only" ? "active" : ""}
                      onClick={() => dispatch(setCommercialOption("Web Only"))}
                    >
                      Web Only
                    </Breadcrumb.Item>
                  )}
                  {commercialOption == "Under 50 Employees" && (
                    <Breadcrumb.Item
                      className={
                        commercialOption == "Under 50 Employees" ? "active" : ""
                      }
                    >
                      Under 50 Employess
                    </Breadcrumb.Item>
                  )}
                </Breadcrumb> */}
              </div>
            )}

          {/* TODO: Replace react-bootstrap Breadcrumb with Ant Design Breadcrumb */}
          {optionSelected &&
            option == "MaaS" &&
            commercialOption != "Commercial Rights" &&
            commercialOption != "Medium / Large Business" && (
              <div className="themeBreadcrumb inPricingWay mb-5">
                {/* <Breadcrumb>
                  <Breadcrumb.Item
                    href="#"
                    className={commercialOption == "MaaS" ? "active" : ""}
                    onClick={() => dispatch(setCommercialOption("MaaS"))}
                  >
                    MaaS
                  </Breadcrumb.Item>
                  {(commercialOption == "Personal Rights" ||
                    commercialOption == "Small Business") && (
                    <Breadcrumb.Item
                      href="#"
                      className={commercialOption == "Personal Rights" ? "active" : ""}
                      onClick={() => dispatch(setCommercialOption("Personal Rights"))}
                    >
                      Personal Rights
                    </Breadcrumb.Item>
                  )}
                  {commercialOption == "Small Business" && (
                    <Breadcrumb.Item
                      className={
                        commercialOption == "Small Business" ? "active" : ""
                      }
                    >
                      Small Business
                    </Breadcrumb.Item>
                  )}
                </Breadcrumb> */}
              </div>
            )}

          {!optionSelected && (
            <div className={pricingStyles.planTypes}>
              <div className={pricingStyles.pricingLeftSec}>
                <p>Pick the perfect plan for your needs</p>
              </div>
              <div className={pricingStyles.pricingRightSec}>
                <ul className={pricingStyles.plansList}>
                  {options?.map((option) => {
                    return (
                      <CheckoutCard
                        heading={option.heading}
                        description={option.description}
                        onClick={handleClick}
                        key={option.heading}
                      />
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
          {optionSelected && option == "Personal" && (
            <div className={pricingStyles.choosePlans}>
              <LeftPanelPersonal />
              <RightPanelPersonal type="personal" />
            </div>
          )}
          {optionSelected &&
            option == "Commercial" &&
            commercialOption == "Commercial" && (
              <>
                <div className={pricingStyles.planTypes}>
                  <div className={pricingStyles.pricingLeftSec}>
                    <p>What type of content are you creating?</p>
                  </div>
                  <div className={pricingStyles.pricingRightSec}>
                    <ul className={pricingStyles.plansList}>
                      {commercialOptions?.map((option) => {
                        return (
                          <CheckoutCard
                            heading={option.heading}
                            description={option.description}
                            onClick={handleCommercialClick}
                            key={option.heading}
                          />
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </>
            )}

          {optionSelected &&
            option == "Commercial" &&
            commercialOption == "Web Only" && (
              <>
                <div className={pricingStyles.planTypes}>
                  <div className={pricingStyles.pricingLeftSec}>
                    <p>What type of content are you creating?</p>
                  </div>
                  <div className={pricingStyles.pricingRightSec}>
                    <ul className={pricingStyles.plansList}>
                      {webOnlyOptions?.map((option) => {
                        return (
                          <CheckoutCard
                            heading={option.heading}
                            description={option.description}
                            onClick={handleCommercialClick}
                            key={option.heading}
                          />
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </>
            )}

          {optionSelected &&
            option == "MaaS" &&
            commercialOption == "Commercial" && (
              <>
                <div className={pricingStyles.planTypes}>
                  <div className={pricingStyles.pricingLeftSec}>
                    <p>Which rights do you need for your end users?</p>
                  </div>
                  <div className={pricingStyles.pricingRightSec}>
                    <ul className={pricingStyles.plansList}>
                      {maasOptions?.map((option) => {
                        return (
                          <CheckoutCard
                            heading={option.heading}
                            description={option.description}
                            onClick={handleCommercialClick}
                            key={option.heading}
                          />
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </>
            )}

          {optionSelected &&
            option == "MaaS" &&
            commercialOption == "Personal Rights" && (
              <>
                <div className={pricingStyles.planTypes}>
                  <div className={pricingStyles.pricingLeftSec}>
                    <p>What is the size of your company today?</p>
                  </div>
                  <div className={pricingStyles.pricingRightSec}>
                    <ul className={pricingStyles.plansList}>
                      {personalRights?.map((option) => {
                        return (
                          <CheckoutCard
                            heading={option.heading}
                            description={option.description}
                            onClick={handleCommercialClick}
                            key={option.heading}
                          />
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </>
            )}

          {optionSelected &&
            ["Commercial", "MaaS"].includes(option) &&
            [
              "Over 50 Employees",
              "Expanded Rights",
              "Commercial Rights",
              "Medium / Large Business",
            ].includes(commercialOption) && (
              <div className={pricingStyles.enterprisePricing}>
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
                    <h3>Enterprise Plan</h3>
                  </div>
                  <div className={pricingStyles.enterpriseContent}>
                    <p className="mb-4">
                      Need a plan for a large business (more than 50 employees),
                      a team account with multiple seats, or TV, Film, Radio,
                      VOD or expanded media rights? Let us customize a license
                      or a plan just for you!
                    </p>
                    <p className="mb-4">
                      Our music is available to license for{" "}
                      <strong>ALL MEDIA</strong>.
                    </p>
                    <p className="mb-4">
                      Whatever you’re creating, we’ve got you covered. Just ask!
                    </p>
                    <p className="mb-4">
                      Please request a custom quote and one of our reps will be
                      in touch ASAP.
                    </p>
                  </div>
                </div>
                <div className={pricingStyles.pricingRightSec}>
                  <CustomQoute />
                </div>
              </div>
            )}
          {optionSelected &&
            option == "Commercial" &&
            commercialOption == "Under 50 Employees" && (
              <div className={pricingStyles.choosePlans}>
                <LeftPanelCommercial />

                <RightPanelPersonal type={"commercial"} />
              </div>
            )}

          {optionSelected &&
            option == "MaaS" &&
            commercialOption == "Small Business" && (
              <div className={pricingStyles.choosePlans}>
                <LeftPanelMaaS />

                <RightPanelPersonal type={"maas"} />
              </div>
            )}
        </div>

        {(option == "Personal" ||
          ["Under 50 Employees", "Small Business"].includes(
            commercialOption
          )) && <Comparison />}

        {(option == "Personal" ||
          ["Under 50 Employees", "Small Business"].includes(
            commercialOption
          )) && <Sponsers />}

        {option == "Personal" ? (
          <section className="testimonial">
            <div className="testimonialContainer">
              <Carousel
                autoplay
                autoplaySpeed={3000}
                arrows
                prevArrow={<PrevArrow />}
                nextArrow={<NextArrow />}
                // dots={true}
              >
                <div>
                  <div className="authorImg">
                    <Image src={Rob} alt="Picture" className="" />
                  </div>
                  <p className="authorText">
                    &quot;My preference is for moody ambient music and I find it
                    in spades on Audiosocket. Their similarity search also
                    solves a big issue in my workflow when I use temp tracks to
                    match a creative vision but then am unable to license those
                    specific temps. It&apos;s been a great help for me to
                    quickly find similar songs when these cases arise.&quot;
                  </p>
                  <div className="authorStatus">
                    <p className="authorName">Rob Ellis</p>
                    <p className="authorRole">
                      <span>Cinematographer and YouTube Creator</span>
                    </p>
                  </div>
                </div>

                <div>
                  <div className="authorImg">
                    <Image src={JJ} alt="Picture" className="" />
                  </div>
                  <p className="authorText">
                    &quot;Audiosocket is the leader in music licensing with a
                    huge library of amazing assets that make it incredibly easy
                    to find high-quality music for all of your projects and with
                    their find similar feature, it&apos;s faster than ever
                    before to find music for your project. Highly
                    recommend!!&quot;
                  </p>
                  <div className="authorStatus">
                    <p className="authorName">JJ Englert</p>
                    <p className="authorRole">
                      <span>Jump Studios</span>
                    </p>
                  </div>
                </div>

                <div>
                  <div className="authorImg">
                    <Image src={Scott} alt="Picture" className="" />
                  </div>
                  <p className="authorText">
                    &quot;Just wanted to let you know that the interface and
                    licensing platform are just awesome. Couldn&apos;t be more
                    intuitive and easy to use, and the stuff I&apos;m finding is
                    perfect for my needs. So this is just a note to say thanks
                    for building and maintaining a platform that works great for
                    people like me. I&apos;m also grateful to y&apos;all for
                    suggesting very cool tracks. I&apos;m sure I&apos;ll be
                    using more of them soon.&quot;
                  </p>
                  <div className="authorStatus">
                    <p className="authorName">Scott Aiges</p>
                    <p className="authorRole">
                      <span>Bird Photographer and Videographer</span>
                    </p>
                  </div>
                </div>
              </Carousel>
            </div>
          </section>
        ) : (
          ["Under 50 Employees", "Small Business"].includes(
            commercialOption
          ) && (
            // <section className="testimonial">
            //   <div className="testimonialContainer">
            //     <Carousel autoplay autoplaySpeed={3000}>
            //       <div>
            //         <div className="authorImg">
            //           <Image src={Joel} alt="Picture" className="" />
            //         </div>
            //         <p>
            //           &quot;I have been playing around with your new Similarity
            //           Search and am excited to put it to work for us. We have
            //           licensed individual songs from you in the past and have
            //           consistently been impressed with the music content we are
            //           able to find on your site. So far, I am impressed with the
            //           collection of music your AI supplies. I have a hard time
            //           believing I could find some of these tracks by using
            //           keywords only to try and match the sound I&apos;m looking
            //           for.&quot;
            //         </p>
            //         <div className="authorStatus">
            //           <p className="authorName">
            //             Joel Land - Threefold Video Production Agency
            //           </p>
            //           <p>
            //             <span>Project Manager</span>
            //           </p>
            //         </div>
            //       </div>

            //       <div>
            //         <div className="authorImg">
            //           <Image src={Peter} alt="Picture" className="" />
            //         </div>
            //         <p>
            //           &quot;I&apos;ve spent some time on Audiosocket&apos;s
            //           website and am extremely impressed by the quality music
            //           that you provide. Having used several competitors, I
            //           definitely think that your offering is far superior.&quot;
            //         </p>
            //         <div className="authorStatus">
            //           <p className="authorName">Peter Larson</p>
            //           <p>
            //             <span>Ready Fire Digital</span>
            //           </p>
            //         </div>
            //       </div>

            //       <div>
            //         <div className="authorImg">
            //           <Image src={Kent} alt="Picture" className="" />
            //         </div>
            //         <p>
            //           &quot;Audiosocket has always been our secret weapon for
            //           the biggest variety of music genres. Audiosocket has
            //           styles of music we have never found anywhere else your new
            //           search feature using YouTube as a reference is really
            //           working! This is a big time saver, which you know I&apos;m
            //           obsessed with.&quot;
            //         </p>
            //         <div className="authorStatus">
            //           <p className="authorName">Kent Rayhill - Ohana Films</p>
            //           <p>
            //             <span>Wedding Videographer</span>
            //           </p>
            //         </div>
            //       </div>

            //       <div>
            //         <div className="authorImg">
            //           <Image src={Brenda} alt="Picture" className="" />
            //         </div>
            //         <p>
            //           &quot;WOW you folks have AMAZING music and the search
            //           function is really wonderful.&quot;
            //         </p>
            //         <div className="authorStatus">
            //           <p className="authorName">
            //             Brenda Hipsher - Calbrite / MAC Group
            //           </p>
            //           <p>
            //             <span>VP Sales & Marketing / Brand Manager</span>
            //           </p>
            //         </div>
            //       </div>

            //       <div>
            //         <div className="authorImg">
            //           <Image src={Zach} alt="Picture" className="" />
            //         </div>
            //         <p>
            //           &quot;I thought similarity search seemed a little
            //           gimmicky, but it has seriously proved to be a time-saving
            //           asset for me on multiple edits so far. It&apos;s kind of
            //           crazy how it works&quot;
            //         </p>
            //         <div className="authorStatus">
            //           <p className="authorName">
            //             Zach Wentz. Threefold Video Production Agency.
            //           </p>
            //           <p>
            //             <span>Senior Editor</span>
            //           </p>
            //         </div>
            //       </div>
            //     </Carousel>
            //   </div>
            // </section>

            <section className="testimonial">
              <div className="testimonialContainer">
                <Carousel
                  autoplay
                  autoplaySpeed={3000}
                  arrows
                  prevArrow={<PrevArrow />}
                  nextArrow={<NextArrow />}
                >
                  <div className="">
                    <div className="authorImg">
                      <Image src={Joel} alt="Picture" />
                    </div>
                    <div className="testimonialCaption">
                      <span className="testimonialQuote">
                        &quot;I have been playing around with your new
                        Similarity Search and am excited to put it to work for
                        us. We have licensed individual songs from you in the
                        past and have consistently been impressed with the music
                        content we are able to find on your site. So far, I am
                        impressed with the collection of music your AI supplies.
                        I have a hard time believing I could find some of these
                        tracks by using keywords only to try and match the sound
                        I&apos;m looking for.&quot;
                      </span>
                      <div className="authorStatus">
                        <p className="authorName">
                          Joel Land - Threefold Video Production Agency
                        </p>
                        <p className="authorRole">Project Manager</p>
                      </div>
                    </div>
                  </div>

                  <div className="">
                    <div className="authorImg">
                      <Image src={Peter} alt="Picture" />
                    </div>
                    <div className="testimonialCaption">
                      <p className="testimonialQuote">
                        &quot;I&apos;ve spent some time on Audiosocket&apos;s
                        website and am extremely impressed by the quality music
                        that you provide. Having used several competitors, I
                        definitely think that your offering is far
                        superior.&quot;
                      </p>
                      <div className="authorStatus">
                        <p className="authorName">Peter Larson</p>
                        <p className="authorRole">
                          <span>Ready Fire Digital</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="">
                    <div className="authorImg">
                      <Image src={Kent} alt="Picture" />
                    </div>
                    <div className="testimonialCaption">
                      <p className="testimonialQuote">
                        &quot;Audiosocket has always been our secret weapon for
                        the biggest variety of music genres. Audiosocket has
                        styles of music we have never found anywhere else your
                        new search feature using YouTube as a reference is
                        really working! This is a big time saver, which you know
                        I&apos;m obsessed with.&quot;
                      </p>
                      <div className="authorStatus">
                        <p className="authorName">Kent Rayhill - Ohana Films</p>
                        <p className="authorRole">Wedding Videographer</p>
                      </div>
                    </div>
                  </div>

                  <div className="testimonialSlide">
                    <div className="authorImg">
                      <Image src={Brenda} alt="Picture" />
                    </div>
                    <div className="testimonialCaption">
                      <p className="testimonialQuote">
                        &quot;WOW you folks have AMAZING music and the search
                        function is really wonderful.&quot;
                      </p>
                      <div className="authorStatus">
                        <p className="authorName">
                          Brenda Hipsher - Calbrite / MAC Group
                        </p>
                        <p className="authorRole">
                          VP Sales &amp; Marketing / Brand Manager
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="testimonialSlide">
                    <div className="authorImg">
                      <Image src={Zach} alt="Picture" />
                    </div>
                    <div className="testimonialCaption">
                      <p className="testimonialQuote">
                        &quot;I thought similarity search seemed a little
                        gimmicky, but it has seriously proved to be a
                        time-saving asset for me on multiple edits so far.
                        It&apos;s kind of crazy how it works&quot;
                      </p>
                      <div className="authorStatus">
                        <p className="authorName">
                          Zach Wentz. Threefold Video Production Agency.
                        </p>
                        <p className="authorRole">Senior Editor</p>
                      </div>
                    </div>
                  </div>
                </Carousel>
              </div>
            </section>
          )
        )}

        {(option == "Personal" ||
          ["Under 50 Employees", "Small Business"].includes(
            commercialOption
          )) && <Plans />}
        {(option == "Personal" ||
          ["Under 50 Employees", "Small Business"].includes(
            commercialOption
          )) && <Faq />}
      </div>
    </>
  );
};

export default Pricing;
