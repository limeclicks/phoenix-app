import React from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { Button } from "antd";
import { setLoadStatus } from "../../../store/tracksSlice";
import { fetchAlbumTrack, updateTrackAsync } from "../../../store/services/track";
import { useRouter } from "next/router";

const Submit = ({ id }) => {
  const router = useRouter();
  const albumId = router?.query?.id;
  const dispatch = useDispatch<AppDispatch>();
  const undraft = () => {
    const body = {
      id: id,
      payload: {
        draft:false
      }
    }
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
      <Button onClick={undraft} type="primary">
        Submit
      </Button>
    </>
  );
};

export default Submit;
