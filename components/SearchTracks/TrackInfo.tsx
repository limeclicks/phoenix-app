import { capitalize, isEmpty } from "lodash";
import React from "react";
import { OverlayTrigger, Popover, Row, Col } from "react-bootstrap";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { ITrack } from "../../store/tracksSlice";

interface ITrackProps {
  track: ITrack;
}

const TrackInfo = ({ track }: ITrackProps) => {
  return (
    <OverlayTrigger
      placement="top"
      trigger="click"
      rootClose
      overlay={
        <Popover className="poper">
          <Popover.Body>
            <Row style={{ width: "350px" }}>
              <Col xs={4}>
                <span className="trackPoper">Track ID</span>
              </Col>
              <Col xs={8}>
                <p className="trackPara">{track.id}</p>
              </Col>
            </Row>
            <Row style={{ width: "350px" }}>
              <Col xs={4}>
                <span className="trackPoper">Artist</span>
              </Col>
              <Col xs={8}>
                <p className="trackPara">{track.artist}</p>
              </Col>
            </Row>
            {track.genres.length > 0 && (
              <Row style={{ width: "350px" }}>
                <Col xs={4}>
                  <span className="trackPoper">Genres</span>
                </Col>
                <Col xs={8}>
                  <p className="trackPara">
                    {track.genres
                      .map((genre: string) => {
                        return capitalize(genre);
                      })
                      .join(", ")}
                  </p>
                </Col>
              </Row>
            )}
            {track.themes.length > 0 && (
              <Row style={{ width: "350px" }}>
                <Col xs={4}>
                  <span className="trackPoper">Themes</span>
                </Col>
                <Col xs={8}>
                  <p className="trackPara">
                    {track.themes
                      .map((theme: string) => {
                        return capitalize(theme);
                      })
                      .join(", ")}
                  </p>
                </Col>
              </Row>
            )}
            {track.moods.length > 0 && (
              <Row style={{ width: "350px" }}>
                <Col xs={4}>
                  <span className="trackPoper">Moods</span>
                </Col>
                <Col xs={8}>
                  <p className="trackPara">
                    {track.moods
                      .map((mood: string) => {
                        return capitalize(mood);
                      })
                      .join(", ")}
                  </p>
                </Col>
              </Row>
            )}
            {!isEmpty(track.musicalKey) && (
              <Row style={{ width: "350px" }}>
                <Col xs={4}>
                  <span className="trackPoper">Chords</span>
                </Col>
                <Col xs={8}>
                  <p className="trackPara">{track.musicalKey}</p>
                </Col>
              </Row>
            )}

            {track.instruments.length > 0 && (
              <Row style={{ width: "350px" }}>
                <Col xs={4}>
                  <span className="trackPoper">Instruments</span>
                </Col>
                <Col xs={8}>
                  <p className="trackPara">
                    {track.instruments
                      .map((instrument: string) => {
                        return capitalize(instrument);
                      })
                      .join(", ")}
                  </p>
                </Col>
              </Row>
            )}
          </Popover.Body>
        </Popover>
      }
    >
      <a>
        <IoIosInformationCircleOutline
          size={28}
          style={{
            stroke: "rgb(73 74 75)",
            fill: "rgb(156 157 159)",
            strokeWidth: "0px",
            position: "relative",
            top: "3px"
          }}
        />
      </a>
    </OverlayTrigger>
  );
};

export default TrackInfo;
