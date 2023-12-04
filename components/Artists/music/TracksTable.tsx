import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setShowAddTrackModal, setUpdateId } from '../../../store/artistSlice';
import { deleteTrackAsync } from '../../../store/services/artist';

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
  const { trackList} = useSelector((state: RootState) => state.artist);

  const dispatch = useDispatch();
  const [data, setData] = useState<any>();

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id))
    dispatch(setShowAddTrackModal(true));
  }

  useEffect(() => {
   setData(trackList)
  }, [trackList])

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
      render: (record) => (
        <Space size="middle">
          <audio controls>
            <source src={record} type="audio/mpeg" />
          </audio>
        </Space>
      )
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
    dispatch(deleteTrackAsync(id));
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