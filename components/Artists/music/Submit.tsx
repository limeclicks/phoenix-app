import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { Button, Popconfirm } from "antd";
import { setLoadStatus } from "../../../store/tracksSlice";
import {
  fetchAlbumTrack,
  updateTrackAsync
} from "../../../store/services/track";
import { useRouter } from "next/router";

const Submit = ({ id }) => {
  const router = useRouter();
  const albumId = router?.query?.id;
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const undraft = () => {
    dispatch(
      // @ts-ignore
      updateTrackAsync({
        id: id,
        payload: {
          draft: false
        }
      })
    )
      .then((response) => {
        dispatch(setLoadStatus(true));
        // @ts-ignore
        dispatch(fetchAlbumTrack(albumId));
      })
      .catch((error) => {});
  };
  return (
    <>
      <Popconfirm
        placement="topRight"
        title="Confirm Submission?"
        description="Once submitted, you will not be able to edit this track."
        okText="Yes"
        cancelText="No"
        onConfirm={undraft}
        okButtonProps={{ size: 'middle' }}
        cancelButtonProps={{ size: 'middle', style: { fontSize: '14px', borderRadius: '20px' }}}
      >
        <Button type="primary" loading={loading} >
          Submit
        </Button>
      </Popconfirm>
    </>
  );
};

export default Submit;
