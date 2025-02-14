import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import jenn from "../images/jenn.jpg";
import sarah from "../images/sarah.jpeg";
import bryan from "../images/bryan.jpg";
import shauna from "../images/shauna.jpg";
import sophie from "../images/sophie.jpeg";
import JM from "../images/JM.jpg";
import brad from "../images/brad.jpeg";
import vanessa from "../images/vanessa.jpg";
import lindsey from "../images/lindsey.jpeg";
import duddy from "../images/duddy.jpeg";
import jim from "../images/jim.jpeg";
import josh from "../images/josh.jpeg";
import craig from "../images/craig.jpeg";
import muaaz from "../images/muaaz.jpeg";
import ashley from "../images/Ashley.png";
import aiden from "../images/Aiden.jpg";
import ahmad from "../images/Ahmad.jpeg";
import dylan from "../images/Dylan.png";
import grace from "../images/grace.jpg";
import fplaceholder from "../images/fplaceholder.png";

const About: NextPage = () => {
  return (
    <>
      <Head>
        <title>About Us | Audiosocket</title>
        <meta name="description" content="Audiosocket is a music licensing company working in partnership with our clients to deliver on their vision while helping artists monetize their work. Meet our passionate and dedicated team." />
        <meta name="keywords" content="music licensing company, about audiosocket" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="aboutUs">
        <div className="fixed-container">
          <div className="aboutUsHead">
            <h1>About Us</h1>
            <p>
              Audiosocket makes finding and licensing great music simple. We are
              a collective of musicians and creative professionals who work in
              partnership with our clients to deliver on their vision while
              helping artists monetize their work.. Our soulful, energetic, and
              committed team understands the critical role music plays in
              bringing media to life.
            </p>

            <p>
              With in-house music supervisors and composers available,
              Audiosocket has the resources to cover any need your project calls
              for, whether it’s a snippet of a song or a full soundtrack. That’s
              how we established a reputation in the industry for exceptional
              music, outstanding service, and solid execution.
            </p>
          </div>
          <div className="staffWrapper">
            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={jenn}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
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
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Bryan Osuszek</p>
                <p className="designation">VP, Marketing</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={ashley}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Ashley Burghardt</p>
                <p className="designation">Director of Operations</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={dylan}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Dylan Hundley</p>
                <p className="designation">Head of Business Development</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={shauna}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Shauna Heckathorn</p>
                <p className="designation">Controller</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image src={JM} alt="About Us" className="staffItemImg"></Image>
              </div>
              <div className="staffBio">
                <p className="name">Justin Marcellus</p>
                <p className="designation">Head of Classification</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={sophie}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Sophie Ashdown Coady</p>
                <p className="designation">Project Management</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={brad}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Brad Couture</p>
                <p className="designation">Lead Producer</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={vanessa}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Vanessa Rogeiro</p>
                <p className="designation">Artist Manager & Creative</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={lindsey}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Lindsey Znosko</p>
                <p className="designation">Creative &amp; Sync Licensing</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={duddy}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Duddy</p>
                <p className="designation">
                  Executive Producer,
                  <br /> The RED Collective
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={jim}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Jim Hustwit</p>
                <p className="designation">
                  Lead Producer
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={josh}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Josh Collopy</p>
                <p className="designation">
                  Executive Producer, <br />
                  Custom Music. <br />
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={craig}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Craig Thorpe</p>
                <p className="designation">Clearance &amp; Catalog</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={grace}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Grace Bergeron</p>
                <p className="designation">Artist & Catalog Administrator</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={aiden}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Aiden Shufman</p>
                <p className="designation">Marketing & Creative Assistant</p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={muaaz}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Muaaz Rafi</p>
                <p className="designation">
                  Director of engineering
                </p>
              </div>
            </div>

            <div className="staffItem">
              <div className="staffImg">
                <Image
                  src={ahmad}
                  alt="About Us"
                  className="staffItemImg"
                ></Image>
              </div>
              <div className="staffBio">
                <p className="name">Ahmad Hayat</p>
                <p className="designation">
                  Technical Project Manager
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default About;
