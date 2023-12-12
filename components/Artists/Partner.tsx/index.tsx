import { Button, Card, Col, Divider, List, Row } from 'antd';
import React, { useEffect } from 'react';
import AlertBox from '../../General/AlertBox';
import PartnerStyles from '../../../styles/Parner.module.scss';

import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { useDispatch } from 'react-redux';

import { setShowCollaboratorModal, setShowPublisherModal } from '../../../store/artistSlice';
import AddCollaboratorModal from './AddCollaboratorModal';
import AddPublisherModal from './AddPublisherModal';
import CollaboratorsTable from './CollaboratorsTable';
import { getCollaborators, getPublishers } from '../../../store/services/artist';
import PublishersList from './PublishersList';


const Partner = () => {
  const { collaborator } = useSelector((state: RootState) => state.auth);

  const dispatch = useDispatch();

  useEffect(() => {
    // @ts-ignore
    dispatch(getCollaborators());

    // @ts-ignore
    dispatch(getPublishers());
  }, []);

  const openCollaboratorModal= () => {
    dispatch(setShowCollaboratorModal(true));
  }

  const openPublisherModal= () => {
    dispatch(setShowPublisherModal(true));
  }

  return (
    <div className={PartnerStyles.partner}>
      <div className='mt-4 mb-5'>
        <AlertBox>
          <h3>Partners in crime</h3>
          <p>Who&apos;s a collaborator? Anyone who&apos;s associated with this artist. Your fellow band members, a record label rep, or even your manager. Collaborators with an IPI number and PRO can be attached to track uploads as writers.</p>
          <p>All of your co-writers must be invited under the Collaborators section and they must accept the agreement before your music becomes live to our classification team.</p>
          <p>We&apos;ve added a section for Publishers. If you have a Publishing entity, you must list it here to receive publishing royalties.</p>
          Please note that you will not be able to edit a track&apos;s writers and publishers after submitting that track for classification. If needed, shoot us an email at <a style={{ color: '#0d6efd'}}>artists@audiosocket.com</a> and we&apos;ll unlock it.
        </AlertBox>
      </div>

      <div className='mb-5'>
        <div className={PartnerStyles.header}>
          <h1>Collaborators</h1>
          <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={openCollaboratorModal} type='primary'>
            Add Collaborators
          </Button>
        </div>
        <Divider />
        <div>
          <CollaboratorsTable />
        </div>
      </div>

      <div className={PartnerStyles.header}>
        <h1>Publishers</h1>
        <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={openPublisherModal} type='primary'>
          Add Publishers
        </Button>
      </div>
      <Divider />
      <div>
        <PublishersList />
      </div>
      <AddCollaboratorModal />
      <AddPublisherModal />
    </div>
  )
};

export default Partner;
