import { Button, message, Upload } from 'antd';
import { RcFile, UploadProps } from 'antd/es/upload';
import { cloneDeep, findIndex } from 'lodash';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { setLoadingStatus, updateQuery } from '../../store/searchSlice';
import { fetchTracks } from '../../store/services/track';
import { uploadUserSearch } from '../../store/services/uploader';

const UploadTrack = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.tracks);
  const { user } = useSelector((state: RootState) => state.auth);
  let search = cloneDeep(useSelector((state: RootState) => state.search));

  const beforeUpload = (file: RcFile) => {
    const isAudio = ['audio/mpeg', 'audio/x-wav'].includes(file.type);
    const isLt5M = file.size / 1024 / 1024 < 5;
    return isAudio && isLt5M;
  };

  const uploadSearchTrack = async (file, onError, onSuccess, onProgress) => {
    dispatch(setLoadingStatus(true))
    if (beforeUpload(file)) {
      const upload = await uploadUserSearch(`file_search_upload/${user?._id}/${file.name}`, file)
      const exists = findIndex(search.query, (q) => { return q.type === 'similar' })
      if(exists >= 0){
        search.query.splice(exists, 1)  
      }
      search.query.push({
        key: `File: ${file.name}`,
        value: `file:${upload}`,
        type: 'similar'
      })
      dispatch(updateQuery(search))
      dispatch(fetchTracks(search))
      onSuccess('200')
    } else {
      dispatch(setLoadingStatus(false))
      message.error('You can only upload mp3 and wav and size should be less or equal to 5MB.');
      onError(200)
    }
  }


  return (
    <Upload className='upload-track-search' customRequest={({ file, onError, onSuccess, onProgress }) => uploadSearchTrack(file, onError, onSuccess, onProgress)} >
      <Button
        type='primary'
        className='upload-track-btn'
        loading={loading}
      >Upload Track</Button>
    </Upload>
  )

}

export default UploadTrack