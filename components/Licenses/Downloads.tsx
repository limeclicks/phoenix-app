import React, { useEffect, useState } from "react";
import { Modal, Button } from "antd";
import { BsDownload } from "react-icons/bs";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { emptyLicense } from "../../store/licensesSlice";
import { fetchLicense } from "../../store/services/license";
import { ThreeCircles } from "react-loader-spinner";

const Downloads = ({ licenseId }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { license } = useSelector((state: RootState) => state.licenses);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      dispatch(fetchLicense(licenseId));
    }
  }, [isModalOpen]);

  const handleCancel = () => {
    dispatch(emptyLicense());
    setIsModalOpen(false);
  };

  const downloadFile = (downloadLink) => {
    const link = document.createElement("a");
    link.href = downloadLink;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <BsDownload size={16} onClick={() => setIsModalOpen(true)} />
      <Modal
        className="download-modal-pop-up"
        title={`Download Track(s)`}
        open={isModalOpen}
        footer={false}
        onCancel={handleCancel}
        maskClosable={false}
        width={750}
      >
        <Table>
          <Thead>
            <Tr className="licenseTableHead">
              <Th>ID</Th>
              <Th>Title</Th>
              <Th>Artist</Th>
              <Th>Mp3</Th>
              <Th>Wav</Th>
            </Tr>
          </Thead>
          <Tbody>
            {license ? (
              license.map((item) => {
                return (
                  <Tr className="license-row" key={`AgreementPopup${item.id}}`}>
                    <Td>{item.id}</Td>
                    <Td>{item.title}</Td>
                    <Td>{item.artist}</Td>
                    <Td>
                      {item.downloadMp3 ? (
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => downloadFile(item.downloadMp3)}
                        >
                          Download
                        </Button>
                      ) : (
                        "N/A"
                      )}
                    </Td>
                    <Td>
                      {item.downloadWav ? (
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => downloadFile(item.downloadWav)}
                        >
                          Download
                        </Button>
                      ) : (
                        "N/A"
                      )}
                    </Td>
                  </Tr>
                );
              })
            ) : (
              <ThreeCircles
                height="100"
                width="100"
                color="#C1D72E"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
                ariaLabel="three-circles-rotating"
                outerCircleColor=""
                innerCircleColor=""
                middleCircleColor=""
              />
            )}
          </Tbody>
        </Table>
      </Modal>
    </>
  );
};

export default Downloads;
