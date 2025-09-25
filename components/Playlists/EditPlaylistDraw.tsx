import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Drawer, Row } from "antd";
import { AppDispatch, RootState } from "../../store";
import {
  setDrawerStatus,
  setEditDrawerStatus,
  updateCurrent,
} from "../../store/playListSlice";
import dynamic from "next/dynamic";
import TrackPlay from "../SearchTracks/TrackPlay";
import TrackInfo from "../SearchTracks/TrackInfo";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { BiMove } from "react-icons/bi";
import { FaTrashAlt } from "react-icons/fa";
import { cloneDeep, findIndex } from "lodash";
const NewOrEditForm = dynamic(() => import("./NewOrEditForm"), {
  ssr: false,
});

const EditPlaylistDraw = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { editDrawer, current, canEdit } = useSelector((state: RootState) => {
    return state.playList;
  });

  const onClose = () => {
    dispatch(setEditDrawerStatus(false));
  };

  // function handleOnDragEnd(result) {
  //   if (result.destination) {
  //     let clonedCurrent = cloneDeep(current);
  //     const swapItem = clonedCurrent.trackItems.splice(
  //       result.source.index,
  //       1
  //     )[0];
  //     clonedCurrent.trackItems.splice(result.destination.index, 0, swapItem);
  //     dispatch(updateCurrent(clonedCurrent));
  //   }
  // }

  // const removeItem = (removeTtemId: number) => {
  //   let clonedCurrent = cloneDeep(current);
  //   const removeIndex = findIndex(clonedCurrent.trackItems, (item) => {
  //     // @ts-ignore
  //     return item.id === removeTtemId;
  //   });
  //   clonedCurrent.trackItems.splice(removeIndex, 1);
  //   dispatch(updateCurrent(clonedCurrent));
  // };

  return (
    <Drawer
      title={`Edit ${current.title}`}
      placement="right"
      onClose={onClose}
      // @ts-ignore
      open={editDrawer}
      mask={false}
    >
      <NewOrEditForm edit={true} />
      <hr />
      {/* <h4>Track&#39;s ({current.trackItems.length})</h4>
      <hr /> */}
      {/* <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="tracks">
          {(provided) => (
            <ul
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="p-0"
            >
              {current.trackItems.map((track, index) => (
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
                        <Col span={16}>
                          <TrackPlay
                            music={track}
                            key={`playlist-${track.id}`}
                            showCheckbox={false}
                            wrapTitle={true}
                            showMoveBtn={canEdit}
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
      </DragDropContext> */}
    </Drawer>
  );
};

export default EditPlaylistDraw;
