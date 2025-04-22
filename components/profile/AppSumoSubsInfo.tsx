import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

const AppSumoSubsInfo = () => {
  const { user, loading } = useSelector((state: RootState) => state.auth);
  return (
    <div>
      <div className="boxWithShadow">
        <div className="boxHeading">Subscription Details</div>
      </div>
    </div>
  );
};

export default AppSumoSubsInfo;
