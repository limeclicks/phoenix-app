import React from "react";
import { ITrack } from "../../store/tracksSlice";
import Submit from "../Artists/music/Submit";
import Remove from "../Artists/music/Remove";
import { Alert, Popover, Tag } from "antd";
import { FaInfoCircle } from "react-icons/fa";
import EditTrackModal from "../Artists/music/EditTrackModal";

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
              <EditTrackModal track={track} />
              <Submit id={track.id} />
            </div>
          ) : (
            <>
              <Popover content="Track is submitted." title="Status">
                <FaInfoCircle size={20} />
              </Popover>
              {track.classified ? (
                <Tag
                  style={{ marginLeft: 8 }}
                  color={track.published ? "green" : "red"}
                >
                  {track.published ? "Published" : "Unpublished"}
                </Tag>
              ) : null}
            </>
          )}
        </>
      ) : (
        <Alert
          className="track-being-processed"
          style={{ textAlign: "center" }}
          message="Track is processing"
          type="info"
        />
      )}
    </>
  );
};

export default TrackArtistIcons;
