import React, { useEffect, useState } from "react";
import { Avatar, List, Button, Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { useRouter } from "next/router";
import { RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { fetchProfile } from "../../store/services/auth";
import {
  becomeArtist,
  getArtistsList,
  sendArtistInvite, // using the fixed function above
} from "../../store/services/artist";

const ArtistList: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [currentSelection, setCurrentSelection] = useState<any>(null);

  // invite send loader per-row (stores invitationId being sent)
  const [sendingInviteId, setSendingInviteId] = useState<string | null>(null);

  // local override map: invitationId -> "sent"
  const [localInviteStatus, setLocalInviteStatus] = useState<Record<string, "sent">>({});

  const dispatch = useDispatch();
  const { artistList, loading } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  useEffect(() => {
    dispatch(setLoadingStatus(true));
    // @ts-ignore
    dispatch(fetchProfile());
    // @ts-ignore
    dispatch(getArtistsList());
  }, [dispatch]);

  const onSelectArtist = (event: any, id: string) => {
    if (event) event.preventDefault();
    const input = { onSuccess: handleSuccess, artistId: id };
    // @ts-ignore
    dispatch(becomeArtist(input));
  };

  const handleSuccess = () => {
    window.location.href = "/artists";
  };

  const handleInviteStatus = async (invitationId: string) => {
    try {
      setSendingInviteId(invitationId);
      // If this is a thunk, you can: await dispatch(sendArtistInvite(invitationId)).unwrap();
      await sendArtistInvite(invitationId);
      // Mark as sent locally (so UI updates immediately)
      setLocalInviteStatus((prev) => ({ ...prev, [invitationId]: "sent" }));
      // Optionally refresh from server:
      // @ts-ignore
      dispatch(getArtistsList());
    } finally {
      setSendingInviteId(null);
    }
  };

  const handleInviteSuccess = (agreementStatus: string) => {
    setOpen(false);
    if (agreementStatus === "accepted") {
      onSelectArtist(null, currentSelection._id);
    }
  };

  const handleModal = (item: any) => {
    setCurrentSelection(item);
    setOpen(true);
  };

  return (
    <div id="scrollableDiv" style={{ padding: "30px 100px", margin: "auto" }}>
      <h1>Select Artists</h1>
      <List
        style={{
          height: 400,
          overflow: "auto",
          margin: "auto",
          padding: "0 16px",
          border: "1px solid rgba(140, 140, 140, 0.35)",
        }}
        dataSource={artistList}
        renderItem={(item: any) => {
          const inviteId = item?.invite?._id as string | undefined;
          // Use local override if present
          const effectiveStatus =
            (inviteId && localInviteStatus[inviteId]) || item?.invite?.status;

          const isSending = inviteId && sendingInviteId === inviteId;

          return (
            <List.Item key={item._id} style={{ display: "flex" }}>
              <List.Item.Meta
                avatar={<Avatar />}
                title={
                  item?.invite?.status === "accepted" ? (
                    <Link
                      href="#"
                      onClick={(event) => {
                        item?.invite?.shouldAgree &&
                          item?.invite?.agreementStatus === "pending"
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
                description={
                  <>
                    {item.email}{" "}
                    {effectiveStatus && (
                      <Tag
                        color={
                          effectiveStatus === "accepted"
                            ? "green"
                            : effectiveStatus === "sent"
                              ? "blue"
                              : "default"
                        }
                        style={{ marginLeft: 8 }}
                      >
                        {effectiveStatus.toUpperCase()}
                      </Tag>
                    )}
                  </>
                }
              />
              {effectiveStatus === "pending" ? (
                <div className="invite-artist">
                  <Button
                    type="primary"
                    size="large"
                    className="primary"
                    onClick={() => inviteId && handleInviteStatus(inviteId)}
                    loading={!!isSending}
                    disabled={!!isSending}
                  >
                    {isSending ? "Sending..." : "Send Agreement"}
                  </Button>
                </div>
              ) : effectiveStatus === "sent" ? (
                <Button size="large" disabled>
                  Sent
                </Button>
              ) : (
                <Button
                  size="large"
                  type="primary"
                  onClick={(event) => {
                    item?.invite?.shouldAgree &&
                      item?.invite?.status === "pending"
                      ? handleModal(item)
                      : onSelectArtist(event, item._id);
                  }}
                >
                  VIEW ARTIST
                </Button>
              )}
            </List.Item>
          );
        }}
      />
    </div>
  );
};

export default ArtistList;
