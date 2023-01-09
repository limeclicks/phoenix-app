import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Drawer } from 'antd';
import { AppDispatch, RootState } from '../../store'
import { setDrawerStatus } from '../../store/playListSlice';
import dynamic from "next/dynamic";
const NewOrEditForm = dynamic(() => import("./NewOrEditForm"), {
  ssr: false,
});

const EditPlaylistDraw = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { editDrawer, current } = useSelector((state: RootState) => { return state.playList })

  const onClose = () => {
    dispatch(setDrawerStatus(false))
  }

  return (
    <Drawer title={`Edit ${current.title}`}
      placement="right"
      onClose={onClose}
      // @ts-ignore 
      open={editDrawer}
      mask={false} >
        <NewOrEditForm edit={true} /> 
    </Drawer> 
  )
}

export default EditPlaylistDraw