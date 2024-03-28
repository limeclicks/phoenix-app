import React from "react";
import { ITrack } from "../../store/tracksSlice";
import Submit from "../Artists/music/Submit";
import Remove from "../Artists/music/Remove";
import { Button, Alert } from "antd";
import AddTrackModal from "../Artists/music/AddTrackModal";

interface ITrackProps {
  track: ITrack;
}

const TrackArtistIcons = ({ track }: ITrackProps) => {
  return (
    <>
      {track.processed ? (
        <>
          {track.draft ? (
            <div className="artist-track-actions">
              <Remove id={track.id} />
              <Button>Edit</Button>
              <Submit id={track.id} />
            </div>
          ) : (
            <Alert
              style={{ textAlign: "center" }}
              message="Under review for classification"
              type="warning"
            />
          )}
        </>
      ) : (
        <Alert
          style={{ textAlign: "center" }}
          message="Track is processing...."
          type="info"
        />
      )}
    </>
  );
};

export default TrackArtistIcons;
