import { Card, Row, Col, Form, Button, Popconfirm } from 'antd';
import React, { useEffect } from 'react';
import { DebounceInput } from 'react-debounce-input';
import { fetchAllDownloads, removeDownload, updateDownload } from '../../store/services/download';
import { FaTrashAlt } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { setLoadingStatus } from '../../store/downloadSlice';
import { find } from 'lodash';
import moment from 'moment';

const Downloads = ({ }) => {
  const dispatch = useDispatch<AppDispatch>()
  const { downloads, tracks, loading } = useSelector((state: RootState) => state.download);

  useEffect(() => {
    if (!loading) {
      dispatch(setLoadingStatus(true))
      dispatch(fetchAllDownloads())
    }
  }, [])

  const remove = (id: string) => {
    dispatch(removeDownload({ id: id }))
  }

  const updateTitle = (title: string, id: string) => {
    dispatch(updateDownload({ id: id, title: title }))
  }

  const fetchTrackAttr = (trackId: number, attr: string) => {
    const track = find(tracks, (trac) => { return trac.id === trackId })
    return track ? track[attr] : ''
  }

  return (
    <>
      <h2>Downloads</h2>

      {loading &&
        <Row gutter={12} >
          <Col lg={6} md={8} sm={12} xs={24} >
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24} >
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24} >
            <Card loading={true}></Card>
          </Col>
          <Col lg={6} md={8} sm={12} xs={24} >
            <Card loading={true}></Card>
          </Col>

        </Row>
      }

      {!loading && downloads.length > 0 ?
        <>
          <p>If you need to License tracks that you downloaded, please add the name of your Work and click “License Track”.</p>
          {downloads.map((download) => {
            return (
              <Row gutter={12} >
                <Col lg={6} md={8} sm={12} xs={24} >
                  <Card title={`#${fetchTrackAttr(download.track, 'id')}`} hoverable extra={
                    <Popconfirm
                      placement="topLeft"
                      title="Are you sure to delete ?"
                      description='Delete the task'
                      onConfirm={() => remove(download._id)}
                      okText="Remove"
                      okButtonProps={{ danger: true }}
                      cancelText="Cancel"
                    >
                      <FaTrashAlt color='darkred' size={22} style={{ cursor: 'pointer' }} />
                    </Popconfirm>
                  } className='mb-3' >
                    <div className="download-card-attr" >
                      <h6>Title:</h6>
                      <span>{fetchTrackAttr(download.track, 'title')}</span>
                    </div>

                    <div className="download-card-attr" >
                      <h6>Artist:</h6>
                      <span>{fetchTrackAttr(download.track, 'artist')}</span>
                    </div>

                    <div className="download-card-attr" >
                      <h6>Download Date:</h6>
                      <span>{moment(download.createdAt).format("MMMM Do, YYYY")}</span>
                    </div>

                    <div className="download-card-attr" style={{ border: 'none', marginBottom: '6px' }} >
                      <div className='auto-suggest-drop-down' style={{ margin: '0px' }} >
                        <DebounceInput
                          minLength={2}
                          debounceTimeout={300}
                          onChange={(event) => updateTitle(event.target.value, download._id)}
                          className='suggestion-input'
                          placeholder='Working Title....'
                          value={download.title}
                        />
                      </div>
                    </div>
                    <Button
                      type='primary'
                      className='upload-track-btn w-100'
                      // @ts-ignore
                      loading={false}
                      disabled={true}>
                      License Track
                    </Button>

                  </Card>
                </Col>
              </Row>
            )
          })}

        </>
        : <>{!loading && <h4 className='text-center' >No Downloads Avaliable! </h4>}</>
      }



    </>
  )
}

export default Downloads;

