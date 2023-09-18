import type { NextPage } from "next";
import Head from "next/head";
import aboutImage from "../images/about_maas.png";
import chatIcon from "../images/chat.svg";
import thunderIcon from "../images/thunder.svg";
import smileIcon from "../images/smilie.svg";
import rightArrow from "../images/right_arrow.svg";
import Image from "next/image";
import MaasItem from "../components/MaaS/MaasItem";
import rightSpeaker from "../images/rightSpeaker.png";
import leftSpeaker from "../images/leftSpeaker.png";
import { Col, Row } from "antd";
import MaasCard from "../components/MaaS/MaasCard";
import maasApi from "../images/maas_API.jpeg";
import maasToolkit from "../images/maaSToolkit.jpeg";
import maasStorefront from "../images/maasStorefront.jpeg";
import canva from "../images/canva.png";

const MaaS: NextPage = () => {
  const maasItems = [
    {
      icon: chatIcon,
      header: "Unparalleled Flexibility",
      content:
        "Deliver the perfect music experience with MaaS. Our robust APIs, advanced AI, and white-label solutions adapt to meet your needs and bring your vision to life.",
    },
    {
      icon: thunderIcon,
      header: "Hassle-Free Licensing",
      content:
        "Cut clearance cycles by 12-24 months with our globally-cleared commercial music catalog of 85,000+ tracks from 3000+ hand-picked artists. Available immediately and for any use.",
    },
    {
      icon: rightArrow,
      header: "Unleash The Power Of AI",
      content:
        "Enable enhanced searches, auto curate personalized playlists or stem and edit tracks effortlessly with the MaaS Toolkit — an advanced suite of AI tools to transform musical interactions.",
    },
    {
      icon: smileIcon,
      header: "Scale As You Grow",
      content:
        "With affordable startup rates and flexible pricing, we scale with your needs, accompanying your success story at every stage.",
    },
  ];

  const maasCards = [
    {
      image: maasApi,
      header: "MaaS API",
      content:
        "Integrate music into your offerings with MaaS API. Our music and Sound Effects can be licensed for any use within your tools, apps, games and virtual worlds. Stream it, sync it or sell it to your users.",
    },
    {
      image: maasStorefront,
      header: "MaaS Storefront",
      content:
        "MaaS Storefront is a white-label solution which offers a fully hosted, completely customizable, partner-branded version of our sister site, audiosocket.com.",
    },
    {
      image: maasToolkit,
      header: "MaaS Toolkit",
      content:
        "MaaS Toolkit offers our catalog of music with access to all of the AI bells and whistles including intuitive search, dynamic playlisting, AI-driven stemming, and precision editing & remixing features.",
    },
  ];

  return (
    <>
      <Head>
        <title>MaaS</title>
        <meta name="description" content="Audiosocket - MaaS" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <section id="home" className="maasSection" style={{ maxHeight: 600 }}>
        <div className="heroContent">
          <div className="maas-container">
            <h1
              style={{
                fontSize: 52,
                fontWeight: 600,
                textTransform: "capitalize",
                lineHeight: 1.2,
                letterSpacing: "0vw",
                width: 625,
              }}
            >
              High-Quality Music For Creators & Developers.
            </h1>
            <button className="maas-button">Learn More</button>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="maasSection"
        style={{ maxHeight: 752, background: "#272727" }}
      >
        <div className="heroContent">
          <div className="maas-container">
            <div className="d-flex" style={{ padding: "112px 0px" }}>
              <div>
                <h1
                  style={{
                    fontSize: 36,
                    fontWeight: "bold",
                  }}
                  className="bold-text-3"
                >
                  Experience The Ease Of Music-As-A-Service (MaaS)™
                </h1>
                <p className="para-text-about">
                  Music-as-a-Service (MaaS)™ is a one-stop developer tool for
                  building flexible, immersive music experiences into apps,
                  games, creator platforms, virtual worlds, metaverses, and
                  more. Tap into a vast commercial catalog of exceptionally
                  curated music, sound design, and SFX to empower your next
                  project.
                </p>
                <button className="maas-button">Get Started</button>
              </div>
              <div style={{ padding: "0px 40px" }}>
                <Image
                  src={aboutImage}
                  alt="picture of about"
                  width={528}
                  height={528}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        style={{ maxHeight: 580, background: "#272727" }}
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <div className="d-flex">
              {maasItems.map((item) => {
                return (
                  <MaasItem
                    icon={item.icon}
                    header={item.header}
                    content={item.content}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        style={{ maxHeight: 850, background: "#272727" }}
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <Row style={{ marginTop: 15 }}>
              <Col md={8} sm={24}>
                <div
                  style={{ backgroundColor: "#fff", height: 405, width: 405 }}
                >
                  <Image
                    src={leftSpeaker}
                    alt="left speaker"
                    height={405}
                    width={405}
                    style={{ display: "inline-block" }}
                  />
                </div>
              </Col>
              <Col md={8} sm={24}>
                <div
                  style={{
                    textAlign: "center",
                    width: 405,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "20px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: 20,
                      lineHeight: 1.5,
                      fontWeight: "bolder",
                      color: "#fff",
                      width: 334,
                      textAlign: "center",
                    }}
                  >
                    Your Perfect Soundtrack Awaits
                  </h3>
                  <p
                    style={{
                      padding: "0px 10px",
                      fontSize: 16,
                      lineHeight: 1.5,
                      letterSpacing: "normal",
                      color: "#fff",
                      width: 405,
                      textAlign: "center",
                    }}
                  >
                    With MaaS you’ll have access to one of the deepest and most
                    diverse catalogs of authentic, original music. Our artists’
                    music is trending on TikTok and being used by the biggest
                    brands, influencers, and networks in the world. Stand out
                    with incredible artistry.
                  </p>
                </div>
              </Col>
              <Col md={8} sm={24}>
                <div
                  style={{ backgroundColor: "#fff", height: 405, width: 405 }}
                >
                  <Image
                    src={rightSpeaker}
                    alt="left speaker"
                    height={405}
                    width={405}
                    style={{ display: "inline-block" }}
                  />
                </div>
              </Col>
            </Row>
            <div className="text-center" style={{ marginTop: 60 }}>
              <button className="maas-button" style={{ fontSize: 16 }}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="maasSection" style={{ maxHeight: 758 }}>
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <Row>
              {maasCards.map((card) => {
                return (
                  <Col md={8} sm={24} style={{ padding: 15 }}>
                    <MaasCard
                      header={card.header}
                      content={card.content}
                      image={card.image}
                    />
                  </Col>
                );
              })}
            </Row>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        style={{ maxHeight: 784, background: "#000" }}
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <Row
              style={{
                maxHeight: 560,
                background: "#fff",
                borderRadius: 25,
                boxSizing: "border-box",
              }}
            >
              <Col md={10} sm={24}>
                <Image
                  src={canva}
                  alt="canva"
                  width={548}
                  style={{ borderRadius: 25 }}
                />
              </Col>
              <Col
                md={13}
                sm={24}
                style={{
                  display: "flex",
                  padding: "64px",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  gap: "32px",
                }}
              >
                <h2
                  style={{
                    fontSize: 36,
                    lineHeight: 1.3,
                    color: "#101828",
                    fontWeight: "bold",
                    textAlign: "left",
                    textTransform: "capitalize",
                    letterSpacing: "0.5px",
                  }}
                >
                  Partnering With Audiosocket Has Been An Absolute Delight.
                </h2>
                <div>
                  <p
                    style={{
                      color: "#101828",
                      fontSize: 16,
                      lineHeight: 1.5,
                      letterSpacing: "normal",
                      marginBottom: "7%",
                    }}
                  >
                    The music provided by Audiosocket is undeniably some of the
                    most sought-after on Canva, resonating with our users and
                    elevating their creative experiences. However, what truly
                    sets Audiosocket apart is their team's dedication to
                    delivering above and beyond any ask. Their empathetic and
                    end-user-focused approach has been a key driver in fostering
                    successful results. We sincerely look forward to working
                    with this team more as our partnership develops.
                  </p>
                  <p
                    style={{
                      fontWeight: 600,
                      lineHeight: 1.5,
                      color: "#101828",
                      margin: 0,
                      fontSize: 18,
                    }}
                  >
                    Jared Ben
                  </p>
                  <p
                    style={{
                      lineHeight: 1.5,
                      color: "#101828",
                      fontSize: 16,
                      fontWeight: 400,
                    }}
                  >
                    Canva
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        style={{ maxHeight: 490, background: "#272727" }}
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 768, padding: "112px 0px" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <h2
                style={{
                  fontWeight: "bold",
                  textAlign: "center",
                  fontSize: 36,
                  lineHeight: 1.19,
                  letterSpacing: -0.5,
                  color: "#fff",
                  marginBottom: 15,
                  width: '90%'
                }}
              >
                Pick Your MaaS Plan Today And Start Building
              </h2>
              <div
                style={{
                  marginBottom: 0,
                  lineHeight: 1.5,
                  letterSpacing: "normal",
                  width: "100%",
                  color: "#fff",
                  textAlign: "center",
                  fontSize: 18,
                }}
              >
                Step into the future of music licensing and revolutionize your
                music experiences with one of
              </div>
              <div
                style={{
                  marginBottom: 0,
                  lineHeight: 1.5,
                  letterSpacing: "normal",
                  width: "100%",
                  color: "#fff",
                  textAlign: "center",
                  fontSize: 18,
                }}
              >
                our MaaS solutions. Explore how our cutting-edge platform can
                infuse creativity and
              </div>
              <div
                style={{
                  lineHeight: 1.5,
                  letterSpacing: "normal",
                  width: "100%",
                  color: "#fff",
                  textAlign: "center",
                  fontSize: 18,
                  marginBottom: 30,
                }}
              >
                musicality into your apps, games, worlds, and creator platforms.
              </div>
              <button className="maas-button" style={{}}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MaaS;
