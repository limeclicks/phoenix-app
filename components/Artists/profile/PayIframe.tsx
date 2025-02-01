import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../store";
import { fetchTipaltiIframeUrl } from "../../../store/services/artist";

const PayIframe = () => {
  const { tipaltiIframeUrl, loading } = useSelector((state: RootState) => state.artist);
  const dispatch = useDispatch<AppDispatch>()
  console.log("************************");
  console.log(tipaltiIframeUrl);
  console.log("************************");
  useEffect(() => {
    // Dispatch the thunk when the component mounts
    dispatch(fetchTipaltiIframeUrl());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return tipaltiIframeUrl ? (
    <iframe src={tipaltiIframeUrl} title="Tipalti Payment" style={{ width: "100%", height: "600px", border: "none" }} />
  ) : (
    <div>No payment link avaliable. Kindly contact support team.</div>
  );
};

export default PayIframe;
