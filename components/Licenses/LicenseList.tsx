import dayjs from "dayjs";
import React, { useEffect } from "react";
import { Form, Input, Button, Row, Col, DatePicker } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { AppDispatch, RootState } from "../../store";
import {
  setLoadingStatus,
  setCurrentPage,
  setQuery,
} from "../../store/licensesSlice";
import { fetchAllLicenses } from "../../store/services/license";
import AgreementPopup from "./AgreementPopup";
import Downloads from "./Downloads";
import { InfinitySpin } from "react-loader-spinner";
import ReactPaginate from "react-paginate";
import { resetRedirect } from "../../store/cartSlice";
import { isEmpty } from "lodash";
import styles from "../../styles/LicenseList.module.scss";

const LicenseList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { licenses, loading, totalRecords, currentPage, limit, query } =
    useSelector((state: RootState) => state.licenses);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(resetRedirect());
  }, []);

  useEffect(() => {
    if (!loading && user) {
      dispatch(setLoadingStatus(true));
      dispatch(
        fetchAllLicenses({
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
        fetchAllLicenses({
          query: query,
          page: event.selected + 1,
          limit: limit,
        })
      );
      dispatch(setCurrentPage(event.selected + 1));
    }
  };

  const disabledDate = (current: dayjs.Dayjs) => {
    return current && current > dayjs().endOf("day");
  };

  const handleSearch = (values) => {
    let query: { [key: string]: any } = {};
    const trackIDSearch = values.search
      ? isNaN(parseInt(values.search))
        ? values.search
        : parseInt(values.search)
      : 0;
    if (values.search) {
      query.$or = [
        { "items.trackInfo.id": trackIDSearch },
        { "items.trackInfo.title": { $regex: values.search, $options: "i" } },
        { workingTitle: { $regex: values.search, $options: "i" } },
      ];
    }
    if (values.startDate && values.endDate) {
      query.createdAt = {
        $gte: values.startDate.startOf("day").toISOString(),
        $lte: values.endDate.endOf("day").toISOString(),
      };
    } else if (values.startDate) {
      query.createdAt = { $gte: values.startDate.startOf("day").toISOString() };
    } else if (values.endDate) {
      query.createdAt = { $lte: values.endDate.endOf("day").toISOString() };
    }

    dispatch(setQuery(query));
    dispatch(setLoadingStatus(true));
    dispatch(
      fetchAllLicenses({
        query: query,
        page: 1,
        limit: limit,
      })
    );
  };

  const handleClear = () => {
    dispatch(setQuery({}));
    dispatch(setLoadingStatus(true));
    dispatch(
      fetchAllLicenses({
        query: {},
        page: 1,
        limit: limit,
      })
    ).then(() => {
      form.resetFields();
    });
  };

  return (
    <>
      <Form
        form={form}
        layout="inline"
        onFinish={handleSearch}
        // style={{ marginBottom: "20px" }}
        className={styles.licenseSearchForm}
      >
        <Row gutter={16}>
          <Col xs={24} sm={24} md={8} lg={6} className={styles.formColumn}>
            <Form.Item name="search">
              <Input placeholder="Search by track id, title or working title" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={8} lg={5} className={styles.formColumn}>
            <Form.Item name="startDate">
              <DatePicker
                placeholder="Start Purchase Date"
                disabledDate={disabledDate}
                style={{
                  width: "100%",
                  height: "38px",
                  borderColor: "rgba(0, 0, 0, 0.88)",
                  borderRadius: "40px",
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={8} lg={5} className={styles.formColumn}>
            <Form.Item name="endDate">
              <DatePicker
                placeholder="End Purchase Date"
                disabledDate={disabledDate}
                style={{
                  width: "100%",
                  height: "38px",
                  borderColor: "rgba(0, 0, 0, 0.88)",
                  borderRadius: "40px",
                }}
              />
            </Form.Item>
          </Col>
          <Col
            xs={12}
            sm={12}
            md={6}
            lg={3}
            className={`${styles.formColumn} ${styles.textRight}`}
          >
            <Form.Item>
              <Button
                onClick={handleClear}
                className={styles.clearButton}
                type="primary"
                loading={loading}
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.88)",
                  color: "#fff",
                }}
              >
                Clear
              </Button>
            </Form.Item>
          </Col>
          <Col
            xs={12}
            sm={12}
            md={18}
            lg={5}
            className={`${styles.formColumn} ${styles.textRight}`}
          >
            <Form.Item>
              <Button
                className={styles.searchButton}
                type="primary"
                htmlType="submit"
                loading={loading}
              >
                Search
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <Table>
        <Thead>
          <Tr className="licenseTableHead">
            <Th>Title</Th>
            <Th>Work Title</Th>
            <Th>License Agreement</Th>
            <Th>Purchase Date</Th>
            <Th className="textCenter">Download</Th>
          </Tr>
        </Thead>
        <Tbody>
          {licenses.map((license) => {
            return (
              <Tr className="license-row" key={license._id}>
                <Td>
                  {license.items.map((item) => {
                    return (
                      <>
                        {item.trackInfo.title}
                        <br />
                      </>
                    );
                  })}
                </Td>
                <Td>
                  {license.multiple ? (
                    <>
                      {license.items.map((item) => {
                        return (
                          <>
                            {item.workingTitle}
                            <br />
                          </>
                        );
                      })}
                    </>
                  ) : (
                    license.workingTitle
                  )}
                </Td>
                <Td>
                  {license.processing ? (
                    <>Processing...</>
                  ) : (
                    <>
                      {license.multiple ? (
                        <AgreementPopup license={license} />
                      ) : (
                        <a
                          href={license.pdf}
                          target="_blank"
                          rel="noreferrer"
                          className="playArtist"
                          style={{ color: "#000" }}
                        >
                          View Agreement
                        </a>
                      )}
                    </>
                  )}
                </Td>
                <Td>{dayjs(license.createdAt).format("MMM Do, YYYY")}</Td>
                <Td className="textCenter">
                  <Downloads licenseId={license._id} />
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>
      <div className="marginTop textCenter">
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
  );
};

export default LicenseList;
