import React, { useEffect } from "react";
import { Row, Col, Accordion } from "react-bootstrap";
import { RootState } from "../../store";
import Waveform from "../AudioPlayer/Waveform";

import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import PlayIcon from "../../images/playIcon.svg";
import PauseIcon from "../../images/pause.svg";
import TrackIcons from "./TrackIcons";
import { changeTrack, playingStatus } from "../../store/playerSlice";

import { ITrack } from "../../store/tracksSlice";
import ArtistName from "./ArtistName";

interface ITrackProps {
  music: ITrack;
}

const Track = ({ music }: ITrackProps) => {
  const { id, currentTime, duration, track, isPlaying } = useSelector(
    (state: RootState) => state.player,
  );
  const dispatch = useDispatch();
  const convertSecInToMin = (duration: number) => {
    if (duration != null) {
      let minutes = Math.floor(duration / 60).toString();
      minutes = minutes.length == 1 ? "0" + minutes : minutes;
      let seconds =
        parseFloat((duration - parseInt(minutes) * 60).toFixed(1)) || 0;

      return minutes + `:${seconds > 10 ? "" : "0"}` + Math.ceil(seconds);
    }
  };
  return (
    <>
      <Row className='trackingRow'>
        <div className='trackRowWrapper'>
          <div className='trackRow'>
            <Col className='trackingMusicArtist' lg={2} md={4} sm={12} xs={12}>
              <div className='rowParticipant artistName'>
                {music.id === id && isPlaying ? (
                 
                  <Image
                    src={PauseIcon}
                    alt='pauseIcon'
                    style={{ width: "40px"}}
                    onClick={() => dispatch(playingStatus(false))}
                  />
              
                ) : (
                  
                  <Image
                    src={PlayIcon}
                    alt='playIcon'
                    style={{ width: "40px" }}
                    onClick={() =>
                      dispatch(
                        changeTrack({
                          id: music.id,
                          title: music.title,
                          track: music.opusFile,
                          peakData: music.peakDataFile,
                          artist: music.artist,
                          item: music
                        }),
                      )
                    }
                  />
                )}

                <div className='playButtonIcon'>
                  <span className='PlayTitle'>{music.title}</span>
                  <a className='fire'></a>
                  <ArtistName artist={music.artist} performedBy={music.performedBy} />
                </div>
              </div>
            </Col>
            <Col className='trackingWave' lg={6} md={3} sm={12} xs={12}>
              <Waveform
                trackId={music.id}
                duration={music.duration}
                // @ts-ignore
                time={music.id == id ? currentTime : 0}
                track={music.opusFile}
                peakData={music.peakDataFile}
              />
            </Col>
            <Col lg={1} md={2} sm={12} xs={12}>
              <div className='rowParticipant duration'>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {convertSecInToMin(music.duration)}
                </div>
              </div>
            </Col>

            <Col className='TrackingIcons' lg={3} md={3} sm={12} xs={12}>
              <TrackIcons track={music} />
            </Col>
          </div>
        </div>
      </Row>
    </>
  );
};

export default Track;
