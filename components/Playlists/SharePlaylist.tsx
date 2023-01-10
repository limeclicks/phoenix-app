import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { useRouter } from 'next/router';
import { Button, Modal, Input } from 'antd'
import {
  EmailShareButton,
  EmailIcon,
  WhatsappShareButton,
  WhatsappIcon,
  FacebookIcon,
  FacebookShareButton,
  PinterestIcon,
  PinterestShareButton,
  LinkedinShareButton,
  LineIcon,
  LinkedinIcon,
  LineShareButton,
  TwitterShareButton,
  TwitterIcon,
} from "react-share";
import { FaShare } from 'react-icons/fa'

const SharePlaylist = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { current } = useSelector((state: RootState) => { return state.playList })
  const router = useRouter()
  const { Search } = Input

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    navigator.clipboard.writeText(`${window.location.origin}${router.asPath}`)
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button className='btn btnMainLarge' onClick={showModal} >
        <FaShare /> Share
      </Button>
      <Modal title="Share" open={isModalOpen} onCancel={handleCancel} footer={null} >
        {current && <>
          <Search
            value={`${window.location.origin}${router.asPath}`}
            enterButton="Copy"
            size="large"
            onSearch={handleOk}

          />
          <br />
          <br />
          <h5 style={{ textAlign: 'center' }} >Share Via</h5>
          <div style={{ textAlign: 'center' }}>
            <EmailShareButton subject="Check out playlist from audiosocket" body={`${window.location.origin}${router.asPath}`} url={`${window.location.origin}${router.asPath}`} >
              <EmailIcon size={42} />
            </EmailShareButton>
            <FacebookShareButton quote={current.title} hashtag="audiosocket" url={`${window.location.origin}${router.asPath}`}>
              <FacebookIcon size={42} />
            </FacebookShareButton>
            <TwitterShareButton title={current.title} via="audiosocket" hashtags={['audiosocket']} url={`${window.location.origin}${router.asPath}`} >
              <TwitterIcon size={42} />
            </TwitterShareButton>
            <LinkedinShareButton title={current.title} summary="Playlist from audiosocket." source={window.location.origin} url={`${window.location.origin}${router.asPath}`} >
              <LinkedinIcon size={42} />
            </LinkedinShareButton>
            <LineShareButton title={current.title} url={`${window.location.origin}${router.asPath}`}>
              <LineIcon size={42} />
            </LineShareButton>
            <PinterestShareButton description={current.title} media={`${window.location.origin}${router.asPath}`} url={`${window.location.origin}${router.asPath}`} >
              <PinterestIcon size={42} />
            </PinterestShareButton>
            <WhatsappShareButton title={current.title} url={`${window.location.origin}${router.asPath}`} >
              <WhatsappIcon size={42} />
            </WhatsappShareButton>
          </div>
        </>}
      </Modal>
    </>
  );
}

export default SharePlaylist