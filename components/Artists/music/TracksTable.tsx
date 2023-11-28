import React, { useState } from 'react';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setShowAddMusicModal, setUpdateId } from '../../../store/artistSlice';
import { deleteAlbum } from '../../../store/services/artist';
import dayjs from 'dayjs';

interface DataType {
  name: string;
  permissions: string;
  pro: number;
  cpi: string;
  _id: string;
  status: string;
}

const TracksTable: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [data, setData] = useState<any>();

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id))
    dispatch(setShowAddMusicModal(true));
  }

  const columns: ColumnsType<DataType> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Track',
      dataIndex: 'track',
      key: 'track',
      render: (record) => {
        return dayjs(record.releaseDate).format('YYYY - MM - DD');
      }
    },
    {
      title: 'Writers',
      dataIndex: 'writers',
      key: 'writers',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button onClick={() => handleUpdate(record._id)} icon={<EditOutlined />}></Button>
          <Popconfirm
            title="Delete this album"
            description="Are you sure to delete this album?"
            onConfirm={() => confirm(record._id)}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button icon={<DeleteOutlined />}></Button>
          </Popconfirm>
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
      <Table columns={columns} dataSource={data} />
    </>
  )
};

export default TracksTable;