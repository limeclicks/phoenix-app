import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import jenn from "../images/jenn.jpg";
import bryan from "../images/bryan.jpg";
import shauna from "../images/shauna.jpg";
import muaaz from "../images/muaaz.jpeg";
import ashley from "../images/Ashley.png";
import vanessa from "../images/vanessa.jpg";
import craig from "../images/craig.jpeg";
import JM from "../images/JM.jpg";
import lindsey from "../images/lindsey.jpeg";
import sophie from "../images/sophie.jpeg";
import ahmad from "../images/Ahmad.jpeg";
import aiden from "../images/Aiden.jpg";
import grace from "../images/grace.jpg";
import dylan from "../images/Dylan.png";
import duddy from "../images/duddy.jpeg";
import brad from "../images/brad.jpeg";
import jim from "../images/jim.jpeg";
import josh from "../images/josh.jpeg";

const About: NextPage = () => {
  return (
    <>
      <Head>
        <title>About Us | Audiosocket</title>
        <meta
          name="description"
          content="Audiosocket is a music licensing company working in partnership with our clients to deliver on their vision while helping artists monetize their work. Meet our passionate and dedicated team."
        />
        <meta
          name="keywords"
          content="music licensing company, about audiosocket"
        />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="aboutUs">
        <div className="fixed-container">
          <div className="aboutUsHead">
            <h1>About Us</h1>
            <p style={{ marginBottom: "14px" }}>
              Audiosocket makes finding and licensing great music simple. We are
              a collective of musicians and creative professionals who work in
              partnership with our clients to deliver on their vision while
              helping artists monetize their work. Our soulful, energetic, and
              committed team understands the critical role music plays in
              bringing media to life.
            </p>
            <p style={{ marginBottom: "14px" }}>
              With in-house music supervisors and composers available,
              Audiosocket has the resources to cover any need your project calls
              for, whether it’s a snippet of a song or a full soundtrack. That’s
              how we established a reputation in the industry for exceptional
              music, outstanding service, and solid execution.
            </p>
          </div>

          <div className="staffWrapper">
            {/* Directors (Top Row): Jenn, Bryan, Shauna, Muaaz, Ashley */}
            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={jenn}
                  alt="Jenn Anderson-Miller"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Jenn Anderson-Miller</p>
                <p className="designation">CEO &amp; Co-Founder</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={bryan}
                  alt="Bryan Osuszek"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Bryan Osuszek</p>
                <p className="designation">VP, Marketing</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={shauna}
                  alt="Shauna Heckathorn"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Shauna Heckathorn</p>
                <p className="designation">Controller</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image src={muaaz} alt="Muaaz Rafi" className="staffItemImg" />
              </div>
              <div className="staffBio">
                <p className="name">Muaaz Rafi</p>
                <p className="designation">Director of Engineering</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={ashley}
                  alt="Ashley Burghardt"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Ashley Burghardt</p>
                <p className="designation">Director of Operations</p>
              </div>
            </div>

            {/* Department Managers (Middle Row): Vanessa, Craig, Justin, Lindsey, Sophie */}
            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={vanessa}
                  alt="Vanessa Rogeiro"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Vanessa Rogeiro</p>
                <p className="designation">Artist Manager &amp; Creative</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={craig}
                  alt="Craig Thorpe"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Craig Thorpe</p>
                <p className="designation">Clearance &amp; Catalog</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={JM}
                  alt="Justin Marcellus"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Justin Marcellus</p>
                <p className="designation">Head of Classification</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={lindsey}
                  alt="Lindsey Znosko"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Lindsey Znosko</p>
                <p className="designation">Creative &amp; Sync Licensing</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={sophie}
                  alt="Sophie Ashdown Coady"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Sophie Ashdown</p>
                <p className="designation">Project Management</p>
              </div>
            </div>

            {/* Staff (Bottom Row): Ahmad, Aiden, Grace, Dylan */}
            <div className="staffItem">
              <div className="staffImg">
                <Image src={ahmad} alt="Ahmad Hayat" className="staffItemImg" />
              </div>
              <div className="staffBio">
                <p className="name">Ahmad Hayat</p>
                <p className="designation">Technical Project Manager</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={aiden}
                  alt="Aiden Shufman"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Aiden Shufman</p>
                <p className="designation">
                  Marketing &amp; Creative Assistant
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={grace}
                  alt="Grace Bergeron"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Grace Bergeron</p>
                <p className="designation">
                  Artist &amp; Catalog Administrator
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={dylan}
                  alt="Dylan Hundley"
                  className="staffItemImg"
                />
              </div>
              <div className="staffBio">
                <p className="name">Dylan Hundley</p>
                <p className="designation">Head of Business Development</p>
              </div>
            </div>

            {/* Producers (Final Row): Duddy, Brad, Jim, Josh */}
            <div className="staffItem">
              <div className="staffImg">
                <Image src={duddy} alt="Duddy" className="staffItemImg" />
              </div>
              <div className="staffBio">
                <p className="name">Duddy</p>
                <p className="designation">
                  Executive Producer,
                  <br />
                  The RED Collective
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image src={brad} alt="Brad Couture" className="staffItemImg" />
              </div>
              <div className="staffBio">
                <p className="name">Brad Couture</p>
                <p className="designation">Lead Producer</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image src={jim} alt="Jim Hustwit" className="staffItemImg" />
              </div>
              <div className="staffBio">
                <p className="name">Jim Hustwit</p>
                <p className="designation">Lead Producer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
