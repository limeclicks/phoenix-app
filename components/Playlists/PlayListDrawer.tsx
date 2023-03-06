import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Col,
  Drawer,
  Row,
  Select,
  Button,
  Radio,
  RadioChangeEvent,
  Form,
} from "antd";
import { FaTrashAlt } from "react-icons/fa";
import { cloneDeep, filter, findIndex, uniqBy } from "lodash";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { AppDispatch, RootState } from "../../store";
import {
  setDrawerStatus,
  setLoadingStatus,
  updateItems,
  updateCurrent,
} from "../../store/playListSlice";
import { my, show, update } from "../../store/services/playlist";
import NewOrEditForm from "./NewOrEditForm";
import TrackPlay from "../SearchTracks/TrackPlay";
import TrackInfo from "../SearchTracks/TrackInfo";

const PlayListDrawer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { drawer, items, playlists, current, loading, refresh } = useSelector(
    (state: RootState) => {
      return state.playList;
    }
  );
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const [filterPlaylists, setFilterPlaylists] = useState([]);
  const [switcher, setSwitcher] = useState("new");

  useEffect(() => {
    if (!loading && refresh) {
      dispatch(my());
    }
  }, [refresh]);

  useEffect(() => {
    if (playlists.length > 0) {
      const tempFilterPlaylist = filter(cloneDeep(playlists), (playlist) => {
        if (playlist.type === "music") {
          return playlist;
        }
      });
      // @ts-ignore
      setFilterPlaylists(tempFilterPlaylist);
    }
  }, [playlists]);

  const options = [
    { label: "Add to Existing", value: "existing", disabled: loading },
    { label: "Create New", value: "new", disabled: loading },
  ];

  const onClose = () => {
    dispatch(setDrawerStatus(false));
    dispatch(updateItems([]));
  };

  const NewOrExisting = ({ target: { value } }: RadioChangeEvent) => {
    setSwitcher(value);
  };

  const onExistingFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    let tempItems = cloneDeep(items);
    let existingItems = cloneDeep(current.trackItems);
    existingItems = existingItems.concat(tempItems);
    // @ts-ignore
    existingItems = uniqBy(existingItems, (item) => {
      return item.id;
    });
    existingItems = existingItems.map((track, index) => {
      return { item: track.id, order: index + 1 };
    });
    dispatch(update({ id: values.existing, trackItems: existingItems }));
  };

  const onExistingFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const removeItem = (removeTtemId: number) => {
    let clonedItems = cloneDeep(items);
    const removeIndex = findIndex(clonedItems, (item) => {
      return item.id === removeTtemId;
    });
    clonedItems.splice(removeIndex, 1);
    dispatch(updateItems(clonedItems));
  };

  const loadPlaylist = (playlistId: string) => {
    dispatch(setLoadingStatus(true));
    dispatch(show(playlistId));
  };

  function handleOnDragEnd(result) {
    if (result.destination) {
      const tempItems = cloneDeep(items);
      const swapItem = tempItems.splice(result.source.index, 1)[0];
      tempItems.splice(result.destination.index, 0, swapItem);
      dispatch(updateItems(tempItems));
    }
  }

  return (
    <Drawer
      title="Add to Playlist"
      placement="right"
      onClose={onClose}
      // @ts-ignore
      open={drawer}
      mask={false}
    >
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <Radio.Group
          // @ts-ignore
          options={options}
          value={switcher}
          onChange={NewOrExisting}
          optionType="button"
          buttonStyle="solid"
          size="large"
        />
      </div>

      {switcher === "existing" ? (
        <>
          <Form
            name="existingPlaylist"
            layout="vertical"
            onFinish={onExistingFinish}
            onFinishFailed={onExistingFinishFailed}
            autoComplete="off"
            initialValues={{
              existing: current && current._id,
            }}
          >
            <Form.Item
              name="existing"
              label="Select playlist"
              style={{ marginTop: "0px", marginBottom: "10px" }}
              rules={[
                {
                  required: true,
                  message: "Please select playlist!",
                },
              ]}
              hasFeedback
            >
              <Select
                showSearch
                placeholder="Select a playlist"
                optionFilterProp="children"
                className="w-100"
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                // @ts-ignore
                options={filterPlaylists.map((playlist) => {
                  return { label: playlist.title, value: playlist._id };
                })}
                onChange={loadPlaylist}
                disabled={playlists.length === 0}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: "0px" }}>
              {/* @ts-ignore */}
              <Button
                type="primary"
                htmlType="submit"
                className="pop-up-submit"
                size="middle"
                disabled={loading || playlists.length === 0}
              >
                Add {items.length} Track(s)
              </Button>
            </Form.Item>
          </Form>
        </>
      ) : (
        <NewOrEditForm />
      )}
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="tracks">
          {(provided) => (
            <ul
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="p-0"
            >
              {items.map((track, index) => (
                <Draggable
                  key={track._id}
                  draggableId={track._id}
                  index={index}
                >
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <hr style={{ margin: "10px 0px" }} />
                      <Row className="minTrackRow">
                        <Col span={18}>
                          <TrackPlay
                            music={track}
                            key={`playlist-${track.id}`}
                            showCheckbox={false}
                            wrapTitle={true}
                            showMoveBtn={true}
                          />
                        </Col>
                        <Col span={3}>
                          <TrackInfo track={track} />
                        </Col>
                        <Col span={3} style={{ paddingTop: "4px" }}>
                          <FaTrashAlt
                            color="darkred"
                            size={22}
                            onClick={() => removeItem(track.id)}
                            style={{ cursor: "pointer" }}
                          />
                        </Col>
                      </Row>
                    </li>
                  )}
                </Draggable>
              ))}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
      {current && switcher === "existing" && (
        <>
          <hr />
          <h4>Track&#39;s ({current.trackItems.length})</h4>
          <hr />
          {current.trackItems.map((track) => (
            <>
              <Row className="minTrackRow">
                <Col span={20}>
                  <TrackPlay
                    music={track}
                    key={`playlist-${track.id}`}
                    showCheckbox={false}
                    wrapTitle={true}
                  />
                </Col>
                <Col span={4}>
                  <TrackInfo track={track} />
                </Col>
              </Row>
              <hr />
            </>
          ))}
        </>
      )}
    </Drawer>
  );
};

export default PlayListDrawer;
