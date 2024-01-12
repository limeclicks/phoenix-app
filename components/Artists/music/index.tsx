import { Button, Divider } from 'antd';
import React, { useEffect } from 'react';
import AlertBox from '../../General/AlertBox';
import PartnerStyles from '../../../styles/Parner.module.scss';

import { useDispatch } from 'react-redux';

import { setShowAddMusicModal } from '../../../store/artistSlice';
import MusicTable from './MusicTable';
import AddMusicAlbumModal from './AddMusicAlbumModal';
import { getAllAlbum } from '../../../store/services/artist';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';


const Music = () => {
  const dispatch = useDispatch();
  const { collaborator } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // @ts-ignore
    dispatch(getAllAlbum());
  }, []);

  const openMusicAlbumModal = () => {
    dispatch(setShowAddMusicModal(true));
  }

    return (
      <div className={PartnerStyles.partner}>
        <div className='mt-4 mb-5'>
          <AlertBox>
            <h3>Create new albums and upload tracks to your portal</h3>
            <p>You and your collaborators must own 100% of the master and publishing rights to the music you&apos;re submitting. <span>No covers or samples please.</span></p>
            <p>When uploading tracks, please review your track names. Tracks should be edited to include what you would like them displayed as Ex: <span>&ldquo;Track Name master WAV&rdquo;</span> should be edited to <strong><i>&ldquo;Track Name&rdquo;</i></strong>.</p>
            <p>Our clients love Instrumental and alternative versions, stems, SFX & SF. If you have any of these, please upload them as well. Stems can be uploaded within the same album as the main versions live. If you&apos;re also uploading stems, please make sure to describe it under the track name. Ex: <strong><i>&ldquo;Track Name (STEM-Strings Only)&rdquo;</i></strong></p>
            <p>If tracks are explicit, please mark as such in the title. Please include a clean version.</p>
          </AlertBox>
        </div>

        <div className='mb-5'>
          <div className={PartnerStyles.header}>
            <h1>Albums</h1>
            <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={openMusicAlbumModal} type='primary'>
              Create an album
            </Button>
          </div>
          <Divider />
          <div>
            <MusicTable />
          </div>
        </div>

        <AddMusicAlbumModal />
      </div>
    )
  }

export default Music;
