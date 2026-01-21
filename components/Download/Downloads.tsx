import { Card, Row, Col, Form, Button, Popconfirm } from "antd";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import React, { useEffect, useState } from "react";
import { DebounceInput } from "react-debounce-input";
import {
  fetchAllDownloads,
  removeDownload,
} from "../../store/services/download";
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setCurrentPage, setLoadingStatus } from "../../store/downloadSlice";
import { InfinitySpin } from "react-loader-spinner";
import { cloneDeep, find } from "lodash";
import dayjs from "dayjs";
import ReactPaginate from "react-paginate";
import TrackPlay from "../SearchTracks/TrackPlay";
import {
  setLicenseTrack,
  setLicenseTrackPopUp,
} from "../../store/downloadSlice";
import LicenseTrack from "./LicenseTrack";

const Downloads = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const licenses = useSelector((state: RootState) => state.licenses);
  const { downloads, tracks, loading, totalRecords, currentPage, limit } =
    useSelector((state: RootState) => state.download);
  const [workingTitles, setWorkingTitles] = useState({});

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

  useEffect(() => {
    if (licenses.downloadLicense && licenses.downloadLicense.items.length > 0) {
      let tempWorkingTitles = cloneDeep(workingTitles);
      tempWorkingTitles[licenses.downloadLicense.items[0].trackInfo.id] = "";
      setWorkingTitles(tempWorkingTitles);
    }
  }, [licenses.downloadLicense]);

  const handlePageClick = (event: { selected: number }) => {
    if (!loading) {
      dispatch(setLoadingStatus(true));
      dispatch(setCurrentPage(event.selected + 1));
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

  const updateTitle = (title: string, id: number) => {
    let tempWorkingTitles = cloneDeep(workingTitles);
    tempWorkingTitles[id] = title;
    setWorkingTitles(tempWorkingTitles);
  };

  const fetchTrackAttr = (trackId: number) => {
    const track = find(tracks, (trac) => {
      return trac.id === trackId;
    });
    return track;
  };

  return (
    <>
      <h2
        style={{
          marginBottom: "7px",
          fontWeight: "500",
          lineHeight: "1.2",
          fontSize: "28px",
        }}
      >
        Downloads
      </h2>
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
                <Th
                  // className="text-center"
                  style={{ textAlign: "center" }}
                >
                  Actions
                </Th>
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
                            updateTitle(event.target.value, download.track)
                          }
                          className="suggestion-input"
                          placeholder="Working Title...."
                          value={workingTitles[download.track]}
                          style={{ width: "90%" }}
                        />
                      </div>
                    </Td>
                    <Td>
                      <Button
                        type="primary"
                        // @ts-ignore
                        loading={licenses.loading}
                        disabled={!workingTitles[download.track]}
                        onClick={() => {
                          dispatch(
                            setLicenseTrack({
                              licenseTrack: download.track,
                              workingTitle: workingTitles[download.track],
                            })
                          );
                          dispatch(setLicenseTrackPopUp(true));
                        }}
                      >
                        License Track
                      </Button>
                    </Td>
                    <Td>{dayjs(download.createdAt).format("MMM Do, YYYY")}</Td>
                    <Td
                      // className="text-center"
                      style={{ textAlign: "center" }}
                    >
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
          <div
            style={{ marginTop: "12px", textAlign: "center" }}
            // className="mt-3 text-center"
          >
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
                forcePage={currentPage - 1}
              />
            )}
          </div>
        </>
      ) : (
        <>
          {!loading && (
            <h4
              style={{
                marginBottom: "7px",
                fontWeight: "500",
                lineHeight: "1.2",
                textAlign: "center",
                fontSize: "21px",
              }}
            >
              No Downloads Avaliable!{" "}
            </h4>
          )}
        </>
      )}
      <LicenseTrack />
    </>
  );
};

export default Downloads;
