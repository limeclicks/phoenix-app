import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import Security from "../../components/profile/Security";
import ArtistLayout from "../../components/Artists/layout/ArtistLayout";

const SecurityPage = () => {
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  return (
    <>
      <ArtistLayout>
        <div style={{ marginTop: 20 }}>
          <Security
            disabled={collaborator ? !collaborator?.invite?.canModify : false}
          />
        </div>
      </ArtistLayout>
    </>
  );
};

export default SecurityPage;
