import type { NextPage } from "next";
import Image from "next/image";
import SarahImg from "../images/redesign/sarah-hunt.jpg";
import { Col, Row } from "antd";

const SarahHunt: NextPage = () => {
  return (
    <>
      <div className="generalContent">
        <div className="fixed-container">
          <div className="sarah-hunt-memory">
            <Image src={SarahImg} alt="memory" />

            <div className="text-main">
              <p>
                In memory of <b>Sarah Hunt</b>, a cornerstone of the Audiosocket
                family for over 15 years, we honor a spirit that truly embodied
                the heart and soul of our musical mission.
              </p>

              <p>
                Sarah&apos;s deep care for our artists, our clients, and the
                music we championed was the soul of her work. With unwavering
                commitment and passion, Sarah was wholeheartedly dedicated to
                her team, peers and all that Audiosocket stands for.
              </p>

              <p>
                Her pride in our achievements was contagious - she inspired
                everyone around her and constantly celebrated our collective
                success. Her kindness, determination, independence, and strength
                were pillars that supported and uplifted everyone around her.
              </p>

              <p>
                Sarah&apos;s spirit was a driving force, a bright light that led
                by example and inspired all of us to be our best selves.
              </p>

              <div className="separator"></div>

              <Row
              // gutter={[32, 16]}
              >
                <Col md={12} xs={24}>
                  <div className="right-padding">
                    <p>
                      <b>About the Sarah Hunt Memorial Award</b>
                    </p>
                    <p>
                      To celebrate Sarah&apos;s memory and to carry forward her
                      values and spirit, the Sarah Hunt Memorial Award
                      recognizes exceptional Audiosocket artists who exemplify
                      dedication to their art and community—traits Sarah
                      championed throughout her career. This award is bestowed
                      annually in celebration of Sarah&apos;s birthday on June
                      26th, reflecting her lasting influence on Audiosocket and
                      our artistic community.
                    </p>

                    <div className="mt-5">
                      <p>
                        <b>How to apply:</b>
                      </p>
                      <ul className="list-area">
                        <li>Must be a registered Audiosocket artist</li>
                        <li>Cannot be a current Audiosocket employee</li>
                      </ul>
                    </div>
                  </div>
                </Col>
                <Col md={12} xs={24}>
                  <div className="left-padding">
                    <p>
                      <b>Application:</b>
                    </p>
                    <p>
                      Applications for the Sarah Hunt Memorial Award are open
                      until <b>May 31st</b>. To nominate an artist or apply,
                      please submit the following.
                    </p>

                    <div
                      // className=""
                      style={{ marginTop: "1rem" }}
                    >
                      <ol>
                        <li>
                          Contact information and artist/stage name as
                          registered on Audiosocket
                        </li>
                        <li>
                          A sentence or two about the applicant and why they
                          exhibit the qualities to receive this award.
                        </li>
                        <li>
                          If you are shortlisted as a possible winner, we will
                          reach out requesting 2-3 personal references from
                          industry peers and/or family members who can attest to
                          the nominee&apos;s embodiment of Sarah&apos;s values,
                          with detailed examples.
                        </li>
                      </ol>
                    </div>
                  </div>
                </Col>
              </Row>

              <div className="info-bottom">
                <p className="">
                  To apply or for further information or questions regarding the
                  application process, please email{" "}
                  <b>artists@audiosocket.com</b>. We encourage all eligible
                  artists inspired by Sarah&apos;s legacy to apply and help
                  continue her remarkable impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SarahHunt;
