import React from 'react';
import { Button, Card, Col, List, Popconfirm, Row } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { useDispatch } from 'react-redux';
import { setPublisherUpdateId, setShowPublisherModal, setUpdateId } from '../../../store/artistSlice';
import { deleteCollaborator } from '../../../store/services/artist';

const PublishersList: React.FC = () => {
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

  return (
    <List
      grid={{ gutter: 12, column: 2 }}
      dataSource={data}
      renderItem={(item:any) => (
        <List.Item>
          <Row className='mb-4' justify={"start"} align={'middle'}>
            <Col span={12}>
              <h6 style={{ marginBottom: 0}}>{`${item.firstName} ${item.lastName}` }</h6>
            </Col>
            <Col span={3}>
              <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} onClick={() => handleUpdate(item.publisherId)} icon={<EditOutlined />} />
            </Col>
            <Col span={3}>
            <Popconfirm
              title="Delete this publisher"
              description="Are you sure to delete this publisher?"
              onConfirm={() => confirm(item.publisherId)}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
            >
              <Button disabled={collaborator ? !collaborator?.invite?.canModify : false} icon={<DeleteOutlined />}></Button>
            </Popconfirm>
            </Col>
          </Row>
        </List.Item>
      )}
    />
  );
}

export default PublishersList;
