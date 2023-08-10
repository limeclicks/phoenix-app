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

const ChildTracks = () => {
  const { childTrack } = useSelector((state: RootState) => state.tracks);
  const { Panel } = Collapse;

  return (
    <>
      {childTrack.length > 0 && (
        <Collapse className="alt-collapse" accordion>
          <Panel header={`${childTrack.length} alt. versions`} key="1">
            <div className="altVersions">
              {childTrack.map((track) => (
                <Track music={track} key={`altversion${track.id}`} />
              ))}
            </div>
          </Panel>
        </Collapse>
      )}
    </>
  );
};

export default ChildTracks;
