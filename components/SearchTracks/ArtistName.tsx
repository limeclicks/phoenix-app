import { cloneDeep } from "lodash";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { updateQuery } from "../../store/searchSlice";
import { fetchTracks } from "../../store/services/track";

interface IArtistProps {
  artist: string;
  performedBy: string;
}

const ArtistName = ({ artist, performedBy }: IArtistProps) => {
  const dispatch = useDispatch<AppDispatch>();
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const searchByArtist = () => {
    search.query = [];
    search.query.push({
      key: artist,
      value: performedBy,
      type: "performedBy",
      meta: [],
    });
    dispatch(updateQuery(search));
    dispatch(fetchTracks(search));
  };

  return (
    <p>
      <a onClick={searchByArtist} className="playArtist">
        {artist}
      </a>
    </p>
  );
};

export default ArtistName;
