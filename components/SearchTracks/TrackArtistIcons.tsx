import React from "react";
import { ITrack } from "../../store/tracksSlice";
import Submit from "../Artists/music/Submit";
import { Button, Alert } from "antd";

interface ITrackProps {
  track: ITrack;
}

const TrackArtistIcons = ({ track }: ITrackProps) => {
  return (
    <>
      {track.draft ? (
        <div className="artist-track-actions">
          <Button>Edit</Button>
          <Button type="primary" danger>
            Remove
          </Button>
          <Submit id={track.id} />
        </div>
      ) : (
        <Alert style={{ textAlign: 'center' }} message="Under review for classification" type="warning" />
      )}
    </>
  );
};

export default TrackArtistIcons;
