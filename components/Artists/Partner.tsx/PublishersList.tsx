import React, { useState } from 'react';
import { Button, Card, Col, List, Table, Row, Space, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal, setUpdateId } from '../../../store/artistSlice';
import { deleteCollaborator } from '../../../store/services/artist';
import { ColumnsType } from 'antd/es/table';
import ConditionallyRender from '../../General/ConditionallyRender';

interface DataType {
  firstName: string;
  lastName: string;
  _id: string;
}

const PublishersTable: React.FC = () => {
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const data: any = user?.publishers ? user?.publishers : [];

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
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={() => handleUpdate(record._id)} icon={<EditOutlined />}></Button>
          <Popconfirm
            title="Delete this publisher"
            description="Are you sure to delete this publisher?"
            onConfirm={() => confirm(record._id)}
            onCancel={cancel}
            okText="Yes"
            cancelText="No"
          >
            <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} icon={<DeleteOutlined />}></Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table columns={columns} dataSource={data} scroll={{ x: true }}/>
  );
}

export default PublishersTable;
