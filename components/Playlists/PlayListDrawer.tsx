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
import Image from "next/image";
import { cloneDeep, filter, findIndex, uniqBy } from "lodash";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { AppDispatch, RootState } from "../../store";
import {
  setDrawerStatus,
  setLoadingStatus,
  updateItems,
  updateCurrent,
} from "../../store/playListSlice";
import { my, showExisting, update, addTracksToPlaylist } from "../../store/services/playlist";
import NewOrEditForm from "./NewOrEditForm";
import TrackPlay from "../SearchTracks/TrackPlay";
import TrackInfo from "../SearchTracks/TrackInfo";
import closeIcon from "../../images/redesign/close-red-icon.svg"

const PlayListDrawer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [form] = Form.useForm();
  const { drawer, items, existingPlaylists, existing, loading } = useSelector(
    (state: RootState) => {
      return state.playList;
    }
  );
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const [filterPlaylists, setFilterPlaylists] = useState([]);
  const [switcher, setSwitcher] = useState("new");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  useEffect(() => {
    if (!loading && drawer) {
      dispatch(my());
    }
  }, [drawer]);

  useEffect(() => {
    if (!existing) {
      form.resetFields();
      setSelectedPlaylist(null);
    }
  }, [existing]);

  useEffect(() => {
    if (existingPlaylists.length > 0) {
      const tempFilterPlaylist = filter(
        cloneDeep(existingPlaylists),
        (playlist) => {
          // if (playlist.type === "music") {
          return playlist;
          // }
        }
      );
      // @ts-ignore
      setFilterPlaylists(tempFilterPlaylist);
    }
  }, [existingPlaylists]);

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
    const trackIds = items.map(item => item.id);
    dispatch(addTracksToPlaylist({
      playlistId: values.existing,
      trackIds: trackIds
    })).finally(() => {
      dispatch(setLoadingStatus(false));
      dispatch(setDrawerStatus(false));
      dispatch(updateItems([]));
    });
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
    dispatch(showExisting(playlistId));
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
      className="custom-drawer"
    >
      <div style={{ textAlign: "center", marginBottom: "15px" }}>
        <Radio.Group
          // @ts-ignore
          options={options}
          value={switcher}
          onChange={NewOrExisting}
          optionType="button"
          buttonStyle="solid"
          size="large"
          className="options-buttons"
        />
      </div>

      {switcher === "existing" ? (
        <>
          <Form
            form={form}
            name="existingPlaylist"
            layout="vertical"
            onFinish={onExistingFinish}
            onFinishFailed={onExistingFinishFailed}
            autoComplete="off"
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
                options={filterPlaylists.map((playlist) => {
                  // @ts-ignore
                  return { label: playlist.title, value: playlist._id };
                })}
                onChange={(value) => setSelectedPlaylist(value)}
                disabled={existingPlaylists.length === 0}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: "0px" }}>
              {/* @ts-ignore */}
              <Button
                type="primary"
                htmlType="submit"
                className="pop-up-submit"
                size="middle"
                disabled={loading || existingPlaylists.length === 0 || !selectedPlaylist}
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
                          <span>
                            <Image
                              src={closeIcon}
                              alt="closeIcon"
                              width={24}
                              onClick={() => removeItem(track.id)}
                              style={{ cursor: "pointer" }}
                            />
                          </span>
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
      {/* {existing && switcher === "existing" && (
        <>
          <hr />
          <h4>Track&#39;s ({existing.trackItems.length})</h4>
          <hr />
          {existing.trackItems.map((track) => (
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
      )} */}
    </Drawer>
  );
};

export default PlayListDrawer;
