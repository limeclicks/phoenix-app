import React from "react";
import ToggleFilter from "../Search/ToggleFilter";

const Settings = () => {
  return (
    <div className="filter-items">
      <ToggleFilter label="Exclude Explicit" filter="explicit" key="explicit" />
      <ToggleFilter
        label="YouTube ContentID Cleared"
        filter="youtubeContentStatus"
        key="youtubeContentStatus"
      />
      {/* <ToggleFilter label='Vocals' filter='instrumental' key='instrumental' /> */}
    </div>
  );
};

export default Settings;
