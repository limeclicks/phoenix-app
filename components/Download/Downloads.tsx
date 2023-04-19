import { Card, Row, Col, Form, Button, Popconfirm } from "antd";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import React, { useEffect } from "react";
import { DebounceInput } from "react-debounce-input";
import {
  fetchAllDownloads,
  removeDownload,
  updateDownload,
} from "../../store/services/download";
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/downloadSlice";
import { InfinitySpin } from "react-loader-spinner";
import { find } from "lodash";
import moment from "moment";
import TrackPlay from "../SearchTracks/TrackPlay";
import ReactPaginate from "react-paginate";

const Downloads = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { downloads, tracks, loading, totalRecords, currentPage, limit } =
    useSelector((state: RootState) => state.download);

  useEffect(() => {
    if (!loading && user) {
      dispatch(setLoadingStatus(true));
      dispatch(
        fetchAllDownloads({
          page: currentPage,
          limit: limit,
        })
      );
    }
  }, [user]);

  const handlePageClick = (event: { selected: number }) => {
    if (!loading) {
      dispatch(setLoadingStatus(true));
      dispatch(
        fetchAllDownloads({
          page: event.selected + 1,
          limit: limit,
        })
      );
    }
  };

  const remove = (id: string) => {
    dispatch(removeDownload({ id: id }));
  };

  const updateTitle = (title: string, id: string) => {
    dispatch(updateDownload({ id: id, title: title }));
  };

  const fetchTrackAttr = (trackId: number) => {
    const track = find(tracks, (trac) => {
      return trac.id === trackId;
    });
    return track;
  };

  return (
    <>
      <h2>Downloads</h2>

      {loading && (
        <Row gutter={12}>
          <Col lg={6} md={8} sm={12} xs={24}>
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24}>
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24}>
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24}>
            <Card loading={true}></Card>
          </Col>
        </Row>
      )}

      {!loading && downloads.length > 0 ? (
        <>
          <p>
            If you need to License tracks that you downloaded, please add the
            name of your Work and click “License Track”.
          </p>
          <Table style={{ width: "100%" }}>
            <Thead>
              <Tr className="licenseTableHead">
                <Th>Track</Th>
                <Th>Working Title</Th>
                <Th>License</Th>
                <Th>Download Date</Th>
                <Th className="text-center">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {downloads.map((download) => {
                return (
                  <Tr className="license-row" key={download._id}>
                    <Td>
                      <TrackPlay
                        // @ts-ignore
                        music={fetchTrackAttr(download.track)}
                      />
                    </Td>
                    <Td>
                      <div
                        className="auto-suggest-drop-down"
                        style={{ margin: "0px" }}
                      >
                        <DebounceInput
                          minLength={2}
                          debounceTimeout={300}
                          onChange={(event) =>
                            updateTitle(event.target.value, download._id)
                          }
                          className="suggestion-input"
                          placeholder="Working Title...."
                          value={download.title}
                          style={{ width: '75%' }}
                        />
                      </div>
                    </Td>
                    <Td>
                      <Button
                        type="primary"
                        // @ts-ignore
                        loading={false}
                        disabled={true}
                      >
                        License Track
                      </Button>
                    </Td>
                    <Td>{moment(download.createdAt).format("MMM Do, YYYY")}</Td>

                    <Td>
                      <Popconfirm
                        placement="topLeft"
                        title="Are you sure to delete ?"
                        // @ts-ignore
                        description="Delete the task"
                        onConfirm={() => remove(download._id)}
                        okText="Remove"
                        okButtonProps={{ danger: true }}
                        cancelText="Cancel"
                      >
                        <FaTrashAlt
                          color="darkred"
                          size={22}
                          style={{ cursor: "pointer" }}
                        />
                      </Popconfirm>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>

          {/* <Row gutter={12} className="download-container">
            {downloads.map((download) => {
              return (
                <Col lg={6} md={8} sm={12} xs={24} key={download._id}>
                  <Card
                    title={moment(download.createdAt).format("MMM Do, YYYY")}
                    hoverable
                    className="mb-3"
                  >
                    <div className="download-track-play mb-3">
                      <TrackPlay
                        // @ts-ignore
                        music={fetchTrackAttr(download.track)}
                      />
                    </div>
                    <div
                      className="download-card-attr"
                      style={{ border: "none", marginBottom: "6px" }}
                    >
                      <div
                        className="auto-suggest-drop-down"
                        style={{ margin: "0px" }}
                      >
                        <DebounceInput
                          minLength={2}
                          debounceTimeout={300}
                          onChange={(event) =>
                            updateTitle(event.target.value, download._id)
                          }
                          className="suggestion-input"
                          placeholder="Working Title...."
                          value={download.title}
                        />
                      </div>
                    </div>
 
                  </Card>
                </Col>
              );
            })}
          </Row> */}
          <div className="mt-3 text-center">
            {loading ? (
              <InfinitySpin width="200" color="#C1D72E" />
            ) : (
              <ReactPaginate
                nextLabel="next"
                previousLabel="prev"
                marginPagesDisplayed={2}
                pageRangeDisplayed={3}
                breakClassName={"break-me"}
                pageCount={Math.ceil(totalRecords / limit)}
                onPageChange={handlePageClick}
                containerClassName={"pagination"}
                activeClassName={"active"}
              />
            )}
          </div>
        </>
      ) : (
        <>
          {!loading && (
            <h4 className="text-center">No Downloads Avaliable! </h4>
          )}
        </>
      )}
    </>
  );
};

export default Downloads;
