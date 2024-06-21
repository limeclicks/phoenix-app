import React from 'react';
import { Button, Table, Row, Space, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal } from '../../../store/artistSlice';
import { deleteCollaborator } from '../../../store/services/artist';
import { ColumnsType } from 'antd/es/table';

interface DataType {
  publisherId: string;
  firstName: string;
  lastName: string;
  _id: string;
  email: string;
  pro: string;
  self?: boolean;
}

const PublishersTable: React.FC = () => {
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const data: DataType[] = user?.publishers ? user.publishers.filter((publisher: DataType) => !publisher.self) : [];

  const handleUpdate = (id: string) => {
    dispatch(setPublisherUpdateId(id));
    dispatch(setShowPublisherModal(true));
  }

  const confirm = (id: string) => {
    // @ts-ignore
    dispatch(deleteCollaborator(id));
  }

  const cancel = () => {

  }

  const columns: ColumnsType<DataType> = [
    {
      title: 'Name',
      key: 'name',
      render: (_, record) => record.firstName + " "+ record.lastName
    },
    {
      title: 'Email',
      key: 'email',
      render: (_, record) => record.email
    },
    {
      title: 'PRO',
      key: 'pro',
      render: (_, record) => record.pro
    },
    // {
    //   title: 'Action',
    //   key: 'action',
    //   render: (_, record) => (
    //     <Space size="middle">
    //       <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={() => handleUpdate(record.publisherId)} icon={<EditOutlined />}></Button>
    //       <Popconfirm
    //         title="Delete this publisher"
    //         description="Are you sure to delete this publisher?"
    //         onConfirm={() => confirm(record.publisherId)}
    //         onCancel={cancel}
    //         okText="Yes"
    //         cancelText="No"
    //       >
    //         <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} icon={<DeleteOutlined />}></Button>
    //       </Popconfirm>
    //     </Space>
    //   ),
    // },
  ];

  return (
    <Table columns={columns} dataSource={data} scroll={{ x: true }}/>
  );
}

export default PublishersTable;
