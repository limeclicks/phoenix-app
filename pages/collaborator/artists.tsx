import React, { useEffect, useState } from "react";
import { Avatar, List, Button, Modal, Col, Row, Tag } from "antd";
import { useDispatch } from "react-redux";
import {
  becomeArtist,
  getArtistsList,
  updateArtistInvite
} from "../../store/services/artist";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import Link from "next/link";
import { useRouter } from "next/router";
import { setLoadingStatus } from "../../store/authSlice";
import { fetchProfile } from "../../store/services/auth";
import ConditionallyRender from "../../components/General/ConditionallyRender";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";

interface DataType {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  email: string;
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}

const ArtistList: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [currentSelection, setCurrentSelection] = useState<any>(null);
  const dispatch = useDispatch();
  const { artistList, user, loading } = useSelector(
    (state: RootState) => state.auth
  );
  const router = useRouter();

  useEffect(() => {
    dispatch(setLoadingStatus(true));
    // @ts-ignore
    dispatch(fetchProfile());
    // @ts-ignore
    dispatch(getArtistsList());
  }, []);

  const onSelectArtist = (event, id) => {
    if (event) {
      event.preventDefault();
    }
    const input = {
      onSuccess: handleSuccess,
      artistId: id
    };
    // @ts-ignore
    dispatch(becomeArtist(input));
  };

  const handleSuccess = () => {
    window.location.href = "/artists";
    // router.push("/artists", undefined, { shallow: true });
  };

  const handleInviteStatus = (status) => {
    dispatch(
      // @ts-ignore
      updateArtistInvite({
        ...status,
        onSuccess: (agreementStatus) => handleInviteSuccess(agreementStatus)
      })
    );
  };

  const handleInviteSuccess = (agreementStatus: string) => {
    setOpen(false);
    if (agreementStatus === "accepted") {
      onSelectArtist(null, currentSelection._id);
    }
  };

  const handleModal = (item) => {
    setCurrentSelection(item);
    setOpen(true);
  };

  return (
    <div
      id="scrollableDiv"
      style={{
        padding: "30px 100px 30px 100px",
        margin: "auto"
      }}
    >
      <h1>Select Artists</h1>
      <List
        style={{
          height: 400,
          overflow: "auto",
          margin: "auto",
          padding: "0 16px",
          border: "1px solid rgba(140, 140, 140, 0.35)"
        }}
        dataSource={artistList}
        renderItem={(item) => (
          <List.Item key={item._id} style={{ display: "flex" }}>
            <List.Item.Meta
              avatar={<Avatar />}
              title={
                item?.invite?.status == "accepted" ? (
                  <Link
                    href="#"
                    type="text"
                    onClick={(event) => {
                      item?.invite?.shouldAgree &&
                      item?.invite?.agreementStatus == "pending"
                        ? handleModal(item)
                        : onSelectArtist(event, item._id);
                    }}
                  >
                    {`${item.firstName} ${item.lastName}`}
                  </Link>
                ) : (
                  `${item.firstName} ${item.lastName}`
                )
              }
              description={item.email}
            />{" "}
            {item?.invite?.status == "pending" ? (
              <div className="invite-artist">
                <Button
                  type="primary"
                  className="ant-btn-error me-4"
                  onClick={() =>
                    handleInviteStatus({
                      _id: item?.invite?._id,
                      status: "rejected"
                    })
                  }
                  loading={loading}
                  disabled={loading}
                >
                  Reject
                </Button>
                <Button
                  type="primary"
                  onClick={() =>
                    handleInviteStatus({
                      _id: item?.invite?._id,
                      status: "accepted"
                    })
                  }
                  loading={loading}
                  disabled={loading}
                >
                  Accept
                </Button>
              </div>
            ) : (
              <Button
                size="large"
                type="primary"
                onClick={(event) => {
                  item?.invite?.shouldAgree &&
                  item?.invite?.agreementStatus == "pending"
                    ? handleModal(item)
                    : onSelectArtist(event, item._id);
                }}
              >
                VIEW ARTIST
              </Button>
            )}
          </List.Item>
        )}
      />
      <Modal
        title="Collaborator Agreement"
        centered
        open={open}
        onCancel={() => setOpen(false)}
        bodyStyle={{ maxHeight: 500, overflow: "scroll" }}
        footer={
          <div className="mt-5 mb-5">
            <Row justify={"center"}>
              <Col>
                <Button
                  onClick={() =>
                    handleInviteStatus({
                      _id: currentSelection?.invite?._id,
                      agreementStatus: "declined",
                      artistId: currentSelection._id
                    })
                  }
                  type="primary"
                  style={{
                    backgroundColor: "transparent",
                    borderWidth: 1,
                    borderColor: "black",
                    color: "black"
                  }}
                  loading={loading}
                >
                  Decline
                </Button>
              </Col>
              <Col>
                <Button
                  style={{ marginLeft: 20 }}
                  type="primary"
                  onClick={() =>
                    handleInviteStatus({
                      _id: currentSelection?.invite?._id,
                      agreementStatus: "accepted",
                      artistId: currentSelection._id
                    })
                  }
                  loading={loading}
                >
                  Accept
                </Button>
              </Col>
            </Row>
          </div>
        }
        width={1000}
      >
        <ConditionallyRender
          condition={!!currentSelection && !!currentSelection?.agreement}
        >
          <div
            id="agreement-content"
            dangerouslySetInnerHTML={{
              __html: currentSelection?.agreement as string
            }}
            className="mt-5 px-5"
          ></div>
        </ConditionallyRender>
      </Modal>
    </div>
  );
};

export default ArtistList;
