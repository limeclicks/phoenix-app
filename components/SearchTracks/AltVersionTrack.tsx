import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Collapse } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { filter } from "lodash";
import { ITrack } from "../../store/tracksSlice";

const Track = dynamic(() => import("./Track"), {
  ssr: false,
});

interface ITrackProps {
  track: ITrack;
}

const AltVersionTrack = ({ track }: ITrackProps) => {
  const { childTracks } = useSelector((state: RootState) => state.tracks);
  const [tracks, setTracks] = useState<ITrack[]>([]);
  const { Panel } = Collapse;

  useEffect(() => {
    const tracks = filter(childTracks, (childTrack) => {
      return childTrack.parentID === track.id;
    });
    setTracks(tracks);
  }, []);

  return (
    <>
      {tracks.length > 0 && (
        <Collapse className="alt-collapse" accordion>
          <Panel header={`${tracks.length} alt. versions`} key="1">
            <div className="altVersions">
              {tracks.map((track) => (
                <Track music={track} key={`altversion${track.id}`} />
              ))}
            </div>
          </Panel>
        </Collapse>
      )}
    </>
  );
};

export default AltVersionTrack;
