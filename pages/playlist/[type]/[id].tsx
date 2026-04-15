import React, { useEffect, useState, useCallback, useMemo } from "react";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Head from "next/head";
import Image from "next/image";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { cloneDeep, sum } from "lodash";
import playlist from "../../../styles/playlist.module.scss";
import { Row, Col, Button, Modal, Breadcrumb, Pagination, Checkbox } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import {
  setEditDrawerStatus,
  setRemovedStatus,
  updateCurrent,
  setCanEdit,
  setDrawerStatus,
  updateItems,
} from "../../../store/playListSlice";
import {
  show,
  update,
  removeTrackFromPlaylist,
  bulkRemoveTracksFromPlaylist,
  reorderTracks,
} from "../../../store/services/playlist";
import EditPlaylistDraw from "../../../components/Playlists/EditPlaylistDraw";
import RemovePlaylist from "../../../components/Playlists/RemovePlaylist";
import SharePlaylist from "../../../components/Playlists/SharePlaylist";
import { FaEdit, FaSearch, FaTrash, FaExclamationTriangle } from "react-icons/fa";
import { ITrack } from "../../../store/tracksSlice";
import DownloadPlaylist from "../../../components/Playlists/DownloadPlaylist";
import logo from "../../../images/logoAudiosocket.svg";
import DownloadPopup from "../../../components/Playlists/DownloadPopup";
import DuplicatePlaylist from "../../../components/Playlists/DuplicatePlaylist";
import ExportPartner from "../../../components/Playlists/ExportPartner";

const Track = dynamic(() => import("../../../components/SearchTracks/Track"), {
  ssr: false,
});

const AltVersionTrack = dynamic(
  () => import("../../../components/SearchTracks/AltVersionTrack"),
  {
    ssr: false,
  }
);

const Details: NextPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, current, removed, canEdit, pagination, drawer, items } = useSelector(
    (state: RootState) => state.playList
  );
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const [collection, setCollection] = useState<string[]>(["audiosocket"]);

  useEffect(() => {
    import("../../../store/services/track").then(({ evaluateVanityUrl }) => {
      setCollection(evaluateVanityUrl());
    });
  }, []);

  const currentPage = router.query.page ? parseInt(router.query.page as string, 10) : 1;

  useEffect(() => {
    if (router.query.id) {
      dispatch(show({ playlistId: router.query.id as string, page: currentPage, limit: 100 }));
    }
  }, [router.query.id, currentPage]);

  useEffect(() => {
    if (current && user && current.creator === user._id) {
      dispatch(setCanEdit(true));
    } else {
      dispatch(setCanEdit(false));
    }
  }, [current, user]);

  useEffect(() => {
    if (removed) {
      dispatch(setRemovedStatus(false));
      router.push("/playlists/list/my");
    }
  }, [removed]);

  const openEdit = () => {
    dispatch(setEditDrawerStatus(true));
  };

  const confirmDeleteTrack = (trackId: string, trackTitle: string) => {
    Modal.confirm({
      title: "Remove Track",
      content: `Are you sure you want to remove "${trackTitle}" from this playlist?`,
      okText: "Yes, Remove",
      cancelText: "Cancel",
      okType: "danger",
      onOk: () => {
        dispatch(
          removeTrackFromPlaylist({
            playlistId: current._id,
            trackId: trackId,
          })
        );
      },
    });
  };

  const [isDragging, setIsDragging] = useState(false);

  const handleOnDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleOnDragEnd = useCallback(
    (result) => {
      setIsDragging(false);

      if (
        !result.destination ||
        result.destination.index === result.source.index
      ) {
        return;
      }

      const newTracks = Array.from(current.trackItems);
      const [reorderedItem] = newTracks.splice(result.source.index, 1);
      newTracks.splice(result.destination.index, 0, reorderedItem);

      // Update local state immediately for responsive UI
      const updatedPlaylist = { ...current, trackItems: newTracks };
      dispatch(updateCurrent(updatedPlaylist));

      // Update server with new order using the reorder endpoint
      const trackItems = newTracks.map((track: any, index) => ({
        item: track.id,
        order: index + 1,
      }));
      dispatch(reorderTracks({ playlistId: current._id, trackItems }));
    },
    [current, dispatch]
  );

  const formatTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds - hours * 3600) / 60);
    const seconds = Math.floor(totalSeconds - hours * 3600 - minutes * 60);

    const hoursStr = hours.toString().padStart(2, "0");
    const minutesStr = minutes.toString().padStart(2, "0");
    const secondsStr = seconds.toString().padStart(2, "0");

    return `${hoursStr}:${minutesStr}:${secondsStr}`;
  };

  const handlePageChange = useCallback((page: number) => {
    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, page: page.toString() },
      },
      undefined,
      { shallow: true }
    );
  }, [router]);

  // only show tracks whose collections overlap with our vanity-url collection
  const filteredTracks: ITrack[] = current
    ? current.trackItems.filter(
        (track) =>
          Array.isArray(track.collections) &&
          track.collections.some((col) => collection.includes(col))
      )
    : [];

  const visibleTracks = canEdit ? (current?.trackItems || []) : filteredTracks;
  const allSelected = visibleTracks.length > 0 && visibleTracks.every(
    (track: ITrack) => items.some((item: any) => item.id === track.id)
  );
  const someSelected = !allSelected && visibleTracks.some(
    (track: ITrack) => items.some((item: any) => item.id === track.id)
  );

  const handleSelectAll = useCallback(() => {
    if (allSelected) {
      // Deselect all visible tracks (keep any items from other pages)
      const visibleIds = new Set(visibleTracks.map((t: ITrack) => t.id));
      const remaining = items.filter((item: any) => !visibleIds.has(item.id));
      dispatch(updateItems(remaining));
      if (remaining.length === 0) {
        dispatch(setDrawerStatus(false));
      }
    } else {
      // Add all visible tracks to items (merge with existing)
      const merged = cloneDeep(items);
      visibleTracks.forEach((track: ITrack) => {
        if (!merged.some((item: any) => item.id === track.id)) {
          merged.push(track);
        }
      });
      dispatch(updateItems(merged));
      dispatch(setDrawerStatus(true));
    }
  }, [allSelected, visibleTracks, items, dispatch]);

  const [bulkDeleteModalOpen, setBulkDeleteModalOpen] = useState(false);
  const [bulkDeleting, setBulkDeleting] = useState(false);

  const selectedCount = items.length;

  const handleBulkDelete = useCallback(() => {
    setBulkDeleteModalOpen(true);
  }, []);

  const confirmBulkDelete = useCallback(() => {
    setBulkDeleting(true);
    const trackIds = items.map((item: any) => item.id.toString());
    dispatch(
      bulkRemoveTracksFromPlaylist({
        playlistId: current._id,
        trackIds,
      })
    ).then(() => {
      setBulkDeleting(false);
      setBulkDeleteModalOpen(false);
    });
  }, [items, current, dispatch]);

  return (
    <>
      {current ? (
        <>
          <Head>
            <title>{current.title}</title>
            <meta name="description" content="Generated by create next app" />
            <meta
              name="viewport"
              content="initial-scale=1.0, width=device-width"
            />
            <link rel="icon" href="/favicon.ico" />
          </Head>

          <style jsx>{`
            @keyframes pulse {
              0%,
              100% {
                opacity: 1;
              }
              50% {
                opacity: 0.5;
              }
            }

            @keyframes slideUp {
              from {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
              }
            }

            .drag-placeholder {
              border: 2px dashed rgba(0, 123, 255, 0.3);
              background-color: rgba(0, 123, 255, 0.05);
              border-radius: 12px;
              margin-bottom: 8px;
              transition: all 0.2s ease;
            }

            .draggable-item {
              transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .draggable-item:hover:not([data-is-dragging="true"]) {
              transform: translateY(-1px);
            }

            .smooth-drag {
              will-change: transform;
            }
          `}</style>

          <div
            className={playlist.myPlaylistShow}
            // style={{ background: "red" }}
          >
            <section
              className={playlist.playlistBanner}
              style={
                current.banner
                  ? {
                      background: `linear-gradient(rgba(0, 0, 0, 0.30), rgba(0, 0, 0, 0.30)), url(${current.banner})`,
                      backgroundSize: "cover",
                    }
                  : {}
              }
            >
              <div className="themeBreadcrumb">
                <div className="fixed-container">
                  <Breadcrumb
                    items={[
                      {
                        title:
                          router.query.type === "my" ? (
                            <a href="/playlists/list/my">My Playlist</a>
                          ) : (
                            <a href="/playlists/list/all">Curated Playlist</a>
                          ),
                      },
                      {
                        title: <span className="active">{current.title}</span>,
                      },
                    ]}
                  />
                </div>
              </div>

              <div className={playlist.playlistInfo}>
                <div className={playlist.playlistCard}>
                  <div className={playlist.imgSec}>
                    {current.thumbnail ? (
                      <img
                        src={current.thumbnail}
                        style={{ width: "205px", height: "200px" }}
                      />
                    ) : (
                      // @ts-ignore
                      <Image
                        src={logo}
                        style={{
                          width: "185px",
                          height: "185px",
                          marginLeft: "5px",
                        }}
                      />
                    )}
                  </div>

                  <div className={playlist.contentSec}>
                    <div className={playlist.aboutPlaylist}>
                      <div className={playlist.playlistOwner}>
                        <div className={playlist.PlaylistName}>
                          {current.title}
                        </div>
                        <div className={playlist.createdBy}>
                          Created by: <span>audiosocket</span>
                        </div>
                      </div>

                      <div className={playlist.playlistStats}>
                        <div className={playlist.tracksCount}>
                          Total Tracks: <span>{pagination.totalTracks || filteredTracks.length}</span>
                        </div>
                        <div className={playlist.tracksCount}>
                          Total Duration:{" "}
                          <span>
                            {formatTime(
                              sum(filteredTracks.map((t) => t.duration))
                            )}
                          </span>
                        </div>
                      </div>

                      <div className={playlist.cardBtnWrapper}>
                        <SharePlaylist />
                        <DownloadPopup />
                        {canEdit && (
                          <>
                            <Button
                              onClick={openEdit}
                              className="btn btn-primary btn-theme-color"
                              size="large"
                              style={{
                                borderRadius: "20px",
                                padding: "20px 25px",
                              }}
                            >
                              <FaEdit /> Edit
                            </Button>
                            <DuplicatePlaylist />
                            <RemovePlaylist />
                            <ExportPartner />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {canEdit && <EditPlaylistDraw />}

            <div className="generalContent">
              <div className="fixed-container">
                <Row>
                  <Col lg={16} md={12} sm={8} xs={24}>
                    <div
                      style={{ color: "#6e7377", paddingLeft: "25px", display: "flex", alignItems: "center", gap: "10px" }}
                      className="sortingHeading"
                    >
                      <Checkbox
                        checked={allSelected}
                        indeterminate={someSelected}
                        onChange={handleSelectAll}
                      />
                      <div className="sortingArtistName">
                        {allSelected ? "Deselect All" : "Select All"}
                      </div>
                    </div>
                  </Col>
                  <Col lg={8} md={12} sm={16} xs={24}>
                    <div
                      className="sortingHeadDuration"
                      style={{
                        marginBottom: "5px",
                        color: "#6e7377",
                      }}
                    >
                      <div className="sortingDuration">Duration</div>
                    </div>
                  </Col>
                </Row>

                {canEdit ? (
                  <DragDropContext
                    onDragStart={handleOnDragStart}
                    onDragEnd={handleOnDragEnd}
                  >
                    <Droppable droppableId="tracks">
                      {(provided, snapshot) => (
                        <ul
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="p-0"
                          style={{
                            backgroundColor: snapshot.isDraggingOver
                              ? "rgba(0, 123, 255, 0.08)"
                              : "transparent",
                            transition:
                              "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                            borderRadius: "12px",
                            minHeight: "100px",
                            border: snapshot.isDraggingOver
                              ? "2px dashed rgba(0, 123, 255, 0.3)"
                              : "2px dashed transparent",
                            padding: snapshot.isDraggingOver ? "8px" : "0px",
                          }}
                        >
                          {current.trackItems.map(
                            (track: any, index: number) => (
                              <Draggable
                                key={track._id}
                                draggableId={track._id}
                                index={index}
                              >
                                {(provided, snapshot) => {
                                  const draggableStyle = {
                                    ...provided.draggableProps.style,
                                    transform: snapshot.isDragging
                                      ? `${
                                          provided.draggableProps.style
                                            ?.transform || ""
                                        } rotate(2deg) scale(1.05)`
                                      : provided.draggableProps.style
                                          ?.transform || "none",
                                  };

                                  return (
                                    <li
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      style={draggableStyle}
                                    >
                                      <div
                                        {...provided.dragHandleProps}
                                        style={{
                                          position: "relative",
                                          marginBottom: "8px",
                                          backgroundColor: snapshot.isDragging
                                            ? "rgba(255, 255, 255, 0.98)"
                                            : "transparent",
                                          boxShadow: snapshot.isDragging
                                            ? "0 12px 24px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 123, 255, 0.3)"
                                            : "none",
                                          borderRadius: "12px",
                                          transition: snapshot.isDragging
                                            ? "none"
                                            : "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                          zIndex: snapshot.isDragging ? 999 : 1,
                                          cursor: "grab",
                                          opacity: snapshot.isDragging
                                            ? 0.95
                                            : 1,
                                          border: snapshot.isDragging
                                            ? "none"
                                            : "1px solid transparent",
                                          overflow: "hidden",
                                        }}
                                        onMouseEnter={(e) => {
                                          if (!snapshot.isDragging) {
                                            e.currentTarget.style.backgroundColor =
                                              "rgba(0, 123, 255, 0.02)";
                                          }
                                        }}
                                        onMouseLeave={(e) => {
                                          if (!snapshot.isDragging) {
                                            e.currentTarget.style.backgroundColor =
                                              "transparent";
                                          }
                                        }}
                                      >
                                        <>
                                          <Track
                                            music={track}
                                            key={track.id}
                                            showMoveBtn={canEdit}
                                          />
                                          <AltVersionTrack
                                            track={track}
                                            isFromPlaylist={true}
                                          />
                                        </>

                                        {canEdit && (
                                          <Button
                                            type="text"
                                            danger
                                            size="small"
                                            icon={<FaTrash />}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              confirmDeleteTrack(
                                                track.id.toString(),
                                                track.title
                                              );
                                            }}
                                            style={{
                                              position: "absolute",
                                              right: "15px",
                                              top: "50%",
                                              transform: "translateY(-50%)",
                                              zIndex: 10,
                                              opacity: snapshot.isDragging
                                                ? 0.3
                                                : 0.7,
                                              transition: "all 0.2s ease",
                                              backgroundColor:
                                                "rgba(255, 255, 255, 0.9)",
                                              borderRadius: "50%",
                                              width: "32px",
                                              height: "32px",
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                            }}
                                            onMouseEnter={(e) => {
                                              e.currentTarget.style.opacity =
                                                "1";
                                              e.currentTarget.style.backgroundColor =
                                                "rgba(255, 59, 48, 0.1)";
                                            }}
                                            onMouseLeave={(e) => {
                                              e.currentTarget.style.opacity =
                                                snapshot.isDragging
                                                  ? "0.3"
                                                  : "0.7";
                                              e.currentTarget.style.backgroundColor =
                                                "rgba(255, 255, 255, 0.9)";
                                            }}
                                            title="Remove track from playlist"
                                          />
                                        )}

                                        {/* Drag indicator */}
                                        {snapshot.isDragging && (
                                          <div
                                            style={{
                                              position: "absolute",
                                              left: "-4px",
                                              top: "0",
                                              bottom: "0",
                                              width: "4px",
                                              backgroundColor: "#007bff",
                                              borderRadius: "0 2px 2px 0",
                                              animation: "pulse 1.5s infinite",
                                            }}
                                          />
                                        )}
                                      </div>
                                    </li>
                                  );
                                }}
                              </Draggable>
                            )
                          )}
                          {provided.placeholder}
                        </ul>
                      )}
                    </Droppable>
                  </DragDropContext>
                ) : (
                  <>
                    {filteredTracks.map((track) => (
                      <div key={track.id} style={{ position: "relative" }}>
                        <Track music={track} />
                        <AltVersionTrack track={track} isFromPlaylist={true} />
                        {canEdit && (
                          <Button
                            type="text"
                            danger
                            size="small"
                            icon={<FaTrash />}
                            onClick={(e) => {
                              e.stopPropagation();
                              confirmDeleteTrack(
                                track.id.toString(),
                                track.title
                              );
                            }}
                            style={{
                              position: "absolute",
                              right: "10px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              zIndex: 10,
                            }}
                            title="Remove track from playlist"
                          />
                        )}
                      </div>
                    ))}
                  </>
                )}

                {pagination.totalPages > 1 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: "24px 0 32px",
                      marginTop: "16px",
                      borderTop: "1px solid #e8e8e8",
                    }}
                  >
                    <Pagination
                      current={currentPage}
                      total={pagination.totalTracks}
                      pageSize={pagination.limit}
                      onChange={handlePageChange}
                      showSizeChanger={false}
                      showTotal={(total, range) => (
                        <span style={{ color: "#888", fontSize: "13px", marginRight: "16px" }}>
                          Showing {range[0]}-{range[1]} of {total} tracks
                        </span>
                      )}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Floating Action Bar - appears when tracks are selected */}
          {canEdit && selectedCount > 0 && (
            <div
              style={{
                position: "fixed",
                bottom: "32px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 1000,
                display: "flex",
                alignItems: "center",
                gap: "16px",
                background: "rgba(30, 32, 36, 0.95)",
                backdropFilter: "blur(12px)",
                borderRadius: "16px",
                padding: "14px 24px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.08)",
                animation: "slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  padding: "6px 14px",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#fff",
                  whiteSpace: "nowrap",
                }}
              >
                {selectedCount} track{selectedCount !== 1 ? "s" : ""} selected
              </div>

              <Button
                danger
                type="primary"
                icon={<FaTrash style={{ marginRight: "6px" }} />}
                onClick={handleBulkDelete}
                style={{
                  borderRadius: "10px",
                  height: "40px",
                  padding: "0 20px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  fontSize: "14px",
                }}
              >
                Remove Selected
              </Button>

              <Button
                type="text"
                onClick={() => {
                  dispatch(updateItems([]));
                  dispatch(setDrawerStatus(false));
                }}
                style={{
                  borderRadius: "10px",
                  height: "40px",
                  padding: "0 16px",
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "14px",
                }}
              >
                Clear
              </Button>
            </div>
          )}

          {/* Bulk Delete Confirmation Modal */}
          <Modal
            open={bulkDeleteModalOpen}
            onCancel={() => !bulkDeleting && setBulkDeleteModalOpen(false)}
            footer={null}
            centered
            closable={!bulkDeleting}
            width={480}
            styles={{ body: { padding: "32px 24px 24px" } }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "rgba(255, 59, 48, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <FaExclamationTriangle
                  style={{ fontSize: "28px", color: "#ff3b30" }}
                />
              </div>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginBottom: "8px",
                  color: "#1a1c1d",
                }}
              >
                Remove {selectedCount} Track{selectedCount !== 1 ? "s" : ""}?
              </h3>

              <p
                style={{
                  fontSize: "14px",
                  color: "#6e7377",
                  marginBottom: "8px",
                  lineHeight: 1.5,
                }}
              >
                You are about to remove{" "}
                <strong style={{ color: "#1a1c1d" }}>
                  {selectedCount} track{selectedCount !== 1 ? "s" : ""}
                </strong>{" "}
                from <strong style={{ color: "#1a1c1d" }}>{current?.title}</strong>.
              </p>
              <p
                style={{
                  fontSize: "13px",
                  color: "#ff3b30",
                  marginBottom: "28px",
                  lineHeight: 1.5,
                }}
              >
                This action is permanent and cannot be undone. The tracks will be
                removed from this playlist immediately.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "center",
                }}
              >
                <Button
                  size="large"
                  onClick={() => setBulkDeleteModalOpen(false)}
                  disabled={bulkDeleting}
                  style={{
                    borderRadius: "10px",
                    padding: "0 28px",
                    height: "44px",
                    fontWeight: 500,
                  }}
                >
                  Cancel
                </Button>
                <Button
                  danger
                  type="primary"
                  size="large"
                  loading={bulkDeleting}
                  onClick={confirmBulkDelete}
                  style={{
                    borderRadius: "10px",
                    padding: "0 28px",
                    height: "44px",
                    fontWeight: 600,
                  }}
                >
                  {bulkDeleting
                    ? "Removing..."
                    : `Yes, Remove ${selectedCount} Track${selectedCount !== 1 ? "s" : ""}`}
                </Button>
              </div>
            </div>
          </Modal>
        </>
      ) : null}
    </>
  );
};

export default Details;
