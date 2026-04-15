// import React from "react";
// import { Row, Col } from "antd";
// import { RootState } from "../../store";
// import Waveform from "../AudioPlayer/Waveform";
// import { useSelector } from "react-redux";
// import TrackIcons from "./TrackIcons";
// import { ITrack } from "../../store/tracksSlice";
// import TrackPlay from "./TrackPlay";
// import TrackArtistIcons from "./TrackArtistIcons";

// interface ITrackProps {
//   music: ITrack;
//   showMoveBtn?: Boolean;
// }

// const Track = ({ music, showMoveBtn = false }: ITrackProps) => {
//   const { id, currentTime, isArtist } = useSelector(
//     (state: RootState) => state.player
//   );

//   const convertSecInToMin = (duration: number) => {
//     if (duration != null) {
//       let minutes = Math.floor(duration / 60);
//       let seconds = Math.round(duration % 60);

//       if (seconds === 60) {
//         minutes += 1;
//         seconds = 0;
//       }

//       const minuteStr = minutes.toString().padStart(2, "0");
//       const secondStr = seconds.toFixed(0).padStart(2, "0");

//       return `${minuteStr}:${secondStr}`;
//     }
//   };

//   return (
//     <>
//       <Row
//         className="trackingRow"
//         gutter={[16, 16]}
//         // style={{ background: "red" }}
//       >
//         <div className="trackRowWrapper">
//           <div className="trackRow">
//             <Col className="trackingMusicArtist" lg={4} md={6} sm={24} xs={24}>
//               <TrackPlay music={music} showMoveBtn={showMoveBtn} />
//             </Col>
//             <Col className="trackingWave" lg={12} md={6} sm={24} xs={24}>
//               {!music.processed ? (
//                 <span>Processing....</span>
//               ) : (
//                 <Waveform
//                   trackId={music.id}
//                   duration={music.duration}
//                   // @ts-ignore
//                   time={music.id == id ? currentTime : 0}
//                   track={music.opusFile}
//                   peakData={music.peakDataFile}
//                 />
//               )}
//             </Col>
//             <Col lg={2} md={4} sm={24} xs={24}>
//               {!music.processed ? null : (
//                 <div className="rowParticipant duration">
//                   <div style={{ display: "flex", alignItems: "center" }}>
//                     {convertSecInToMin(music.duration)}
//                   </div>
//                 </div>
//               )}
//             </Col>

//             <Col className="TrackingIcons" lg={6} md={8} sm={24} xs={24}>
//               {isArtist ? (
//                 <TrackArtistIcons track={music} />
//               ) : (
//                 <TrackIcons track={music} />
//               )}
//             </Col>
//           </div>
//         </div>
//       </Row>
//     </>
//   );
// };

// export default Track;

import React, { useState, useMemo, useCallback } from "react";
import { Row, Col, Tooltip } from "antd";
import { RootState } from "../../store";
import Waveform from "../AudioPlayer/Waveform";
import { useSelector } from "react-redux";
import TrackIcons from "./TrackIcons";
import { ITrack } from "../../store/tracksSlice";
import TrackPlay from "./TrackPlay";
import TrackArtistIcons from "./TrackArtistIcons";
import dynamic from "next/dynamic";
import { filter } from "lodash";
import { MdQueueMusic } from "react-icons/md";

const AltVersionTrack = dynamic(() => import("./AltVersionTrack"), {
  ssr: false,
});

interface ITrackProps {
  music: ITrack;
  showMoveBtn?: Boolean;
  isFromPlaylist?: boolean;
}

const Track = ({ music, showMoveBtn = false, isFromPlaylist = false }: ITrackProps) => {
  const { id, currentTime, isArtist } = useSelector(
    (state: RootState) => state.player
  );
  const tracksChildTracks = useSelector((state: RootState) => state.tracks.childTracks);
  const playlistChildTracks = useSelector((state: RootState) => state.playList.current?.childTracks);
  const [showAltVersions, setShowAltVersions] = useState(false);

  const altCount = useMemo(() => {
    const childTracks = isFromPlaylist ? playlistChildTracks : tracksChildTracks;
    if (!childTracks) return 0;
    return filter(childTracks, (ct) => ct.parentID === music.id).length;
  }, [isFromPlaylist, playlistChildTracks, tracksChildTracks, music.id]);

  const handleToggleAlt = useCallback(() => {
    setShowAltVersions((prev) => !prev);
  }, []);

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
    <div className="trackRowWrapper">
      <Row className="trackingRow trackRow" align="middle">
        <Col className="trackingMusicArtist" lg={4} md={6} sm={24} xs={24}>
          <TrackPlay music={music} showMoveBtn={showMoveBtn} />
        </Col>
        <Col className="trackingWave" lg={12} md={6} sm={24} xs={24}>
          <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
            <div style={{ width: "36px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginRight: "6px" }}>
              {altCount > 0 && (
                <Tooltip title={`${altCount} alt. version${altCount > 1 ? "s" : ""}`}>
                  <a
                    onClick={(e) => { e.preventDefault(); handleToggleAlt(); }}
                    className={`alt-versions-btn${showAltVersions ? " alt-versions-active" : ""}`}
                  >
                    <MdQueueMusic size={24} color={showAltVersions ? "#C1D72E" : "#6e7377"} />
                  </a>
                </Tooltip>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              {!music.processed ? (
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
            </div>
          </div>
        </Col>
        <Col className="trackingDuration" lg={2} md={4} sm={24} xs={24}>
          {!music.processed ? null : (
            <div className="rowParticipant duration">
              <div style={{ display: "flex", alignItems: "center" }}>
                {convertSecInToMin(music.duration)}
              </div>
            </div>
          )}
        </Col>
        <Col className="TrackingIcons" lg={6} md={8} sm={24} xs={24}>
          {isArtist ? (
            <TrackArtistIcons track={music} />
          ) : (
            <TrackIcons track={music} />
          )}
        </Col>
      </Row>
      {showAltVersions && altCount > 0 && (
        <AltVersionTrack track={music} isFromPlaylist={isFromPlaylist} expanded onClose={handleToggleAlt} />
      )}
    </div>
  );
};

export default Track;
