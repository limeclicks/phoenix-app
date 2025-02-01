import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const PayIframe = () => {
  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();

  return (
    <>Iframe Work...</>
  );
};

export default PayIframe;
