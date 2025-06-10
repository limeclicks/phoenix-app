import React from "react";
import ArtistLayout from "../../../components/Artists/layout/ArtistLayout";
import { useRouter } from "next/router";

const SingleProfile = () => {
  const { query } = useRouter();
  const id = query.id;

  console.log("getting idsss", id);

  return (
    <ArtistLayout step={1} page="profile">
      <h2>hello pakistan</h2>
    </ArtistLayout>
  );
};

export default SingleProfile;
