import React, { useEffect, useState } from 'react';
import { Avatar, List, Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { becomeArtist, getArtistsList } from '../../store/services/artist';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { setLoadingStatus } from '../../store/authSlice';
import { fetchProfile } from '../../store/services/auth';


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

  const onSelectArtist = (id) => {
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
            <List.Item key={item._id}>
              <List.Item.Meta
                avatar={<Avatar />}
                title={<Link onClick={() => onSelectArtist(item._id)} href="javscript();">{`${item.firstName} ${item.lastName}`}</Link>}
                description={item.email}
              />
              {/* <div>          
                <Button icon={<EyeOutlined />}></Button>
              </div> */}
            </List.Item>
          )}
        />
    </div>
  );
};

export default ArtistList;