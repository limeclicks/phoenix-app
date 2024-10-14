import React, { useState } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { Row, Col, Button } from "antd";
import ArtisitForm from "../../components/Artists/Registration/ArtisitForm";
import ConditionallyRender from "../../components/General/ConditionallyRender";

const Registration: NextPage = () => {
  const [showPostRegisterView, setShowPostRegisterView] = useState(false);
  const router = useRouter();
  const { unlock } = router.query;

  return (
    <>
      <Head>
        <title>Audiosocket - Artists Registration</title>
        <meta name="description" content="Audiosocket - Artists Registration" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
        <style type="text/css">{`
          @media (max-width: 800px) {
            #__next {
              width: 100vh !important;
            }
          }
        `}</style>
      </Head>
      {unlock === "registration" ? (
        <div className="generalContent">
          <div className="fixed-container">
            <h1 className="gCHeading" style={{ margin: 0 }}>
              Join the Family
            </h1>
            <hr />
            <p>
              Looking to place your music in the Audiosocket catalog? Please
              provide some basic information and upload four original songs (no
              covers). If your music is a good fit for our current needs, we will
              reach out with more information. We can&#39;t wait to hear your
              work!
            </p>
            <Row gutter={16}>
              <Col sm={12} xs={24}>
                <ConditionallyRender
                  condition={!showPostRegisterView}
                  fallback={
                    <div className="mt-2">
                      <h4>Thanks!</h4>
                      <p>
                        We can&apos;t wait to listen to your music, and we&apos;ll
                        get back to you within 90 days.
                      </p>
                      <Button
                        type="primary"
                        onClick={() => router.replace("/audition/faqs")}
                      >
                        Read FAQ
                      </Button>
                    </div>
                  }
                >
                  <ArtisitForm
                    onRegistered={() => setShowPostRegisterView(true)}
                  />
                </ConditionallyRender>
              </Col>
              <Col sm={12} xs={24}>
                <h2>The Deal</h2>
                <ul style={{ listStyle: "disc" }}>
                  <li>
                    We have two catalogs, Audiosocket and ASX (Audiosocket
                    Exclusives). Please indicate if you&#39;re interested in being
                    considered for an exclusive spot on our roster. The reason we
                    have an exclusive catalog is because many higher end
                    Film/TV/Ad Studios won&#39;t accept non-exclusive submissions.
                    We give artists an opportunity to decide which makes the most
                    sense for them when they audition. The exclusive roster is
                    much smaller and includes additional benefits such as higher
                    splits on sync fees, international sub-publishing and
                    quarterly pitch reports. But to be clear, it means Audiosocket
                    will represent the music you submit to us exclusively.
                  </li>
                  <li>
                    The Non-exclusive Deal is 25/75. If you&#39;re offered a place
                    on our non-exclusive roster, it means you can license your
                    music to other companies or projects at any time. We
                    commission 75% of the upfront fee (gross licensing fee) and
                    publishing royalties and you receive 25% of the upfront fee
                    and 100% of the writer&#39;s share of royalties.
                  </li>
                  <li>
                    The Exclusive Deal is 50/50. If you&#39;re offered a place on
                    our exclusive roster, we share equally in upfront licensing
                    fees as well as backend royalties. You would work with
                    Audiosocket exclusively to license your tracks. The music you
                    submit would also be distributed globally via our network of
                    sub-publishers.
                  </li>
                  <li>
                    Have questions?{" "}
                    <a href="mailto:artists@audiosocket.com">Contact us</a>.
                  </li>
                </ul>
                <h2 style={{ marginTop: "40px" }}>The Timeline</h2>
                <p>
                  We&#39;ll get back to you within 90 days. We appreciate your
                  patience: We want to give your music the good, hard listening it
                  deserves.
                </p>
              </Col>
            </Row>
          </div>
        </div>
      ) : (
        <div className="closeAuditions">
          <div style={{ margin: "10px auto", width: "800px" }}>
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSfbLcPLbrGK63EtG0l2zcm_iWT0sE5oE0NYMgMxjoLcA5SX4g/viewform?embedded=true"
              width="640"
              height="850px"
            >
              Loading…
            </iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default Registration;