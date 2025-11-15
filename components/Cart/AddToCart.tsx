import { Modal, Radio, Button } from "antd";
import { cloneDeep, find, findIndex, isEmpty } from "lodash";
import React, { useEffect, useState } from "react";
import { Row, Col, OverlayTrigger, Tooltip } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, store } from "../../store";
import { setStatus } from "../../store/authSlice";
import { setCartItems } from "../../store/cartSlice";
import { setCurrentTrack, setDrawerStatus } from "../../store/checkoutSlice";
import { ITrack } from "../../store/tracksSlice";
import { setNotification } from "../../store/notificationSlice";

const AddToCart = ({ track }: { track: ITrack }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { items, loading } = useSelector((state: RootState) => state.cart);
  const { store } = useSelector((state: RootState) => state.stores);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectLicense, setSelectLicense] = useState(null);

  useEffect(() => {
    if (isEmpty(selectLicense)) {
      if (
        user &&
        store &&
        !isEmpty(user.license) &&
        store.licensingType === "subs"
      ) {
        const licensed = find(store.licenses, (lic) => {
          return lic.id === user.license;
        });
        if (licensed) {
          // @ts-ignore
          setSelectLicense(licensed);
        }
      } else if (
        user &&
        store &&
        isEmpty(store.primary) &&
        store.licensingType === "subs"
      ) {
        // @ts-ignore
        setSelectLicense(store.licenses[0]);
      }
    }
  }, [user, store]);

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const openSinglePopUp = () => {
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

    if (store?.primary && user && user.canDownload && !(user.stripeSubscriptionStatus === 'active')) {
      dispatch(setCurrentTrack(track));
      dispatch(setDrawerStatus(true));
      return true;
    }

    store && !store.primary ? storeFrontCart() : subsCart();
  };

  const storeFrontCart = () => {
    if (!user) {
      dispatch(setStatus("in"));
      return false;
    }

    if (!store) {
      NotAllowed("Not Able to find your store, please contact support.");
      return false;
    }

    if (!user.canLicense) {
      NotAllowed(
        "You are not allowed to perform this action, please contact support."
      );
      return false;
    }

    if (store.licensingType === "single") {
      setIsModalOpen(true);
    } else if (store.licensingType === "subs") {
      updateCart();
    } else {
      NotAllowed("There is some technical issue, please contact support.");
    }
  };

  const subsCart = () => {
    if (!user) {
      dispatch(setStatus("in"));
      return false;
    }

    if (track && track.isSFX && user.canSFX && user.canLicense) {
      updateCart();
    } else if (track && !track.isSFX && user.canLicense) {
      updateCart();
    } else {
      dispatch(setCurrentTrack(track));
      dispatch(setDrawerStatus(true));
    }
  };

  const updateCart = () => {
    const tempItems = cloneDeep(items);
    const exists = alreadyAdded(track.id);
    if (exists > -1) {
      tempItems.splice(exists, 1);
    } else {
      selectLicense
        ? tempItems.push({
          license: selectLicense,
          track: track
        })
        : "";
    }
    dispatch(setCartItems(tempItems));
    dispatch(
      setNotification({
        message: `${track.id} added to cart!`,
        description: `${track.title} by ${track.artist} added to cart for licensing.`,
        type: "success",
      })
    );
    setIsModalOpen(false);
  };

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

  const alreadyAdded = (trackId: number) => {
    const exists = findIndex(items, (item) => {
      return item.track.id === track.id;
    });
    return exists;
  };

  const NotAllowed = (message: string) => {
    Modal.error({
      title: "Alert",
      content: message,
      okText: "Ok",
    });
  };

  return (
    <>
      <OverlayTrigger overlay={<Tooltip>License Track</Tooltip>}>
        <a onClick={() => openSinglePopUp()}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22.994"
            height="23.024"
            viewBox="0 0 17.994 17.024"
            style={{
              position: "relative",
              top: "3px",
              stroke: alreadyAdded(track.id) > -1 ? "#c1d72e" : "#6e7377"
            }}
          >
            <g id="icon-cart" transform="translate(0.5 0.5)">
              <g id="Group_155" data-name="Group 155" transform="translate(0)">
                <g id="shopping-cart-add">
                  <path
                    id="Oval_67"
                    data-name="Oval 67"
                    d="M255.607,1411.542a1.047,1.047,0,1,0-1.108-1.045A1.078,1.078,0,0,0,255.607,1411.542Z"
                    transform="translate(-250.067 -1397.608)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Shape_1172"
                    data-name="Shape 1172"
                    d="M248.5,1392.452h2a.732.732,0,0,1,.72.537l2.822,11.306H257"
                    transform="translate(-248.5 -1392.452)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Shape_1173"
                    data-name="Shape 1173"
                    d="M265.656,1401.62l.8-2.251a.663.663,0,0,0-.1-.628.753.753,0,0,0-.6-.289H253.412"
                    transform="translate(-249.783 -1394.272)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Shape_1174"
                    data-name="Shape 1174"
                    d="M255.293,1406.452h3.459"
                    transform="translate(-250.274 -1396.698)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Oval_68"
                    data-name="Oval 68"
                    d="M265.2,1412.419a3.489,3.489,0,1,0-3.694-3.483A3.594,3.594,0,0,0,265.2,1412.419Z"
                    transform="translate(-251.895 -1396.395)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Shape_1175"
                    data-name="Shape 1175"
                    d="M266.5,1408.452v2.787"
                    transform="translate(-253.201 -1397.305)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                  <path
                    id="Shape_1176"
                    data-name="Shape 1176"
                    d="M264.5,1410.452h2.955"
                    transform="translate(-252.679 -1397.912)"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.8"
                  />
                </g>
              </g>
            </g>
          </svg>
        </a>
      </OverlayTrigger>
      <Modal
        title={`License Track #${track.id}`}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={false}
        className="single-track-container"
      >
        <Row>
          <Col span={store?.primary ? "12" : "24"}>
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
          {store?.primary && (
            <Col span="12">
              <div className="discountOffer">
                <h4>Save money with unlimited music licenses</h4>
                <hr />
                <div className="discountContent">
                  <p>
                    For the same price as a single track license, get an
                    unlimited subscription.
                  </p>
                  <a className="btn btnMainSmall">View Plans &amp; Pricing</a>
                </div>
              </div>
            </Col>
          )}
        </Row>
        <Row>
          <Col span={24}>
            <Button
              type="primary"
              size="large"
              style={{ width: "100%", marginTop: "15px" }}
              disabled={!selectLicense}
              onClick={() => updateCart()}
            >
              {/* @ts-ignore */}
              Checkout and License Track - ${selectLicense?.price}
            </Button>
          </Col>
        </Row>
      </Modal>
    </>
  );
};

export default AddToCart;
