import type { NextPage } from "next";
import Link from "next/link";
import Image from "next/image";
import partner from "../images/affiliate/partner-img.png";
import arrowsSlide from "../images/arrows-slide.png";
import about from "../images/affiliate/about.jpg";
import { Collapse } from "antd";

const Affiliate: NextPage = () => {
  return (
    <>
      <section className="content-section bluebg-section empower-section">
        <div className="content-center">
          <div className="fixed-container">
            <h1 style={{ marginBottom: "7px" }}>Empower Creators, Inspire</h1>
            <h1 style={{ marginBottom: "7px" }}>Audiences and Earn Rewards</h1>
            <p
              style={{
                marginBottom: "14px",
              }}
            >
              Join a community of creators and influencers who are earning with
              Audiosocket and helping other creatives level up their content by
              sharing our vast catalog of 85,000+ songs and 25,000+ sound
              effects.
            </p>
            <div className="join-now">
              <Link
                href="https://audiosocket.firstpromoter.com/"
                className="btn"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="partner-section">
        <div className="content-section">
          <div className="fixed-container">
            <div className="row">
              <div className="col-md-12 col-lg-8">
                <div className="textContent">
                  <h1 style={{ marginBottom: "7px" }}>
                    Why Partner with Audiosocket?
                  </h1>
                  <span className="pink-outline"></span>
                  <div style={{ marginBottom: "3rem" }}>
                    <h4>Empower Creators</h4>
                    <p>
                      Help your audience create unforgettable content by sharing
                      access to Audiosocket&rsquo;s high-quality, royalty-free
                      music catalog. Every track is handpicked to deliver
                      emotional resonance and elevate storytelling.
                    </p>

                    <h4 style={{ paddingTop: "1rem" }}>
                      Unlock Earning Potential
                    </h4>
                    <p style={{ marginBottom: "0.25rem" }}>
                      Earn recurring commissions for up to 1 year on every
                      subscriber you refer:
                    </p>
                    <ul>
                      <li>
                        <span>Standard Tier:</span> 35% recurring commission.
                      </li>
                      <li>
                        <span>VIP Tier:</span> 50% recurring commission{" "}
                        <span>
                          (approval required for high-traffic partners).
                        </span>
                      </li>
                    </ul>

                    <h4 style={{ paddingTop: "1rem" }}>Exclusive Resources</h4>
                    <p>
                      Gain access to tailored promo codes, marketing materials,
                      and support to maximize your impact and streamline your
                      efforts.
                    </p>

                    <h4 style={{ paddingTop: "1rem" }}>
                      Transparent and Reliable Payouts
                    </h4>
                    <p>
                      Enjoy clear tracking, timely payouts, and a seamless
                      affiliate experience.
                    </p>
                  </div>

                  <div className="join-now">
                    <Link
                      href="https://audiosocket.firstpromoter.com/"
                      className="btn"
                    >
                      Join Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="imgDiv">
          <div className="img-area">
            <Image src={partner} alt="partner" className="img-partner" />
          </div>
        </div>
      </section>

      <section className="influence-section">
        <div className="content-section">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6 p-0">
                <div className="imgDiv">
                  <div className="artists-area">
                    <Image
                      src={arrowsSlide}
                      alt="arrows"
                      className="imgArrows"
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 p-0">
                <div className="textContent">
                  <h1 style={{ marginBottom: "7px" }}>For Influencers</h1>
                  <span className="blue-outline"></span>
                  <div style={{ paddingBottom: "1rem" }}>
                    <p style={{ marginBottom: "0.25rem" }}>
                      Are you a content creator, YouTuber, podcaster, or social
                      media influencer?
                    </p>
                    <p>The Audiosocket Affiliate Program empowers you to:</p>

                    <ul style={{ marginBottom: "14px", paddingLeft: "28px" }}>
                      <li>
                        <span>Inspire Your Followers: </span>Share world-class
                        soundtracks that enhance their creative projects.
                      </li>
                      <li>
                        <span>Monetize Your Influence: </span>Earn recurring
                        commissions for every subscriber you refer.
                      </li>
                      <li>
                        <span>Access Tailored Support: </span>Get
                        platform-specific resources and guidance to fuel your
                        growth.
                      </li>
                    </ul>

                    <p style={{ marginTop: "1.5rem", marginBottom: "0rem" }}>
                      Content Ideas:
                    </p>

                    <ul style={{ marginBottom: "28px", paddingLeft: "28px" }}>
                      <li>
                        Create tutorials or reviews showcasing
                        Audiosocket&rsquo;s library.
                      </li>
                      <li>
                        Share your favorite tracks in your videos or posts.
                      </li>
                      <li>
                        Offer exclusive discounts to your followers with your
                        affiliate code.
                      </li>
                    </ul>
                  </div>
                  <div className="join-now">
                    <Link
                      href="https://audiosocket.firstpromoter.com/"
                      className="btn"
                    >
                      Join Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="publisher-section">
        <div className="content-section">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6 p-0 blue-bg">
                <div className="textContent">
                  <h1 style={{ marginBottom: "7px" }}>For Publishers</h1>
                  <div style={{ paddingTop: "3rem", paddingBottom: "1rem" }}>
                    <p style={{ marginBottom: "0.25rem" }}>
                      Do you manage a blog, website, or online platform? The
                      Audiosocket Affiliate
                    </p>
                    <p style={{ marginBottom: "14px" }}>Program helps you:</p>

                    <ul style={{ marginBottom: "14px", paddingLeft: "28px" }}>
                      <li>
                        <span>Drive Engagement: </span>Use banners, widgets, and
                        links to promote Audiosocket effortlessly.
                      </li>
                      <li>
                        <span>Earn More: </span>Receive commissions for every
                        new subscriber you bring in.
                      </li>
                      <li>
                        <span>Leverage High-Converting Assets: </span>Access
                        pre-designed marketing materials to make promotion
                        simple and effective.
                      </li>
                    </ul>

                    <p style={{ marginTop: "1.5rem", marginBottom: "0rem" }}>
                      Content Ideas:
                    </p>

                    <ul style={{ marginBottom: "28px", paddingLeft: "28px" }}>
                      <li>
                        Write blog posts about the transformative power of music
                        in creative projects.
                      </li>
                      <li>
                        Add banners or widgets to your site for seamless
                        integration.
                      </li>
                      <li>
                        Highlight Audiosocket in resource pages for creators.
                      </li>
                    </ul>
                  </div>
                  <div className="join-now">
                    <Link
                      href="https://audiosocket.firstpromoter.com/"
                      className="btn"
                    >
                      Join Now
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 p-0">
                <div className="imgDiv">
                  <div className="artists-area">
                    <Image
                      src={arrowsSlide}
                      alt="arrows"
                      className="imgArrows"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="accordion-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12 col-lg-4">
              <div className="about-container">
                <div className="content-section">
                  <div className="image-wrapper">
                    <Image src={about} alt="about" className="aboutImg" />
                  </div>
                  <div className="text-content">
                    <h2>About Audiosocket</h2>
                    <p>
                      At Audiosocket, we believe that stories move the world—and
                      music is the emotional core that elevates storytelling to
                      greatness. That&rsquo;s why our catalog of 85,000+ tracks
                      and 25,000+ sound effects is curated to help creators
                      unlock the full potential of their visions. From viral
                      TikTok trends to cinematic masterpieces and groundbreaking
                      ad campaigns, Audiosocket&rsquo;s music powers moments
                      that captivate and inspire. We make royalty-free music
                      accessible to everyone through a streamlined licensing
                      process that frees creators to focus on what matters most:
                      telling unforgettable stories. As a women-owned and
                      operated company, we&rsquo;re committed to innovation and
                      creativity. Join us in empowering creators to push
                      boundaries and transform their stories into lasting
                      experiences.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12 col-lg-8">
              <div className="about-accordion">
                <h1
                  // className="mb-5"
                  style={{ marginBottom: "3rem" }}
                >
                  Amplify Artists, Create Impact
                </h1>

                <Collapse
                  items={[
                    {
                      key: "0",
                      label: "Championing Artists",
                      children: (
                        <>
                          We work with a diverse roster of 3,000+ artists across
                          250 genres, each meticulously selected for their
                          ability to inspire and elevate content. These creators
                          receive fair pay for their work, ensuring their
                          artistry is valued and their careers are supported.
                        </>
                      ),
                    },
                    {
                      key: "1",
                      label: "Your Role in Their Journey",
                      children: (
                        <>
                          When you share Audiosocket, you&apos;re doing more
                          than promoting an indie music company—you&apos;re
                          helping creators thrive. Every new subscriber you
                          refer directly contributes to the livelihoods of the
                          musicians and sound designers who provide the
                          emotional backbone of Audiosocket&apos;s catalog.
                        </>
                      ),
                    },
                    {
                      key: "2",
                      label: "Transforming Stories, Together",
                      children: (
                        <>
                          From Hollywood blockbusters to indie projects and
                          viral videos, the music you promote powers moments
                          that resonate with audiences everywhere. As an
                          affiliate, you become part of a mission to amplify
                          artists, inspire creators, and elevate storytelling to
                          new heights.
                        </>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section bluebg-section signup-section">
        <div className="content-center">
          <div className="fixed-container">
            <h1 style={{ marginBottom: "7px" }}>Join Us to Empower Creators</h1>
            <p>Sign up for the Audiosocket Affiliate Program today!</p>
            <div className="join-now">
              <Link
                href="https://audiosocket.firstpromoter.com/"
                className="btn"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Affiliate;
