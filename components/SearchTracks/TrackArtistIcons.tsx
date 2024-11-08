import React from "react";
import { ITrack } from "../../store/tracksSlice";
import Submit from "../Artists/music/Submit";
import Remove from "../Artists/music/Remove";
import { Alert } from "antd";
import EditTrackModal from "../Artists/music/EditTrackModal";

interface ITrackProps {
  track: ITrack;
}

const TrackArtistIcons = ({ track }: ITrackProps) => {
  const renderStatusMessage = () => {
    switch (track.status) {
      case "approve":
        return (
          <Alert
            style={{ textAlign: "center" }}
            message="Track is approved."
            type="success"
          />
        );
      case "reject":
        return (
          <Alert
            style={{ textAlign: "center" }}
            message="Track submitted."
            type="success"
          />
        );
      default:
        return (
          <Alert
            style={{ textAlign: "center" }}
            message="Under review for classification..."
            type="warning"
          />
        );
    }
  };

  return (
    <>
      {track.processed ? (
        <>
          {track.draft ? (
            <div className="artist-track-actions">
              <Remove id={track.id} />
              <EditTrackModal track={track} />
              <Submit id={track.id} />
            </div>
          ) : (
            <>
              {renderStatusMessage()}
            </>
          )}
        </>
      ) : (
        <Alert
          className='track-being-processed'
          style={{ textAlign: "center" }}
          message="Track is processing"
          type="info"
        />
      )}
    </>
  );
};

export default TrackArtistIcons;
