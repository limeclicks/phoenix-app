import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { InfinitySpin } from "react-loader-spinner";
import { useDispatch } from 'react-redux';
import { setStatus } from '../../store/authSlice';
import { useRouter } from 'next/router';

const ArtistPortal = () => {
  const { user, loading, faliure } = useSelector((state: RootState) => { return state.auth });
  const router = useRouter();
  const dispatch = useDispatch();
  const redirects = {
    0: '/artists/agreement',
    1: '/artists/profile',
    2: '/artists/payment',
    3: '/artists/partner',
    4: '/artists/music'
  }

  useEffect(() => {
    if(user && !loading) {
      const step = user?.artistStep ? user?.artistStep : 0;
      router.push(redirects[step]);
    } else {
      if(faliure) {
        dispatch(setStatus('in'))
      }
    }
  }, [loading, faliure]);

  return (
    <InfinitySpin
      // @ts-ignore
      height="100"
      width="100"
      color="#C1D72E"
      ariaLabel="audio-loading"
      wrapperStyle={{}}
      wrapperClass="wrapper-class"
      visible={true}
    />
  )
  
};

export default ArtistPortal;