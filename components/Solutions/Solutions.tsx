import React from "react";
import Image from "next/image";
import audioSocket from "../../images/socketlogo.png"
import asx from "../../images/asxlogo.png"
import maas from "../../images/maaslogo.png"
import starOrbit from "../../images/star-orbit.png"
import curveUp from "../../images/solution-curveUp.png"
import curveDown from "../../images/solution-curveDown.png"

const Solutions = () => {
    return (
        <section className="SolutionSection">
            <div className="curveUp">
                <Image src={curveUp} alt="curveUp" />
            </div>

            <div className="starOrbit">
                <Image src={starOrbit} alt="starOrbit" />
            </div>

            <div className="fixed-container">
                <h1>Solutions tailored to you</h1>

                <div className="row">
                    <div className="col-lg-4">
                        <div className="audioItem">
                            <div className="imgDiv">
                                <Image src={audioSocket} alt="audioSocket" />
                            </div>
                            <div className="contentArea">
                                <div>
                                    <h6>Audiosocket</h6>
                                    <p>Web subs for personal users and small businesses.</p>
                                </div>
                                
                                <button className="btn">
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="audioItem">
                            <div className="imgDiv">
                                <Image src={asx} alt="asx" />
                            </div>
                            <div className="contentArea">
                                <div>
                                    <h6>ASX</h6>
                                    <p>Media professionals needing expanded rights for
                                        Film / TV / Ads / Games / VOD / etc.</p>
                                </div>
                                
                                <button className="btn">
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="audioItem">
                            <div className="imgDiv">
                                <Image src={maas} alt="maas" className="maas-img" />
                            </div>
                            <div className="contentArea">
                                <div>
                                    <h6>MaaS</h6>
                                    <p>Developer or Company needing a music
                                        integration solution.</p>
                                </div>
                                
                                <button className="btn">
                                    Learn more
                                </button>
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
