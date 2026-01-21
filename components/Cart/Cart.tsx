import { Card, Row, Col, Form, Button, Popconfirm, Input, Switch } from "antd";
import { cloneDeep, sumBy, findIndex, isEmpty, uniq, compact } from "lodash";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import {
  ICartItems,
  setCartItems,
  setLoadingStatus,
  setWorkingTitle,
} from "../../store/cartSlice";
import { createLicense } from "../../store/services/license";
import TrackInfo from "../SearchTracks/TrackInfo";
import TrackPlay from "../SearchTracks/TrackPlay";

const Cart = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, items, workingTitle, redirect } = useSelector(
    (state: RootState) => state.cart
  );
  const { user } = useSelector((state: RootState) => state.auth);
  const [workingTitleSwtich, setworkingTitleSwtich] = useState(true);

  useEffect(() => {
    if (redirect) {
      router.push("/user/licenses");
    }
  }, [redirect]);

  const updateCartWorkingTitle = (event: any) => {
    dispatch(setWorkingTitle(event.target.value));
  };

  const updateItemWorkingTitle = (event: any, item: ICartItems) => {
    const updateItem = cloneDeep(item);
    updateItem.workingTitle = event.target.value;
    const tempItems = cloneDeep(items);
    // @ts-ignore
    const index = findIndex(items, (cartItem) => {
      return cartItem.track.id === updateItem.track.id;
    });
    tempItems[index] = updateItem;
    dispatch(setCartItems(tempItems));
  };

  const removeItem = (item: ICartItems) => {
    const tempItems = cloneDeep(items);
    const index = findIndex(items, (cartItem) => {
      // @ts-ignore
      return cartItem.id === item.id;
    });
    tempItems.splice(index, 1);
    dispatch(setCartItems(tempItems));
  };

  const enableCheckout = () => {
    if (items.length === 0) return true;
    if (workingTitleSwtich) {
      return isEmpty(workingTitle);
    } else {
      const checkWorkingTitles = compact(
        uniq(
          items.map((item) => {
            if (isEmpty(item.workingTitle)) {
              return true;
            }
          })
        )
      );
      return checkWorkingTitles.length === 1 && checkWorkingTitles[0];
    }
  };

  const checkOutCart = () => {
    dispatch(setLoadingStatus(true));
    const payload = {
      items: items.map((item) => {
        let payloadItem = {
          licencingInfo: item.license,
          trackInfo: {
            id: item.track.id,
            title: item.track.title,
          },
        };
        if (!workingTitleSwtich) {
          payloadItem["workingTitle"] = item.workingTitle;
        }
        return payloadItem;
      }),
    };

    if (workingTitleSwtich) {
      payload["workingTitle"] = workingTitle;
      dispatch(createLicense(payload));
    } else {
      dispatch(createLicense(payload));
    }
  };

  return (
    <div className="fixed-container cart-container">
      <div className="trackListingBlock">
        <h1 className="listingPageHeading">Checkout</h1>
        <div className="trackListingHeading">
          <h2 style={{ marginBottom: "7px" }}>
            Items in Cart ({items.length})
          </h2>
        </div>
        <Row className="cart-table-header">
          <Col lg={8} md={8} sm={10}>
            Title / Artist
          </Col>
          <Col lg={6} md={6} sm={6}>
            Working Title
          </Col>
          <Col
            lg={4}
            md={6}
            sm={6}
            // className="text-center"
            style={{ textAlign: "center" }}
          >
            License Type
          </Col>
          {user && user.appSumoSubStatus ? (
            <></>
          ) : (
            <Col
              lg={3}
              md={4}
              sm={2}
              // className="text-center"
              style={{ textAlign: "center" }}
            >
              Price
            </Col>
          )}
          <Col lg={2}></Col>
        </Row>
        {items.map((item) => {
          return (
            <Row className="cart-item" key={`cart-item-${item.track.id}`}>
              <Col span={8}>
                <TrackPlay music={item.track} />
              </Col>
              <Col
                span={6}
                // className="pt-3"
                style={{ paddingTop: "1rem" }}
              >
                <Input
                  placeholder="Enter work title…"
                  disabled={workingTitleSwtich}
                  onChange={(event) => updateItemWorkingTitle(event, item)}
                  value={item.workingTitle}
                />
              </Col>
              <Col
                span={4}
                // className="pt-4 text-center"
                style={{ textAlign: "center", paddingTop: "1.5rem" }}
              >
                {item.license.name}
              </Col>
              {user && user.appSumoSubStatus ? (
                <></>
              ) : (
                <Col
                  span={3}
                  // className="pt-4 text-center"
                  style={{ textAlign: "center", paddingTop: "1.5rem" }}
                >
                  ${item.license.price}
                </Col>
              )}
              <Col
                span={2}
                // className="pt-4"
                style={{ textAlign: "center", paddingTop: "1.5rem" }}
              >
                <TrackInfo track={item.track} />
                <Popconfirm
                  placement="top"
                  title={`Are you sure you want to permanently remove ?`}
                  onConfirm={() => removeItem(item)}
                  okText="Yes"
                  okButtonProps={{
                    danger: true,
                    size: "large",
                  }}
                  cancelText="No"
                  cancelButtonProps={{
                    size: "large",
                  }}
                >
                  <span style={{ paddingLeft: "8px" }}>
                    <FaTrashAlt size={20} color="darkred" />
                  </span>
                </Popconfirm>
              </Col>
            </Row>
          );
        })}
        <Row className="cartTable">
          <Col lg={12} md={12} sm={12} xs={24} className="cardColumn">
            <Card hoverable>
              {workingTitleSwtich ? (
                <>
                  <p className="cartInputHeading">
                    Please add your Video or Work Title to your License
                  </p>
                  <Input
                    placeholder="Enter work title…"
                    onChange={updateCartWorkingTitle}
                  />
                </>
              ) : (
                ""
              )}
              <div className="switchButtonSpacing">
                <Switch
                  onChange={() => setworkingTitleSwtich(!workingTitleSwtich)}
                />{" "}
                My cart has tracks for multiple videos/works
              </div>

              <Button
                type="primary"
                size="large"
                className="checkoutButton"
                disabled={enableCheckout()}
                onClick={() => checkOutCart()}
                loading={loading}
              >
                {user && user.appSumoSubStatus ? (
                  <>Checkout and License Tracks</>
                ) : (
                  <>
                    Checkout and License Tracks - $
                    {sumBy(items, (item) => {
                      return item.license.price;
                    })}
                  </>
                )}
              </Button>
              <p className="licenseTermsHeading">
                By clicking checkout, you agree to your <a>license terms</a>.
              </p>
            </Card>
          </Col>
          {user && user.appSumoSubStatus ? (
            <></>
          ) : (
            <Col lg={12} md={12} sm={12} xs={24} className="priceColumn">
              <div className="totalPrice">
                <span>
                  Total:
                  <strong>
                    $
                    {((sum) => {
                      return typeof sum === "number" ? sum.toFixed(2) : "0.00";
                    })(
                      sumBy(items, (item) => {
                        return item.license ? item.license.price : 0;
                      })
                    )}
                  </strong>
                </span>
              </div>
            </Col>
          )}
        </Row>
      </div>
    </div>
  );
};

export default Cart;
