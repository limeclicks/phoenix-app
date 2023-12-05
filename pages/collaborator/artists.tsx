import React, { useEffect, useState } from 'react';
import { Avatar, List, Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { getArtistsList } from '../../store/services/artist';
import { useSelector } from 'react-redux';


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

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { artistList } = useSelector((state: RootState) => {
    return state.auth;
  });

  useEffect(() => {
    dispatch(getArtistsList());
  }, [])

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
                title={<a href="">{`${item.firstName} ${item.lastName}`}</a>}
                description={item.email}
              />
              <div>          
                <Button icon={<EyeOutlined />}></Button>
              </div>
            </List.Item>
          )}
        />
    </div>
  );
};

export default App;