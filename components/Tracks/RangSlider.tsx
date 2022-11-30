import React, { useState } from "react";

import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";

const RangSlider = () => {
  const [value, setValue] = useState([0, 0]);
  const [start1, setStart1] = useState("");
  const [end, setEnd] = useState("");

  const handleChange = (event, newValue) => {
    debugger;
    setValue(newValue);
  };

  return (
    <>
      <Slider
        className='rangeSlider'
        value={value}
        onChange={handleChange}
        // onChangeCommitted={addDurationFilter}
        valueLabelDisplay='on'
        disableSwap
        // valueLabelFormat={addHandle(value)}
      />
    </>
  );
};

export default RangSlider;
