import moment from "moment";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus, setCurrentPage } from "../../store/licensesSlice";
import { fetchAllLicenses } from "../../store/services/license";
import AgreementPopup from "./AgreementPopup";
import Downloads from "./Downloads";
import { InfinitySpin } from "react-loader-spinner";
import ReactPaginate from "react-paginate";
import { resetRedirect } from "../../store/cartSlice";

const LicenseList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { licenses, loading, totalRecords, currentPage, limit } = useSelector(
    (state: RootState) => state.licenses
  );

  useEffect(() => {
    dispatch(resetRedirect());
  }, []);

  useEffect(() => {
    if (!loading && user) {
      dispatch(setLoadingStatus(true));
      dispatch(
        fetchAllLicenses({
          page: currentPage,
          limit: limit
        })
      );
    }
  }, [user]);

  const handlePageClick = (event: { selected: number }) => {
    if (!loading) {
      dispatch(setLoadingStatus(true));
      dispatch(
        fetchAllLicenses({
          page: event.selected + 1,
          limit: limit
        })
      );
      dispatch(setCurrentPage(event.selected + 1));
    }
  };

  return (
    <>
      <Table>
        <Thead>
          <Tr className="licenseTableHead">
            <Th>Title</Th>
            <Th>Work Title</Th>
            <Th>License Agreement</Th>
            {/* <Th>Purchase Receipt</Th> */}
            <Th>Purchase Date</Th>
            <Th className="text-center">Download</Th>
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
                <Td>{moment(license.createdAt).format("MMM Do, YYYY")}</Td>
                <Td className="text-center">
                  <Downloads licenseId={license._id} />
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>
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
            forcePage={currentPage - 1}
          />
        )}
      </div>
    </>
  );
};

export default LicenseList;
