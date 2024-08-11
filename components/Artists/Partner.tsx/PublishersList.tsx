import React from 'react';
import { Button, Table, Row, Space, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal } from '../../../store/artistSlice';
import { deleteCollaborator } from '../../../store/services/artist';
import { ColumnsType } from 'antd/es/table';
import { isEmpty } from 'lodash';
import { updateSelfPublisherModal } from '../../../store/authSlice';

interface DataType {
  entityName: string;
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

  const data: DataType[] = user?.publishers ? user.publishers : [];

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
      title: 'Entity Name',
      key: 'entityName',
      render: (_, record) => record.entityName
    },
    {
      title: 'Email',
      key: 'email',
      render: (_, record) => record.email
    },
    {
      title: 'PRO',
      key: 'pro',
      render: (_, record) => {
        return isEmpty(record.pro) ? <Button size="small" onClick={() => dispatch(updateSelfPublisherModal(true))} >ADD PRO/IPI INFO</Button>: record.pro;

      }
    },
  ];

  return (
    <Table columns={columns} dataSource={data} scroll={{ x: true }} />
  );
}

export default PublishersTable;
