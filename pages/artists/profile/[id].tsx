import React from "react";
import ArtistLayout from "../../../components/Artists/layout/ArtistLayout";
import { useRouter } from "next/router";
import Profile from "../profile";

const SingleProfile = () => {
  const { query } = useRouter();
  const id = query.id;

  console.log("getting idsss", id);

  return (
    <>
      <Profile />
    </>
  );
};

export default SingleProfile;
