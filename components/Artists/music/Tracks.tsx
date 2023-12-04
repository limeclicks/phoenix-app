import { Button, Divider } from 'antd';
import React, { useEffect } from 'react';
import PartnerStyles from '../../../styles/Parner.module.scss';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/router';
import { setShowAddTrackModal } from '../../../store/artistSlice';
import { getAllAlbum, getCollaborators, getPublishers } from '../../../store/services/artist';
import AlertBox from '../../General/AlertBox';
import TracksTable from './TracksTable';
import AddTrackModal from './AddTrackModal';



const Tracks = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {

    // @ts-ignore
    dispatch(getCollaborators());
    // @ts-ignore
    dispatch(getPublishers());
    // @ts-ignore
    dispatch(getAllAlbum());
  }, []);

  const openTrackModal = () => {
    dispatch(setShowAddTrackModal(true));
  }

  return (
    <div className={PartnerStyles.partner}>
      <div className='mt-4 mb-5'>
        <AlertBox>
          <p>Please make sure you edit your track metadata carefully, make sure it looks the way you&apos;d like it to be seen in the player. Once you upload music and assign writers to the tracks, please remember to check the blue <strong>&ldquo;Submit To Classification&rdquo;</strong> button on each track and the music will become available to our team for review. If you forget this part, your music will not be available to us..</p>
          <br />
          <p>Original material only please! We do not accept cover songs or songs containing samples. Unless it&apos;s public domain, you and your collaborators must own all the copyrights to the music you&apos;re submitting.</p>
        </AlertBox>
      </div>
      <div className='mb-5'>
        <div className={PartnerStyles.header}>
          <h1>Tracks</h1>
          <Button onClick={() => router.push(`/artists/tracks/bulk-upload`)}  type='primary'>
            Bulk Upload
          </Button>
          <Button onClick={openTrackModal} type='primary'>
            Add Track
          </Button>
        </div>
        <Divider />
        <div>
          <TracksTable />
        </div>
      </div>

      <AddTrackModal />
    </div>
  )
};

export default Tracks;
