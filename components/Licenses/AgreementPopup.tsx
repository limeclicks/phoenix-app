import React, { useState } from 'react';
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import { Modal, Button } from 'antd';

const AgreementPopup = ({ license }: { license: any }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = (event) => {
    event.preventDefault();
    setIsModalOpen(true);
  }

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <a href='#.' onClick={(event) => handleOpen(event)} >License Agreement</a>
      <Modal title="Download Licenses" className='download-modal-pop-up' open={isModalOpen} footer={false} onCancel={handleCancel} maskClosable={false} width={650} >
        <Table>
          <Thead>
            <Tr className='licenseTableHead' >
              <Th>Title</Th>
              <Th>Work Title</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {license.items.map((item) => {
              return <Tr className='license-row' key={`AgreementPopup${item.trackInfo.id}}`} >
                <Td>{`${item.trackInfo.title} (#${item.trackInfo.id})`}</Td>
                <Td>{item.workingTitle}</Td>
                <Td>
                  <a href={item.pdf} target='_blank' rel="noreferrer" >License Agreement</a>
                </Td>
              </Tr>
            })}
          </Tbody>
        </Table>
      </Modal>
    </>

  )
}

export default AgreementPopup



{/* <Row>
            <Col className='download-track-play' span={12} >
              {item.}
            </Col>
            <Col span={12} style={{ textAlign: 'right' }} >
              {track?.mp3File && <Button onClick={() => downloadRequest('mp3')} type='primary' className='mb-3' loading={loading} >Download MP3</Button>}
          {track?.wavFile && <Button onClick={() => downloadRequest('wav')} type='primary' loading={loading} >Download Wav</Button>}
            </Col>
          </Row> */}