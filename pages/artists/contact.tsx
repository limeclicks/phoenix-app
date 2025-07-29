import React from "react";
import ArtistLayout from "../../components/Artists/layout/ArtistLayout";
import ContactInfo from "../../components/Artists/profile/ContactInfo";

const contact = () => {
  return (
    <ArtistLayout>
      <div
        style={{
          marginTop: "20px",
        }}
      >
        <ContactInfo />
      </div>
    </ArtistLayout>
  );
};

export default contact;
