import moment from "moment";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/licensesSlice";
import { fetchAllLicenses } from "../../store/services/license";
import AgreementPopup from "./AgreementPopup";
import Downloads from "./Downloads";

const LicenseList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { licenses, loading, totalRecords, currentPage, limit } = useSelector(
    (state: RootState) => state.licenses
  );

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
          page: event.selected + 1,
          limit: limit,
        })
      );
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
                        <a href={license.pdf} target="_blank" rel="noreferrer">
                          License Agreement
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
    </>
  );
};

export default LicenseList;
