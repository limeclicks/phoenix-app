import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { useRouter } from "next/router";
import EditTrackModal from "./EditTrackModal";
import { setShowEditTrackModal } from "../../../store/artistSlice";
import { Button } from "antd";

const Edit = ({ track }) => {
  const router = useRouter();
  const albumId = router?.query?.id;
  const dispatch = useDispatch<AppDispatch>();

  const openTrackModal = () => {
    dispatch(setShowEditTrackModal(true));
  };

  return (
    <>
      <Button onClick={openTrackModal}>
        Edit
      </Button>
      <EditTrackModal albumId={albumId} track={track} />
    </>
  );
};

export default Edit;
