// CollaboratorsTable.tsx
import React, { useEffect, useState } from "react";
import { Button, Popconfirm, Space, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import {
  DeleteOutlined,
  EditOutlined,
  MailOutlined,
} from "@ant-design/icons";
import {
  setShowCollaboratorModal,
  setUpdateId,
} from "../../../store/artistSlice";
import {
  deleteCollaborator,
  sendfollowUpEmail,
} from "../../../store/services/artist";
import ConditionallyRender from "../../General/ConditionallyRender";
import { updateSelfPublisherModal, updateSelfWriteModal } from "../../../store/authSlice";
import { useRouter } from "next/router";
import { compact, isEmpty } from "lodash";

interface DataType {
  email: string;
  name: string;
  permissions: string;
  pro: number | string;
  cpi: string;
  _id: string;
  status: string;
  inviteId: string;
  type?: string;
  otherType?: string;
  self?: boolean;
}

interface CollaboratorsTableProps {
  isPublisher?: boolean; // Optional prop to determine the table mode
}

const CollaboratorsTable: React.FC<CollaboratorsTableProps> = ({
  isPublisher = false, // Default to false (Collaborators)
}) => {
  const router = useRouter();
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [data, setData] = useState<DataType[]>([]);

  useEffect(() => {
    if (user?.collaborators && user?.collaborators.length > 0) {
      // Filter collaborators based on the isPublisher prop
      const filteredCollaborators = user.collaborators.filter((c: any) => {
        if (isPublisher) {
          return c.collaborator?.type === "publisher";
        } else {
          return c.collaborator?.type !== "publisher";
        }
      });

      const collaborators = filteredCollaborators.map((c: any) => {
        const { collaborator, invite }: { collaborator: any; invite: any } = c;
        let pro: string;
        let cpi: string;
      
        if (collaborator._id === user._id) {
          // If the collaborator is the current user
          if (collaborator.type === 'writer') {
            pro = user.writerPRO || '';
            cpi = user.writerIPI || '';
          } else if (collaborator.type === 'publisher') {
            pro = user.publisherPRO || '';
            cpi = user.publisherIPI || '';
          } else {
            // Assign default values if role doesn't match
            pro = '';
            cpi = '';
          }
        } else {
          // For other collaborators, use existing logic
          pro = !isEmpty(collaborator?.pro) ? collaborator.pro : invite?.pro || '';
          cpi = !isEmpty(collaborator?.cpi) ? collaborator.cpi : invite?.cpi || '';
        }
      
        return {
          _id: collaborator?._id,
          name:
            collaborator.type === 'publisher' && collaborator._id !== user._id
              ? collaborator.entityName
              : `${collaborator?.firstName} ${collaborator?.lastName}`,
          email: collaborator?.email,
          pro: pro,
          cpi: cpi,
          status: invite?.status || 'self', // Ensure status is defined
          permissions: collaborator?.canModify ? 'read, write' : 'read',
          inviteId: invite?._id,
          type: collaborator?.type,
          otherType: collaborator?.otherType,
        };
      });

      setData(compact(collaborators));
    }
  }, [user?.collaborators, isPublisher]);

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id));
    dispatch(setShowCollaboratorModal(true));
  };

  const followUpEmail = (email: string) => {
    // @ts-ignore
    dispatch(sendfollowUpEmail(email));
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Permissions",
      dataIndex: "permissions",
      key: "permissions",
    },
    {
      title: "PRO",
      dataIndex: "pro",
      key: "pro",
    },
    {
      title: "IPI",
      dataIndex: "cpi",
      key: "cpi",
    },
    // Conditionally include the "Type" column based on isPublisher prop
    ...(!isPublisher
      ? [
        {
          title: "Type",
          dataIndex: "type",
          key: "type",
          render: (_, record: DataType) => (
            <ConditionallyRender
              condition={record.type === "other"}
              fallback={<>{record.type}</>}
            >
              <>{record.otherType}</>
            </ConditionallyRender>
          ),
        },
      ]
      : []),
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color = "geekblue";
        let displayStatus = "Self";

        if (status) {
          if (status === "accepted") {
            color = "green";
            displayStatus = "ACCEPTED";
          } else if (status === "rejected") {
            color = "volcano";
            displayStatus = "REJECTED";
          } else if (status === "pending") {
            color = "orange";
            displayStatus = "PENDING";
          } else {
            displayStatus = status.toUpperCase();
          }
        }

        return <Tag color={color}>{displayStatus}</Tag>;
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {record._id === user?._id && (isEmpty(user?.writerPRO) || isEmpty(user?.publisherPRO)) ? (
            <>
              {isPublisher ?
                <Button size="small" onClick={() => dispatch(updateSelfPublisherModal(true))} >
                  ADD PRO/IPI INFO
                </Button>
                :
                <Button
                  size="small"
                  onClick={() => dispatch(updateSelfWriteModal(true))}
                >
                  ADD PRO/IPI INFO
                </Button>
              }
            </>
          ) : (
            <ConditionallyRender
              condition={record.status === "pending"}
              fallback={
                <Tag color="processing">
                  {record.status.toUpperCase()}
                </Tag>
              }
            >
              <Button
                type="primary"
                shape="circle"
                icon={<MailOutlined />}
                size="small"
                disabled={
                  collaborator ? !collaborator?.invite?.canModify : false
                }
                onClick={() => followUpEmail(record.email)}
                title="Send Follow-Up Email"
              />
              <Button
                type="default"
                shape="circle"
                icon={<EditOutlined />}
                size="small"
                disabled={
                  collaborator ? !collaborator?.invite?.canModify : false
                }
                onClick={() => handleUpdate(record._id)}
                title="Edit Collaborator"
              />
              <Popconfirm
                title="Delete this collaborator"
                description="Are you sure to delete this collaborator?"
                onConfirm={() => confirm(record._id)}
                onCancel={cancel}
                okText="Yes"
                cancelText="No"
              >
                <Button
                  type="primary"
                  danger
                  shape="circle"
                  icon={<DeleteOutlined />}
                  size="small"
                  disabled={
                    collaborator ? !collaborator?.invite?.canModify : false
                  }
                  title="Delete Collaborator"
                />
              </Popconfirm>
            </ConditionallyRender>
          )}
        </Space>
      ),
    },
  ];

  const confirm = (id: string) => {
    // @ts-ignore
    dispatch(deleteCollaborator(id));
  };

  const cancel = () => {
    // Optional: Handle cancel action if needed
  };

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="_id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: true }}
      />
    </>
  );
};

export default CollaboratorsTable;