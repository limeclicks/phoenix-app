import React from "react";
import { ITrack } from "../../store/tracksSlice";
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
          <Button type="primary">Submit For Classification</Button>
        </div>
      ) : (
        <Alert style={{ textAlign: 'center' }} message="Under review for classification" type="warning" />
      )}
    </>
  );
};

export default TrackArtistIcons;
