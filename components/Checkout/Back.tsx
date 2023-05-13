import { ArrowLeftOutlined } from "@ant-design/icons";
import React from "react";
import { useDispatch } from "react-redux";
import {
  setCommercialOption,
  setOptionSelected,
} from "../../store/checkoutSlice";

const Back = () => {
  const dispatch = useDispatch();
  const handleBackClick = () => {
    dispatch(setOptionSelected(false));
    dispatch(setCommercialOption("Commercial"));
  };

  return (
    <div
      style={{
        fontSize: 14,
        fontWeight: 500,
        margin: "50px 0px",
        cursor: "pointer",
      }}
      onClick={handleBackClick}
    >
      <ArrowLeftOutlined style={{ marginRight: 5, color: "black" }} />
      Back to Select Plan
    </div>
  );
};

export default Back;
