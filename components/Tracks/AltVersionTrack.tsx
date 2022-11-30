import React from "react";
import Accordion from "react-bootstrap/Accordion";
import { Row, Col } from "react-bootstrap";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import Waveform from "../AudioPlayer/Waveform";
import TrackIcons from "./TrackIcons";
import PlayIcon from "../../images/playIcon.svg";

const AltVersionTrack = () => {
  return (
    <>
      <div className='altVersions'>
        <Accordion>
          <Accordion.Button eventKey='1' onClick={(e) => e}>
            <Accordion.Body eventKey='1'>
              <Row>
                <div className='trackRowWrapper'>
                  <div className='trackRow'>
                    <Col
                      className='trackingMusicArtist'
                      lg={2}
                      md={4}
                      sm={12}
                      xs={12}>
                      <div className='rowParticipant artistName'>
                        <Image src={PlayIcon} alt='playIcon' />

                        <div className='playButtonIcon'>
                          <span className='PlayTitle'>Tell Me IM Your</span>
                          <a className='fire'></a>
                          <p>
                            <a className='playArtist'>The Death Beats</a>
                          </p>
                        </div>
                      </div>
                    </Col>
                    <Col className='trackingWave' lg={6} md={3} sm={12} xs={12}>
                      {/* <Waveform
                    trackId={music.id}
                    duration={music.duration}
                    time={music.id == id ? currentTime : 0}
                    track={music.opusFile}
                    peakData={music.peakDataFile}
                  /> */}
                    </Col>
                    <Col lg={1} md={2} sm={12} xs={12}>
                      <div className='rowParticipant duration'>
                        <div style={{ display: "flex", alignItems: "center" }}>
                          2:45
                        </div>
                      </div>
                    </Col>

                    <Col
                      className='TrackingIcons'
                      lg={3}
                      md={3}
                      sm={12}
                      xs={12}>
                      <TrackIcons />
                    </Col>
                  </div>
                </div>
              </Row>
            </Accordion.Body>
          </Accordion.Button>
        </Accordion>
      </div>
    </>
  );
};

export default AltVersionTrack;
