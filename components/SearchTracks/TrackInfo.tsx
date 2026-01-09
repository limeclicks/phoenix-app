// import { capitalize, isEmpty } from "lodash";
// import React from "react";
// import { Row, Col, Popover } from "antd";
// import { IoIosInformationCircleOutline } from "react-icons/io";
// import { ITrack } from "../../store/tracksSlice";

// interface ITrackProps {
//   track: ITrack;
// }

// const TrackInfo = ({ track }: ITrackProps) => {
//   const popoverContent = (
//     <div>
//       <Row gutter={[8, 8]}>
//         <Col span={8}>
//           <span className="trackPoper">Track ID </span>
//         </Col>
//         <Col span={16}>
//           <p className="trackPara">{track.id}</p>
//         </Col>
//       </Row>
//       <Row gutter={[8, 8]}>
//         <Col span={8}>
//           <span className="trackPoper">Artist</span>
//         </Col>
//         <Col span={16}>
//           <p className="trackPara">{track.artist}</p>
//         </Col>
//       </Row>
//       {track.genres.length > 0 && (
//         <Row gutter={[8, 8]}>
//           <Col span={8}>
//             <span className="trackPoper">Genres</span>
//           </Col>
//           <Col span={16}>
//             <p className="trackPara">
//               {track.genres
//                 .map((genre: string) => {
//                   return capitalize(genre);
//                 })
//                 .join(", ")}
//             </p>
//           </Col>
//         </Row>
//       )}
//       {track.themes.length > 0 && (
//         <Row gutter={[8, 8]}>
//           <Col span={8}>
//             <span className="trackPoper">Themes</span>
//           </Col>
//           <Col span={16}>
//             <p className="trackPara">
//               {track.themes
//                 .map((theme: string) => {
//                   return capitalize(theme);
//                 })
//                 .join(", ")}
//             </p>
//           </Col>
//         </Row>
//       )}
//       {track.moods.length > 0 && (
//         <Row gutter={[8, 8]}>
//           <Col span={8}>
//             <span className="trackPoper">Moods</span>
//           </Col>
//           <Col span={16}>
//             <p className="trackPara">
//               {track.moods
//                 .map((mood: string) => {
//                   return capitalize(mood);
//                 })
//                 .join(", ")}
//             </p>
//           </Col>
//         </Row>
//       )}
//       {!isEmpty(track.musicalKey) && (
//         <Row gutter={[8, 8]}>
//           <Col span={8}>
//             <span className="trackPoper">Key</span>
//           </Col>
//           <Col span={16}>
//             <p className="trackPara">{track.musicalKey}</p>
//           </Col>
//         </Row>
//       )}

//       {track.instruments.length > 0 && (
//         <Row gutter={[8, 8]}>
//           <Col span={8}>
//             <span className="trackPoper">Instruments</span>
//           </Col>
//           <Col span={16}>
//             <p className="trackPara">
//               {track.instruments
//                 .map((instrument: string) => {
//                   return capitalize(instrument);
//                 })
//                 .join(", ")}
//             </p>
//           </Col>
//         </Row>
//       )}
//     </div>
//   );

//   return (
//     <Popover
//       content={popoverContent}
//       title="Track Information"
//       trigger="click"
//       placement="top"
//       className="poper"
//     >
//       <a>
//         <IoIosInformationCircleOutline
//           size={28}
//           style={{
//             stroke: "rgb(73 74 75)",
//             fill: "rgb(156 157 159)",
//             strokeWidth: "0px",
//             position: "relative",
//             top: "3px",
//           }}
//         />
//       </a>
//     </Popover>
//   );
// };

// export default TrackInfo;
import { capitalize, isEmpty } from "lodash";
import React from "react";
import { Popover } from "antd";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { ITrack } from "../../store/tracksSlice";

interface ITrackProps {
  track: ITrack;
}

const TrackInfo = ({ track }: ITrackProps) => {
  const popoverContent = (
    <div className="track-info-content">
      <div className="track-info-row">
        <span className="track-info-label">Track ID </span>
        <span className="track-info-value">{track.id}</span>
      </div>
      <div className="track-info-row">
        <span className="track-info-label">Artist</span>
        <span className="track-info-value">{track.artist}</span>
      </div>
      {track.genres.length > 0 && (
        <div className="track-info-row">
          <span className="track-info-label">Genres</span>
          <span className="track-info-value">
            {track.genres.map((genre: string) => capitalize(genre)).join(", ")}
          </span>
        </div>
      )}
      {track.themes.length > 0 && (
        <div className="track-info-row">
          <span className="track-info-label">Themes</span>
          <span className="track-info-value">
            {track.themes.map((theme: string) => capitalize(theme)).join(", ")}
          </span>
        </div>
      )}
      {track.moods.length > 0 && (
        <div className="track-info-row">
          <span className="track-info-label">Moods</span>
          <span className="track-info-value">
            {track.moods.map((mood: string) => capitalize(mood)).join(", ")}
          </span>
        </div>
      )}
      {!isEmpty(track.musicalKey) && (
        <div className="track-info-row">
          <span className="track-info-label">Key</span>
          <span className="track-info-value">{track.musicalKey}</span>
        </div>
      )}
      {track.instruments.length > 0 && (
        <div className="track-info-row">
          <span className="track-info-label">Instruments</span>
          <span className="track-info-value">
            {track.instruments
              .map((instrument: string) => capitalize(instrument))
              .join(", ")}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <Popover
      content={popoverContent}
      trigger="click"
      placement="top"
      // overlayClassName="poper"
      classNames={{ root: "poper" }} //using classNames because overlayclassname is deprecated
      arrow={{ pointAtCenter: true }}
    >
      <a>
        <IoIosInformationCircleOutline
          size={28}
          style={{
            stroke: "rgb(73 74 75)",
            fill: "rgb(156 157 159)",
            strokeWidth: "0px",
            position: "relative",
            top: "3px",
            cursor: "pointer",
          }}
        />
      </a>
    </Popover>
  );
};

export default TrackInfo;
