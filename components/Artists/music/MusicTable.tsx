import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setShowCollaboratorModal, setUpdateId } from '../../../store/artistSlice';
import { deleteCollaborator } from '../../../store/services/artist';

interface DataType {
  name: string;
  permissions: string;
  pro: number;
  cpi: string;
  _id: string;
  status: string;
}

const MusicTable: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [data, setData] = useState<any>();

  useEffect(() => {
    if (user?.collaborators && user?.collaborators.length > 0) {
      const collaborators = user.collaborators.map((c) => {
        const { collaborator, invite }: { collaborator: any, invite: any } = c;
        return {
          _id: collaborator._id,
          name: collaborator?.firstName + " " + collaborator.lastName,
          pro: collaborator.pro,
          cpi: collaborator.cpi,
          status: invite.status,
          permissions: collaborator.canModify ? "read, write" : "read"
        }
      })

      setData(collaborators);
    }
  }, [user?.collaborators])

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id))
    dispatch(setShowCollaboratorModal(true));
  }

  const columns: ColumnsType<DataType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Release Date',
      dataIndex: 'releaseDate',
      key: 'releaseDate',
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
    dispatch(deleteCollaborator(id));
  }

  const cancel = () => {

  }
  
  return (
    <>
      <Table columns={columns} dataSource={data} />
    </>
  )
};

export default MusicTable;