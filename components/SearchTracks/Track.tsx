import React from "react";
import { Row, Col } from "react-bootstrap";
import { RootState } from "../../store";
import Waveform from "../AudioPlayer/Waveform";
import { useSelector } from "react-redux";
import TrackIcons from "./TrackIcons";
import { ITrack } from "../../store/tracksSlice";
import TrackPlay from "./TrackPlay";
import TrackArtistIcons from "./TrackArtistIcons";

interface ITrackProps {
  music: ITrack;
  showMoveBtn?: Boolean;
}

const Track = ({ music, showMoveBtn = false }: ITrackProps) => {
  const { id, currentTime, isArtist } = useSelector(
    (state: RootState) => state.player
  );

  const convertSecInToMin = (duration: number) => {
    if (duration != null) {
      let minutes = Math.floor(duration / 60);
      let seconds = Math.round(duration % 60); 
  
      if (seconds === 60) {
        minutes += 1;
        seconds = 0;
      }
      
      const minuteStr = minutes.toString().padStart(2, "0");
      const secondStr = seconds.toFixed(0).padStart(2, "0");
  
      return `${minuteStr}:${secondStr}`;
    }
  };
  
  
  return (
    <>
      <Row className="trackingRow">
        <div className="trackRowWrapper">
          <div className="trackRow">
            <Col className="trackingMusicArtist" lg={2} md={3} sm={12} xs={12}>
              <TrackPlay music={music} showMoveBtn={showMoveBtn} />
            </Col>
            <Col className="trackingWave" lg={6} md={3} sm={12} xs={12}>
              {music.processingError ? (
                <span className="processing-error-message">
                  Please re-upload the track. If it still doesn&apos;t work, please contact support at <a href="mailto:artists@audiosocket.com">artists@audiosocket.com</a>
                </span>
              ) : !music.processed ? (
                <span>Processing....</span>
              ) : (
                <Waveform
                  trackId={music.id}
                  duration={music.duration}
                  // @ts-ignore
                  time={music.id == id ? currentTime : 0}
                  track={music.opusFile}
                  peakData={music.peakDataFile}
                />
              )}
            </Col>
            <Col lg={1} md={2} sm={12} xs={12}>
              {!music.processed ? null : (
                <div className="rowParticipant duration">
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {convertSecInToMin(music.duration)}
                  </div>
                </div>
              )}
            </Col>

            <Col className="TrackingIcons" lg={3} md={4} sm={12} xs={12}>
              {isArtist ? (
                <TrackArtistIcons track={music} />
              ) : (
                <TrackIcons track={music} />
              )}
            </Col>
          </div>
        </div>
      </Row>
    </>
  );
};

export default Track;
