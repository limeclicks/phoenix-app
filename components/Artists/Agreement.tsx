import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import ConditionallyRender from '../General/ConditionallyRender';
import { Button, Col, Row } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import html2pdf from 'html2pdf.js';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { updateAgreementStatus } from '../../store/services/artist';

const Agreement = () => {
  const [isMobileView, setIsMobileView] = useState(false);
  const router = useRouter();
  const user = useSelector((state: RootState)=> state.auth.user);
  const agreement = user?.agreement;
  const dispatch = useDispatch();

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const changeAgreementStatus = (status: string) => {
    // @ts-ignore
    dispatch(updateAgreementStatus({ status, onSuccess }));
  }

  const onSuccess = () => {
    router.push('/artists/profile');
  }

  const handleDownload = () => {
    const element = document.getElementById('agreement-content');
    
    html2pdf()
    .set({
      margin: [0,0,12,0],
      pagebreak: {mode: 'css'}
    })
    .from(element)
    .save('your-file-name.pdf');
  }

    return (
      <>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '22%', backgroundColor: 'white', padding: isMobileView ? 10 : 30, overflow: 'scroll', alignSelf: 'center', marginTop: 40 }}>
          <div style={{ display: 'flex', alignSelf: 'flex-end'}}>
            <Button onClick={handleDownload} size='large' type='primary' icon={<DownloadOutlined />}> 
              Download
            </Button>
          </div>
          <ConditionallyRender condition={!!agreement}>
            <div id="agreement-content" dangerouslySetInnerHTML={{__html: agreement as string }} className={`mt-5 ${isMobileView ? 'px-1' : 'px-5'}`}></div>
          </ConditionallyRender>
        </div>
        <ConditionallyRender condition={!user?.artistStep}>
          <div className="mt-5 mb-5">
            <Row justify={'center'} align={'middle'} gutter={12}>
              <Col xs={12} sm={6}>
                <Button onClick={() => changeAgreementStatus('declined')} type="primary" style={{ backgroundColor: 'transparent', borderWidth: 1, borderColor: 'black', color: 'black', width: '100%'}}>
                  Decline
                </Button>
              </Col>
              <Col xs={12} sm={6}>
                <Button type="primary" onClick={() => changeAgreementStatus('accepted')} style={{ width: '100%'}}>
                  Accept
                </Button>
              </Col>
            </Row>
          </div>
        </ConditionallyRender>
      </>
    )
  }

export default Agreement;