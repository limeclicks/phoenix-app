import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { Button, Popconfirm } from "antd";
import { setLoadStatus } from "../../../store/tracksSlice";
import {
  fetchAlbumTrack,
  removeTrackAsync
} from "../../../store/services/track";
import { useRouter } from "next/router";

const Remove = ({ id }) => {
  const router = useRouter();
  const albumId = router?.query?.id;
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const remove = () => {
    setLoading(true);
    dispatch(
      // @ts-ignore
      removeTrackAsync(id)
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
        title="Confirm Removal?"
        description="Once removed, track will not be accessible from the platform."
        okText="Yes"
        cancelText="No"
        onConfirm={remove}
        okButtonProps={{ size: 'middle', danger: true }}
        cancelButtonProps={{ size: 'middle', style: { fontSize: '14px', borderRadius: '20px' }}}
      >
          <Button type="primary" danger loading={loading} >
            Remove
          </Button>
      </Popconfirm>
    </>
  );
};

export default Remove;
