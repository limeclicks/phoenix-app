import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setShowAddMusicModal, setUpdateId } from '../../../store/artistSlice';
import { deleteAlbum } from '../../../store/services/artist';
import dayjs from 'dayjs';
import { useRouter } from 'next/router';

interface DataType {
  profileId: string;
  name: string;
  permissions: string;
  pro: number;
  cpi: string;
  _id: string;
  status: string;
  createdAt: string;
}

const MusicTable: React.FC = () => {
  const router = useRouter();
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const { profiles } = useSelector((state: RootState) => state.profile);
  const dispatch = useDispatch();
  const [data, setData] = useState<any>();

  useEffect(() => {
    if (user?.musicAlbums) {
      setData(user?.musicAlbums)
    }
  }, [user?.musicAlbums])

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id))
    dispatch(setShowAddMusicModal(true));
  }

  const columns: ColumnsType<DataType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Artist',
      key: 'artist',
      render: (_, record) => {
        const prof = profiles.find(p => p._id === record.profileId);
        return prof?.artistName ?? '—';
      },
    },
    {
      title: 'Release Date',
      dataIndex: 'releaseDate',
      key: 'releaseDate',
      render: (_, record) => {
        return dayjs(record.createdAt).format('YYYY - MM - DD');
      }
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button onClick={() => router.push(`/artists/tracks/${record._id}`)} icon={<EyeOutlined />}></Button>
          <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={() => handleUpdate(record._id)} icon={<EditOutlined />}></Button>
          {/* <Popconfirm
            title="Delete this album"
            description="Are you sure to delete this album?"
            onConfirm={() => confirm(record._id)}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} icon={<DeleteOutlined />}></Button>
          </Popconfirm> */}
        </Space>
      ),
    },
  ];

  const confirm = (id: string) => {
    // @ts-ignore
    dispatch(deleteAlbum(id));
  }

  const cancel = () => {

  }

  return (
    <>
      <Table columns={columns} dataSource={data} scroll={{ x: true }} />
    </>
  )
};

export default MusicTable;