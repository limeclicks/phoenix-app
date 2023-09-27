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
import { Alert, Col, Row } from "antd";
import MaasCard from "../components/MaaS/MaasCard";
import maasApi from "../images/maas_API.jpeg";
import maasToolkit from "../images/maaSToolkit.jpeg";
import maasStorefront from "../images/maasStorefront.jpeg";
import canva from "../images/canva.png";
import AccordianItem from "../components/MaaS/AccordianItem";
import MaasForm from "../components/MaaS/MaasForm";
import { useSelector } from "react-redux";
import { RootState } from "../store";

const MaaS: NextPage = () => {
  const maasItems = [
    {
      icon: chatIcon,
      header: "Unparalleled Flexibility",
      content:
        "Deliver the perfect music experience with MaaS. Our robust APIs, advanced AI, and white-label solutions adapt to meet your needs and bring your vision to life."
    },
    {
      icon: thunderIcon,
      header: "Hassle-Free Licensing",
      content:
        "Cut clearance cycles by 12-24 months with our globally-cleared commercial music catalog of 85,000+ tracks from 3000+ hand-picked artists. Available immediately and for any use."
    },
    {
      icon: rightArrow,
      header: "Unleash The Power Of AI",
      content:
        "Enable enhanced searches, auto curate personalized playlists or stem and edit tracks effortlessly with the MaaS Toolkit — an advanced suite of AI tools to transform musical interactions."
    },
    {
      icon: smileIcon,
      header: "Scale As You Grow",
      content:
        "With affordable startup rates and flexible pricing, we scale with your needs, accompanying your success story at every stage."
    }
  ];

  const maasCards = [
    {
      image: maasApi,
      header: "MaaS API",
      content:
        "Integrate music into your offerings with MaaS API. Our music and Sound Effects can be licensed for any use within your tools, apps, games and virtual worlds. Stream it, sync it or sell it to your users."
    },
    {
      image: maasStorefront,
      header: "MaaS Storefront",
      content:
        "MaaS Storefront is a white-label solution which offers a fully hosted, completely customizable, partner-branded version of our sister site, audiosocket.com."
    },
    {
      image: maasToolkit,
      header: "MaaS Toolkit",
      content:
        "MaaS Toolkit offers our catalog of music with access to all of the AI bells and whistles including intuitive search, dynamic playlisting, AI-driven stemming, and precision editing & remixing features."
    }
  ];

  const column1 = [
    {
      title: "What is MaaS (Music-as-a-Service)™?",
      content:
        "MaaS (Music as a Service)™ is a music search and licensing technology that lets our media partners provide music licensing solutions to their end users. Your users can search, stream, and sync tens of thousands of pre-cleared tracks from our quality roster of bands and award-winning composers. MaaS™ is fundamentally designed for a seamless integration into a variety of platforms including gaming, mobile, video editing and AR/VR sites. With MaaS™ you can deliver over 80,000 unique tracks, for use in any media."
    },
    {
      title: "What is MaaS Storefront?",
      content:
        "MaaS™ Storefront offers digital media partners a hosted, individually-branded, and customizable version of our sister site audiosocket.com. Storefront is hosted by Audiosocket and eliminates the need for integration on the partner’s end. Just provide your brand guidelines, and our team will 'skin' a Storefront to match your brand identity. For filmmakers and content creators, the MaaS™ Storefront provides a plug-and-play web presence. Storefront delivers affordable, copyright-compliant music for immediate discovery and licensing for any partner site or platform. Have questions about MaaS™ Storefront? Please get in touch."
    },
    {
      title: "What is Audiosocket's family of brands?",
      content:
        "Audiosocket's family of brands include SyncHits, ASX and Audiosocket. Each brand uniquely serves a different clientele depending on the type of licensing needs. Audiosocket offers creators and small businesses an easy way to secure web licenses for content published online. ASX serves large businesses, networks, trailer houses, media studios and other customers in need of music licenses for Film, TV, Broadcast and additional extended media rights. ASX also has an exclusive catalog of premium film and tv music with a dedicated sales staff offering white glove services. SyncHits services enterprise clients and developers through direct integrations and partnerships. With SyncHits, platform providers can offer their end-users over 100,000 songs and sound effects directly from their app, game or website."
    },
    {
      title: "What genres of music does MaaS offer?",
      content:
        "MaaS offers over 250 genres of music such as: pop, rock, electronic, hip-hop, orchestral, ambient, jazz, world, and classical. Find the right music for your apps, games, and more, with trending tracks and a broad selection. Create immersive experiences across styles and genres."
    },
    {
      title: "Are there APIs available to simplify the integration process?",
      content:
        "Yes, via our API developers can seamlessly integrate music playback, metadata retrieval, search, and more into their apps or platforms."
    },
    {
      title:
        "Is the music in the MaaS catalog royalty-free, or will I need to pay additional fees for usage?",
      content:
        "Not all the music in the MaaS catalog is royalty-free. Additional fees may apply for usage. Licensing agreements and fees vary. Please review terms to understand usage rights or contact support@audiosocket.com"
    },
    {
      title:
        "Can I customize the music playback, such as volume, looping, or transitioning between tracks?",
      content:
        "Yes, you can customize music playback and all features within your product. Control volume, looping, and track transitions. Enhance audio balance, create continuous loops, and switch seamlessly between tracks. Tailor music to apps, games, metaverses, and more for immersive user experiences."
    },
    {
      title:
        "What is the level of customer support provided by MaaS, and are there any resources or documentation available for developers?",
      content:
        "MaaS provides customer support, resources, and documentation for developers. The level of support depends on the terms of your agreement. Explore the developer docs or reach out for assistance if you have any questions."
    },
    {
      title:
        "Can I use MaaS to integrate music into both offline and online experiences within my project?",
      content:
        "MaaS offers versatile music integrations across platforms, devices, and environments and you may use MaaS in both online and offline experiences per the terms of your agreement. Please get in touch with us to discuss these Terms and secure the needed rights to support your products."
    },
    {
      title: "I'm a developer, can I use MaaS™?",
      content:
        "MaaS API was created with developers in mind. We're always excited to explore new opportunities for our artists. Get in touch with us to share an overview of your idea and request an API key. We'll review your idea and grant your team access after we execute a mutual NDA."
    }
  ];

  const column2 = [
    {
      title: "What is MaaS API?",
      content:
        "MaaS™ API enables any digital media company to deliver music to their end-users via a direct integration. Our API enables our partners to build a custom music solution, to suit any use-case, directly into their site or platform. You control all the design, features, search functionality, file formats and delivery. Have questions about MaaS™ API? Please get in touch."
    },
    {
      title: "I'm a developer, can I use MaaS™?",
      content:
        "MaaS API was created with developers in mind. We're always excited to explore new opportunities for our artists. Get in touch with us to share an overview of your idea and request an API key. We'll review your idea and grant your team access after we execute a mutual NDA."
    },
    {
      title: "How extensive is MaaS's music catalog?",
      content:
        "MaaS offers access to 100,000+ songs & sound effects across genres for developers. Find energetic tracks, ambient melodies, and sound effects to enhance user interactions. Elevate your projects with diverse music options for immersive app, game, social platform experiences, and more."
    },
    {
      title:
        "Can I preview the tracks before integrating them into my project?",
      content:
        "MaaS offers access to 100,000+ songs & sound effects across genres for developers. Find energetic tracks, ambient melodies, and sound effects to enhance user interactions. Elevate your projects with diverse music options for immersive app, game, social platform experiences, and more."
    },
    {
      title:
        "Are there any limitations or restrictions on how the music can be used within my project?",
      content:
        "MaaS can enable any type of use, but the terms of each plan vary. Users must adhere to their agreement's terms, including usage rights and restrictions on platforms, duration, and distribution. Reviewing and understanding the terms of your agreement ensures compliance and aligns your music integration with the negotiated rights."
    },
    {
      title:
        "How does MaaS handle in-app music purchases or sublicensing for user-generated content?",
      content:
        "MaaS enables in-app music purchases and sublicensing for user-generated content. Developers can monetize projects by offering sync rights, streaming and premium content purchases. Users can incorporate music in their creations, complying with copyrights. Implementation varies based on agreements."
    },
    {
      title:
        "Can I use the music from MaaS for promotional materials, such as trailers or social media posts?",
      content:
        "Yes, you can use music from MaaS for promos, trailers, or social media posts based on your agreement's terms. Be sure to discuss these rights when you reach out or check your licensing agreement for specifics if you're an existing customer. Complying with terms ensures legal and ethical use of our artist's work."
    },
    {
      title:
        "How does MaaS ensure the security and privacy of the music and user data within my project?",
      content:
        "MaaS prioritizes security and privacy of music and user data. We use industry-standard practices, encryption, access controls, and secure storage. And we comply with all data protection laws. Please review terms for specific measures."
    }
  ];

  const { done } = useSelector((state: RootState) => state.notification);

  const scrollToAbout = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Head>
        <title>Music-as-a-Service (MaaS)™ | Audiosocket</title>
        <meta
          name="description"
          content="Integrate premium music into apps, games, metaverses and more. Elevate your user experiences with our globally-cleared music catalog and suite of AI-enhanced tools. Empower your projects with MaaS today!"
        />
        <meta
          name="description"
          content="Music-as-a-Service, Music Licensing, API Integration, White-Label Solutions, Commercial Music Catalog, Music for Creators, Music for Developers, AI Music Toolkit, Flexible Music Experiences, Metaverse Soundtracks, MaaS, music integrations, Music for Games, Music for Apps, Music for the Metaverse, Music for TikTok, Music for Social Media"
        />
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
                width: 625
              }}
            >
              High-Quality Music For Creators & Developers.
            </h1>
            <button
              onClick={() => scrollToAbout("about")}
              className="maas-button"
            >
              Learn More
            </button>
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
                    fontWeight: "bold"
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
              </div>
              <div className="about-of-picture" style={{ padding: "0px 40px" }}>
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
        id="menuItemsMaas"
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
                    key={item.header}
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
        id="artistsMaas"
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
                    padding: "20px"
                  }}
                >
                  <h3
                    style={{
                      fontSize: 20,
                      lineHeight: 1.5,
                      fontWeight: "bolder",
                      color: "#fff",
                      width: 334,
                      textAlign: "center"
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
                      textAlign: "center"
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
              <button
                onClick={() => scrollToAbout("contactUsMaas")}
                className="maas-button"
                style={{ fontSize: 16 }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        id="toolSetMaas"
        style={{ maxHeight: 758 }}
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <Row>
              {maasCards.map((card) => {
                return (
                  <Col md={8} sm={24} style={{ padding: 15 }} key={card.header}>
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
        id="canvaMaas"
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
                boxSizing: "border-box"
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
                  gap: "32px"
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
                    letterSpacing: "0.5px"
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
                      marginBottom: "7%"
                    }}
                  >
                    The music provided by Audiosocket is undeniably some of the
                    most sought-after on Canva, resonating with our users and
                    elevating their creative experiences. However, what truly
                    sets Audiosocket apart is their team&#39;s dedication to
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
                      fontSize: 18
                    }}
                  >
                    Jared Ben
                  </p>
                  <p
                    style={{
                      lineHeight: 1.5,
                      color: "#101828",
                      fontSize: 16,
                      fontWeight: 400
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
        id="pickYourMaas"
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
                width: "100%"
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
                  width: "90%"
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
                  fontSize: 18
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
                  fontSize: 18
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
                  marginBottom: 30
                }}
              >
                musicality into your apps, games, worlds, and creator platforms.
              </div>
              <button
                onClick={() => scrollToAbout("contactUsMaas")}
                className="maas-button"
                style={{ fontSize: 16 }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#fff" }}>
        <div style={{ maxWidth: 860, padding: "112px 0px", margin: "0 auto" }}>
          <h1
            style={{
              textAlign: "center",
              marginBottom: "10%",
              color: "#272727",
              fontSize: "36px",
              lineHeight: "1.3",
              fontWeight: "600",
              letterSpacing: "0vw",
              textTransform: "capitalize"
            }}
          >
            Frequently Asked Questions
          </h1>
          <div
            style={{
              display: "flex"
            }}
          >
            <div style={{ flex: 1 }}>
              {column1.map((item, index) => (
                <AccordianItem
                  key={index}
                  title={item.title}
                  content={item.content}
                />
              ))}
            </div>
            <div style={{ flex: 1 }}>
              {column2.map((item, index) => (
                <AccordianItem
                  key={index}
                  title={item.title}
                  content={item.content}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        className="maasSection"
        style={{ maxHeight: 945 }}
        id="contactUsMaas"
      >
        <div className="heroContent" style={{ padding: 0 }}>
          <div
            className="maas-container"
            style={{ maxWidth: 1280, padding: "112px 0px" }}
          >
            <Row>
              <Col md={12} sm={24}>
                <h1
                  style={{
                    fontWeight: "bolder",
                    fontSize: 36,
                    lineHeight: 1.3,
                    letterSpacing: "0.01rem",
                    color: "hsla(0, 0.00%, 100.00%, 1.00)",
                    marginBottom: 15
                  }}
                >
                  How Can MaaS Amp Up Your Project?
                </h1>
                <p
                  style={{
                    color: "hsla(0, 0.00%, 100.00%, 1.00)",
                    fontSize: 18,
                    lineHeight: 1.5,
                    letterSpacing: "normal"
                  }}
                >
                  Tell us about your project and we&#39;ll tailor a solution
                  just for you.
                </p>
              </Col>
              <Col md={12} sm={24}>
                {done ? (
                  <Alert
                    message="Successfully Request Sent!"
                    description="Thank you for your inquiry, Our team will review it and get in touch to gather more information and contact you."
                    type="success"
                  />
                ) : (
                  <MaasForm />
                )}
              </Col>
            </Row>
          </div>
        </div>
      </section>
    </>
  );
};

export default MaaS;
