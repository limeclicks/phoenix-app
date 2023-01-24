import React, { useState } from 'react'
import { Button } from 'antd'
import { useDispatch, useSelector } from "react-redux"
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { AppDispatch, RootState } from "../../store"
import AuthRequired from '../Auth/AuthRequired'
import { setLoadingStatus } from '../../store/playListSlice';

const DownloadPlaylist = () => {
  const { current, loading } = useSelector((state: RootState) => { return state.playList })
  const dispatch = useDispatch<AppDispatch>();

  const downloadTracks = () => {
    dispatch(setLoadingStatus(true))
    let filename = current.title;
    const urls = current.trackItems.map( (track) => { return `${process.env.cloudFront}/${track.opusFile}` }  )
    const zip = new JSZip();
    const folder = zip.folder(current.title)

    urls.forEach((url) => {
      const blobPromise = fetch(url).then(function (response) {
        console.log({ response });
        if (response.status === 200 || response.status === 0) {
          return Promise.resolve(response.blob());
        } else {
          return Promise.reject(new Error(response.statusText));
        }
      });
      const splitPartsUrl = url.split('/')
      const name = splitPartsUrl[splitPartsUrl.length - 1]
      // @ts-ignore
      folder.file(name, blobPromise);
    });

    zip
      .generateAsync({ type: 'blob' })
      .then((blob) => {
        saveAs(blob, filename)
        dispatch(setLoadingStatus(false))
      })
      .catch((e) => {
        dispatch(setLoadingStatus(false))
      })
  };



  return (
    <AuthRequired action={downloadTracks} >
      <Button className='btn btnMainLarge' loading={loading} >
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='14.987'
          height='14.189'
          viewBox='0 0 14.987 14.189'>
          <g
            id='icon-download'
            transform='translate(0.5 13.689) rotate(-90)'>
            <path
              id='Shape_111'
              data-name='Shape 111'
              d='M7.455,2.737V.608A.592.592,0,0,0,6.881,0H.573A.592.592,0,0,0,0,.608V13.379a.592.592,0,0,0,.573.608H6.881a.592.592,0,0,0,.573-.608V11.251'
              fill='none'
              stroke='#1a1c1d'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1'
            />
            <path
              id='Shape_112'
              data-name='Shape 112'
              d='M0,0H10.9'
              transform='translate(2.294 6.994)'
              fill='none'
              stroke='#1a1c1d'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1'
            />
            <path
              id='Shape_113'
              data-name='Shape 113'
              d='M2.867,0,0,3.041,2.867,6.081'
              transform='translate(2.294 3.953)'
              fill='none'
              stroke='#1a1c1d'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1'
            />
          </g>
        </svg>
        Download
      </Button>
    </AuthRequired>

  )
}

export default DownloadPlaylist