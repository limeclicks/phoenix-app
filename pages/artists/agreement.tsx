import React from 'react';
import { Button, Col, ConfigProvider, Layout, Menu, Row } from 'antd';
import type { MenuProps } from 'antd';
import ArtistAgreement from '../../components/Artists/Agreement';
import ArtistLayout from '../../components/Artists/layout/ArtistLayout';
import { useDispatch } from 'react-redux';
import { updateAgreementStatus } from '../../store/services/artist';
import ConditionallyRender from '../../components/General/ConditionallyRender';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useRouter } from 'next/router';
import { DownloadOutlined } from '@ant-design/icons';
import { downloadAgreement } from '../../store/services/download';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Agreement = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  const changeAgreementStatus = (status: string) => {
    // @ts-ignore
    dispatch(updateAgreementStatus({ status, onSuccess }));
  }

  const onSuccess = () => {
    router.push('/artists/profile');
  }

  const handleDownload = () => {
    // const body = {
    //   content: user?.agreement
    // }
    //@ts-ignore
    // dispatch(downloadAgreement(body));
    const agreementElement = document.getElementById('agreement-content') as HTMLElement;
    html2canvas(agreementElement)
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
        pdf.addImage(imgData, 'JPEG', 0, 0);
        // pdf.output('dataurlnewwindow');
        pdf.save("download.pdf");
      })
    ;
  }

  return (
      <ArtistLayout step={0} page='agreement'>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '22%', backgroundColor: 'white', padding: 30, overflow: 'scroll', alignSelf: 'center', marginTop: 40 }}>
          <div style={{ display: 'flex', alignSelf: 'flex-end'}}>
            <Button onClick={handleDownload} size='large' type='primary' icon={<DownloadOutlined />}> 
              Download
            </Button>
          </div>
          <ArtistAgreement />
        </div>
        <ConditionallyRender condition={!user?.artistStep}>
          <div className="mt-5 mb-5">
            <Row justify={'center'}>
              <Col>
                <Button onClick={() => changeAgreementStatus('declined')} type="primary" style={{ backgroundColor: 'transparent', borderWidth: 1, borderColor: 'black'}}>
                  Decline
                </Button>
              </Col>
              <Col>
                <Button style={{ marginLeft: 20 }} type="primary" onClick={() => changeAgreementStatus('accepted')}>
                  Accept
                </Button>
              </Col>
            </Row>
          </div>
        </ConditionallyRender>
      </ArtistLayout>

  )
};

export default Agreement;