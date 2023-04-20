import React, { useEffect, useState } from "react";
import { Modal, Radio, Card, Row, Col, Button, Popconfirm } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, store } from "../../store";
import {
  setLicenseTrack,
  setLicenseTrackPopUp,
} from "../../store/downloadSlice";
import { createLicense } from "../../store/services/license";
import { setLoadingStatus } from "../../store/licensesSlice";
import { find } from "lodash";

const LicenseTrack = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { store } = useSelector((state: RootState) => state.stores);
  const { licenseTrack, licenseTrackPopUp, workingTitle, tracks } = useSelector(
    (state: RootState) => state.download
  );
  const [selectLicense, setSelectLicense] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user && store && store.licensingType === "subs") {
      // @ts-ignore
      setSelectLicense(store.licenses[0]);
    }
  }, [user, store]);

  useEffect(() => {
    if (licenseTrackPopUp) {
      openSinglePopUp();
    } else {
      setIsModalOpen(false);
    }
  }, [licenseTrackPopUp]);

  const licenseSelected = (license) => {
    if (store) {
      const licensed = find(store.licenses, (lic) => {
        return lic.id === license.target.value;
      });
      if (licensed) {
        // @ts-ignore
        setSelectLicense(licensed);
      }
    }
  };

  const openSinglePopUp = () => {
    if (user) {
      if (store && store.licensingType === "single") {
        setIsModalOpen(true);
      } else {
        // @ts-ignore
        trackLicense();
      }
    }
  };

  const trackLicense = () => {
    const track = tracks.find((track) => {
      return track.id === licenseTrack;
    });

    if (!track) {
      console.error("Track not found");
      return;
    }
    let payload = {
      items: [
        {
          workingTitle: workingTitle,
          licencingInfo: selectLicense,
          trackInfo: {
            id: licenseTrack,
            title: track.title,
          },
        },
      ],
    };
    dispatch(setLoadingStatus(true));
    dispatch(createLicense(payload));
    dispatch(
      setLicenseTrack({
        licenseTrack: null,
        workingTitle: null,
      })
    );
    dispatch(setLicenseTrackPopUp(false));
  };

  const handleCancel = () => {
    dispatch(setLicenseTrackPopUp(false));
  };

  return (
    <Modal
      // @ts-ignore
      title={`License Track #${licenseTrack}`}
      open={isModalOpen}
      footer={false}
      className="single-track-container"
      onCancel={handleCancel}
    >
      <Row>
        <Col span="12">
          {store?.licenses.map((license) => {
            // @ts-ignore
            return (
              <Radio
                value={license.id}
                // @ts-ignore
                checked={license.id === selectLicense?.id}
                onClick={(lic) => licenseSelected(lic)}
                key={`license-${license.id}`}
              >
                {license.name} - ${license.price}
              </Radio>
            );
          })}
          <h5>Not finding the license you need?</h5>
          <p className="quriesAddress">
            Have a question? Email us at info@audiosocket.com to get personal
            assistance.
          </p>
        </Col>
        <Col span="12">
          <div className="discountOffer">
            <h4>Save money with unlimited music licenses</h4>
            <hr />
            <div className="discountContent">
              <p>
                For the same price as a single track license, get an unlimited
                subscription.
              </p>
              <a className="btn btnMainSmall">View Plans &amp; Pricing</a>
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Button
            type="primary"
            size="large"
            style={{ width: "100%", marginTop: "15px" }}
            disabled={!selectLicense}
            onClick={() => trackLicense()}
          >
            {/* @ts-ignore */}
            License Track - ${selectLicense?.price}
          </Button>
        </Col>
      </Row>
    </Modal>
  );
};

export default LicenseTrack;
