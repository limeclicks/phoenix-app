import React from "react";
import Link from "next/link";
import { cloneDeep } from "lodash";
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
      <Link href={`/search?query=[{"key":"${artist}","value":"${performedBy}","type":"performedBy","meta":[]}]&sort={"featured":-1,"createdAt":-1}`} onClick={searchByArtist} >
        {artist}
      </Link>
    </p>
  );
};

export default ArtistName;
