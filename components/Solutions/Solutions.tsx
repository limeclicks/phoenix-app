import React from "react";
import Image from "next/image";
import audioSocket from "../../images/socketlogo.png";
import asx from "../../images/asxlogo.png";
import maas from "../../images/maaslogo.png";
import starOrbit from "../../images/star-orbit.png";
import curveUp from "../../images/solution-curveUp.png";
import curveDown from "../../images/solution-curveDown.png";
import Link from "next/link";

const Solutions = () => {
  return (
    <section className="SolutionSection">
      <div className="curveUp">
        <Image src={curveUp} alt="curveUp" />
      </div>

      {/* <div className="starOrbit">
        <Image src={starOrbit} alt="starOrbit" />
      </div> */}

      <div className="fixed-container">
        <h1>Solutions tailored to you</h1>

        <div className="row">
          <div className="col-xs-6 col-sm-12 col-md-6 col-lg-4">
            <div className="audioItem">
              <div className="imgDiv">
                <Image src={audioSocket} alt="audioSocket" quality={100} />
              </div>
              <div className="contentArea">
                <div>
                  <h6>Audiosocket</h6>
                  <p>
                    Audiosocket is a music licensing company that makes finding
                    and licensing great music simple via its intuitive search
                    and unlimited music subscriptions.
                    <br />
                    <br />
                  </p>
                </div>
                <Link href="/search" className="btn">
                  Start Your Search
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xs-6 col-sm-12 col-md-6 col-lg-4">
            <div className="audioItem">
              <div className="imgDiv">
                <Image src={asx} alt="asx" quality={100} />
              </div>
              <div className="contentArea">
                <div>
                  <h6>ASX</h6>
                  <p>
                    ASX is Audiosocket&apos;s premium music catalog for ad
                    agencies, trailer houses, film/tv studios, music
                    supervisors, networks, brands, and more.
                    <br />
                    <br />
                  </p>
                </div>
                <a
                  href="/pricing?type=enterprise"
                  target="_blank"
                  className="btn"
                >
                  Request Access
                </a>
              </div>
            </div>
          </div>
          <div className="col-xs-6 col-sm-12 col-md-6 col-lg-4">
            <div className="audioItem">
              <div className="imgDiv">
                <Image
                  src={maas}
                  alt="maas"
                  className="maas-img"
                  quality={100}
                />
              </div>
              <div className="contentArea">
                <div>
                  <h6>MaaS</h6>
                  <p>
                    Deliver high-quality music to your end-users with our robust
                    APIs, developer tools, white-label solutions and
                    globally-cleared catalog.
                    <br />
                    <br />
                  </p>
                </div>

                <Link href="/music-as-a-service" className="btn">
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="curveDown">
        <Image src={curveDown} alt="curveDown" />
      </div>
    </section>
  );
};

export default Solutions;
