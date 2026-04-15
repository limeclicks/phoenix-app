import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { filter } from "lodash";
import { ITrack } from "../../store/tracksSlice";

const Track = dynamic(() => import("./Track"), {
  ssr: false,
});

interface ITrackProps {
  track: ITrack;
  isFromPlaylist?: boolean;
  expanded?: boolean;
  onClose?: () => void;
}

const AltVersionTrack = ({ track, isFromPlaylist, expanded = false, onClose }: ITrackProps) => {
  const tracksChildTracks = useSelector((state: RootState) => state.tracks.childTracks);
  const playlistChildTracks = useSelector((state: RootState) => state.playList.current?.childTracks);
  const [tracks, setTracks] = useState<ITrack[]>([]);

  useEffect(() => {
    const childTracks = isFromPlaylist ? playlistChildTracks : tracksChildTracks;

    if (!childTracks) {
      setTracks([]);
      return;
    }

    const filteredTracks = filter(childTracks, (childTrack) => {
      return childTrack.parentID === track.id;
    });
    setTracks(filteredTracks);
  }, [isFromPlaylist, playlistChildTracks, tracksChildTracks, track.id]);

  if (tracks.length === 0) return null;

  return (
    <div className="alt-collapse">
      <div className="alt-panel-header" onClick={onClose}>
        <span>{tracks.length} alt. version{tracks.length > 1 ? "s" : ""}</span>
        <span className="alt-panel-hide">click to hide</span>
      </div>
      <div className="altVersions">
        {tracks.map((t) => (
          <Track music={t} key={`altversion${t.id}`} isFromPlaylist={isFromPlaylist} />
        ))}
      </div>
    </div>
  );
};

export default AltVersionTrack;
