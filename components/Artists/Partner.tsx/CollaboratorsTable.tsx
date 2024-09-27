import React, { useEffect, useState } from "react";
import { Button, Popconfirm, Space, Spin, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { DeleteOutlined, EditOutlined, MailOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import {
  setShowCollaboratorModal,
  setUpdateId
} from "../../../store/artistSlice";
import {
  deleteCollaborator,
  sendfollowUpEmail
} from "../../../store/services/artist";
import ConditionallyRender from "../../General/ConditionallyRender";
import { updateSelfWriteModal } from "../../../store/authSlice";
import { useRouter } from "next/router";
import { compact, isEmpty } from "lodash";
import e from "express";

interface DataType {
  email: string;
  name: string;
  permissions: string;
  pro: number;
  cpi: string;
  _id: string;
  status: string;
  inviteId: string;
  self?: boolean;
}

const CollaboratorsTable: React.FC = () => {
  const router = useRouter();
  const { user, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [data, setData] = useState<any>();

  useEffect(() => {
    if (user?.collaborators && user?.collaborators.length > 0) {
      const collaborators = user.collaborators.map((c: any) => {
        const { collaborator, invite }: { collaborator: any; invite: any } = c;
        console.log("collaborator", collaborator);
        console.log("Invite", invite);
        return {
          _id: collaborator?._id,
          name: collaborator?.firstName + " " + collaborator?.lastName,
          email: collaborator?.email,
          pro: (!isEmpty(collaborator?.pro) ? collaborator.pro : invite?.pro),
          cpi: (!isEmpty(collaborator?.cpi) ? collaborator.cpi : invite?.cpi),
          status: invite?.status,
          permissions: collaborator?.canModify ? "read, write" : "read",
          inviteId: invite?._id,
          type: collaborator?.type,
          otherType: collaborator?.otherType
        }
      });

      setData(compact(collaborators));
    }
  }, [user?.collaborators]);

  const handleUpdate = (id: string) => {
    dispatch(setUpdateId(id));
    dispatch(setShowCollaboratorModal(true));
  };

  const followUpEmail = (id: string) => {
    // @ts-ignore
    dispatch(sendfollowUpEmail(id));
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Permissions",
      dataIndex: "permissions",
      key: "age"
    },
    {
      title: "PRO",
      dataIndex: "pro",
      key: "pro",
    },
    {
      title: "IPI",
      dataIndex: "cpi",
      key: "cpi"
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (_, record: any) => (
        <ConditionallyRender
          condition={record.type === "other"}
          fallback={<>{record.type}</>}
        >
          <>{record.otherType}</>
        </ConditionallyRender>
      )
    },
    {
      title: "Invitation status",
      dataIndex: "status",
      key: "status"
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {
            ( (record._id === user?._id) && isEmpty(user?.writerPRO) ) ? <Button size="small" onClick={() => dispatch(updateSelfWriteModal(true))} >ADD PRO/IPI INFO</Button> :
              <ConditionallyRender condition={record.status === "pending"}>
                <Button
                  disabled={collaborator ? !collaborator?.invite?.canModify : false}
                  onClick={() => followUpEmail(record.email)}
                  icon={<MailOutlined />}
                  style={{ marginRight: '10px' }}
                ></Button>
                <Button
                  disabled={collaborator ? !collaborator?.invite?.canModify : false}
                  onClick={() => handleUpdate(record._id)}
                  icon={<EditOutlined />}
                  style={{ marginRight: '10px' }}
                ></Button>
                <Popconfirm
                  title="Delete this collaborator"
                  description="Are you sure to delete this collaborator?"
                  onConfirm={() => confirm(record._id)}
                  onCancel={cancel}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button
                    disabled={
                      collaborator ? !collaborator?.invite?.canModify : false
                    }
                    icon={<DeleteOutlined />}
                  ></Button>
                </Popconfirm>
              </ConditionallyRender>
          }
        </Space>
      )
    }
  ];

  const confirm = (id: string) => {
    // @ts-ignore
    dispatch(deleteCollaborator(id));
  };

  const cancel = () => { };

  return (
    <>
      <Table columns={columns} dataSource={data} scroll={{ x: true }} />
    </>
  );
};

export default CollaboratorsTable;
