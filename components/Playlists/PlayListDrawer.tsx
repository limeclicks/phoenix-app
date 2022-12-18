import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button, Drawer } from 'antd'
import { AppDispatch, RootState } from '../../store'
import { setDrawerStatus } from '../../store/playListSlice'
import Track from '../Tracks/Track'

const PlayListDrawer = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { drawer, items } = useSelector((state: RootState) => { return state.playList })

  const onClose = () => {
    dispatch(setDrawerStatus(false))
  }

  return (
    <Drawer title="Add to Playlist" placement="right" onClose={onClose} open={drawer} mask={false} >
      {items.map((track) => (
        <Track music={track} key={`playlist-${track.id}`} />
      ))}
    </Drawer>
  )
}

export default PlayListDrawer