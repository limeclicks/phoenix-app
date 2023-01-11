// @ts-nocheck
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Popconfirm, Button } from 'antd';
import { AppDispatch, RootState } from '../../store'
import { setLoadingStatus } from '../../store/playListSlice';
import { useRouter } from "next/router";
import { remove } from '../../store/services/playlist';
import { FaTrashAlt } from 'react-icons/fa';

const RemovePlaylist = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { loading, current, removed } = useSelector((state: RootState) => state.playList)
  const router = useRouter()

  const confirm = () => {
    dispatch(setLoadingStatus(true))
    dispatch(remove(current._id))
  }

  return (
    <Popconfirm
      placement="top"
      title={`Are you sure you want to permanently remove ${current.title} ?`}
      onConfirm={confirm}
      okText="Yes"
      okButtonProps={{
        danger: true,
        size: 'large',
      }}
      cancelText="No"
      cancelButtonProps={{
        size: 'large'
      }}
    >
      <Button className='btn btn-danger' size='large' style={{ borderRadius: '20px', padding: '20px' }} >
        <FaTrashAlt /> Remove
      </Button>
    </Popconfirm>
  )
}

export default RemovePlaylist