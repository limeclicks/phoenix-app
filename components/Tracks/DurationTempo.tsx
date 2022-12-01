import React from "react";
import RangSlider from "./RangSlider";

const DurationTempo = () => {
  return (
    <div className='durationHead'>
      <div className='durationContainer'>
        <h6 className='durationHeading'>Duration</h6>
        <div className='durationCon'>
          <RangSlider />
        </div>
      </div>
      <div className='durationContainer2'>
        <h6 className='durationHeading2'>Tempo</h6>
      </div>
    </div>
  );
};

export default DurationTempo;
