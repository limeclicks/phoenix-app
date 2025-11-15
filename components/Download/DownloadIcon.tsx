import { notification, Modal } from "antd";
import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { ITrack } from "../../store/tracksSlice";
import AuthRequired from "../Auth/AuthRequired";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, store } from "../../store";
import { setPopupStatus, setTrack } from "../../store/downloadSlice";
import { setCurrentTrack, setDrawerStatus } from "../../store/checkoutSlice";

const DownloadIcon = ({ track }: { track: ITrack }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });
  const { store } = useSelector((state: RootState) => {
    return state.stores;
  });
  const [api, contextHolder] = notification.useNotification();

  const openPopup = () => {
    if (store?.name === 'synchits' && !track.collections?.includes('synchits')) {
      Modal.error({
        title: "Oops!",
        content: (
          <div>
            This track is not available for download. <a href='mailto:storefront@audiosocket.com' style={{color: '#000', fontWeight: 'bold'}} >storefront@audiosocket.com</a>. <br/> Thank you!
          </div>
        ),
        okText: "Close",
      });
      return true;
    }
    // store?.primary && !(user.stripeSubscriptionStatus === 'active')
    if (user && !user.canDownload) {
      dispatch(setCurrentTrack(track));
      dispatch(setDrawerStatus(true));
      return true;
    }

    if (user && user.canDownload) {
      dispatch(setPopupStatus(true));
      dispatch(setTrack(track));

    } else {
      if (store && !store.primary) {
        Modal.error({
          title: "Oops!",
          content: (
            <div>
              It doesn&apos;t look like you have permission to download tracks. To download, you need to have an active subscription or a professional account. If you have one and still cannot download, please contact <a href='mailto:storefront@audiosocket.com' style={{color: '#000', fontWeight: 'bold'}} >storefront@audiosocket.com</a>. <br/> Thank you!
            </div>
          ),
          okText: "Close",
        });
      } else {
        dispatch(setCurrentTrack(track));
        dispatch(setDrawerStatus(true));
      }
    }
  };

  return (
    <AuthRequired action={openPopup}>
      {contextHolder}
      <OverlayTrigger overlay={<Tooltip>Download Track</Tooltip>}>
        <a>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22.743"
            height="21.503"
            viewBox="0 0 22.743 21.503"
          >
            <g id="icon-download" transform="translate(0.5 21.003) rotate(-90)">
              <path
                id="Shape_111"
                data-name="Shape 111"
                d="M11.589,4.254V.945A.92.92,0,0,0,10.7,0H.891A.92.92,0,0,0,0,.945V20.8a.92.92,0,0,0,.891.945H10.7a.92.92,0,0,0,.891-.945V17.489"
                fill="#fff"
                stroke="#6e7377"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
              />
              <path
                id="Shape_112"
                data-name="Shape 112"
                d="M0,0H16.937"
                transform="translate(3.566 10.872)"
                fill="none"
                stroke="#6e7377"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
              />
              <path
                id="Shape_113"
                data-name="Shape 113"
                d="M4.457,0,0,4.727,4.457,9.454"
                transform="translate(3.566 6.145)"
                fill="none"
                stroke="#6e7377"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
              />
            </g>
          </svg>
        </a>
      </OverlayTrigger>
    </AuthRequired>
  );
};

export default DownloadIcon;
