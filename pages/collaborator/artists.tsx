import React, { useEffect, useState } from 'react';
import { Avatar, List, Button, Modal,  Col, Row  } from 'antd';
import { useDispatch } from 'react-redux';
import { becomeArtist, getArtistsList, updateArtistInvite } from '../../store/services/artist';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { setLoadingStatus } from '../../store/authSlice';
import { fetchProfile } from '../../store/services/auth';
import ConditionallyRender from '../../components/General/ConditionallyRender';


interface DataType {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  email: string;
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}

const ArtistList: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [currentSelection, setCurrentSelection] = useState(null);
  const dispatch = useDispatch();
  const { artistList, user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();


  useEffect(() => {
    dispatch(setLoadingStatus(true));
    // @ts-ignore
    dispatch(fetchProfile());
    // @ts-ignore
    dispatch(getArtistsList());
  }, [])

  const onSelectArtist = (event, id) => {
    event.preventDefault();
    const input = {
      onSuccess: handleSuccess,
      artistId: id,
    }
    // @ts-ignore
    dispatch(becomeArtist(input));
  }

  const handleSuccess = () => {
    router.push('/artists', undefined, { shallow: true });
  }

  const handleInviteStatus = (status) => {
    // @ts-ignore
    dispatch(updateArtistInvite(status));
  }

  const handleModal = (item) => {
    setCurrentSelection(item);
    setOpen(true);
  }

  return (
    <div
      id="scrollableDiv"
      style={{
        padding: "30px 100px 30px 100px",
        margin: "auto"
      }}
    >
      <h1>Select Artists</h1>
        <List
          style={{
            height: 400,
            overflow: 'auto',
            margin: "auto",
            padding: '0 16px',
            border: '1px solid rgba(140, 140, 140, 0.35)',
          }}
          dataSource={artistList}
          renderItem={(item) => (
            <List.Item key={item._id} style={{display: "flex"}}>
              <List.Item.Meta
                avatar={<Avatar />}
                title={item?.invite?.status == "accepted" ? 
                <Link  href="#" type='text' onClick={(event) => {
                  // item?.invite?.shouldAgree && item?.invite?.agreementStatus == "pending" ? handleModal(item) :
                    onSelectArtist(event, item._id)}}>
                  {`${item.firstName} ${item.lastName}`}
                  </Link> :
                `${item.firstName} ${item.lastName}`
              }
                description={item.email}
              /> {       
                item?.invite?.status == "pending" ?
                <div className='invite-artist'>          
                  <Button type='primary' className='ant-btn-error me-4' onClick={() => handleInviteStatus({_id: item?.invite?._id, status: "rejected"})}>Reject</Button>
                  <Button type='primary' onClick={() => handleInviteStatus({_id: item?.invite?._id, status: "accepted"})}>Accept</Button>
                </div> : 
                <Button type='primary' className={item?.invite?.status == "rejected" ? 'ant-btn-error' : ""} disabled>{item?.invite?.status}</Button>
              }
            </List.Item>
          )}
        />
        <Modal
          title="Collaborator Agreement"
          centered
          open={open}
          onCancel={() => setOpen(false)}
          footer={null}
          width={1000}
          style={{
            maxHeight: 800,
            overflowY: "scroll"
          }}
        >
         <ConditionallyRender condition={currentSelection && !!currentSelection?.agreement}>
          <div id="agreement-content" dangerouslySetInnerHTML={{__html: currentSelection?.agreement as string }} className='mt-5 px-5'></div>
        </ConditionallyRender>
        <div className="mt-5 mb-5">
          <Row justify={'center'}>
            <Col>
              <Button onClick={() => handleInviteStatus({_id: currentSelection?.invite?._id, agreementStatus: "declined"})} type="primary" style={{ backgroundColor: 'transparent', borderWidth: 1, borderColor: 'black', color: 'black'}}>
                Decline
              </Button>
            </Col>
            <Col>
              <Button style={{ marginLeft: 20 }} type="primary" onClick={() => handleInviteStatus({_id: currentSelection?.invite?._id, agreementStatus: "accepted"})}>
                Accept
              </Button>
            </Col>
          </Row>
        </div>
        </Modal>
    </div>
  );
};

export default ArtistList;