import React from "react";
import EditProfile from "./EditProfile";
import ArtistLayout from "../../components/Artists/layout/ArtistLayout";

const profiles = () => {
  return (
    <ArtistLayout step={1} page="profile">
      <EditProfile />
    </ArtistLayout>
  );
};

export default profiles;
