import React, { useState } from 'react'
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

const ShareButtons = ({ title, url }: { title: string, url: string }) => {
  return (
    <>
      <EmailShareButton subject="Check out playlist from audiosocket" body={url} url={url} >
        <EmailIcon size={42} />
      </EmailShareButton>
      <FacebookShareButton quote={title} hashtag="audiosocket" url={url}>
        <FacebookIcon size={42} />
      </FacebookShareButton>
      <TwitterShareButton title={title} via="audiosocket" hashtags={['audiosocket']} url={url} >
        <TwitterIcon size={42} />
      </TwitterShareButton>
      <LinkedinShareButton title={title} summary="Playlist from audiosocket." source={window.location.origin} url={url} >
        <LinkedinIcon size={42} />
      </LinkedinShareButton>
      <LineShareButton title={title} url={url}>
        <LineIcon size={42} />
      </LineShareButton>
      <PinterestShareButton description={title} media={url} url={url} >
        <PinterestIcon size={42} />
      </PinterestShareButton>
      <WhatsappShareButton title={title} url={url} >
        <WhatsappIcon size={42} />
      </WhatsappShareButton>
    </>
  )
}

export default ShareButtons;