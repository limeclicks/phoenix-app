import React, { useEffect } from "react";
import { InfinitySpin } from "react-loader-spinner";
import { Dropdown, Menu } from "antd";
import type { MenuProps } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import AuthPopUp from "./AuthPopUp";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus, logout } from "../../store/authSlice";
import { localStoreDelete } from "../../store/services/baseAxios";
import { fetchProfile } from "../../store/services/auth";
import { localStoreGet } from "../../store/services/baseAxios";
import { setCartItems } from "../../store/cartSlice";
import Link from "next/link";
import { setStatus } from "../../store/authSlice";
import { DownOutlined } from "@ant-design/icons";

const AuthControl = ({ handleNavClose }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, user } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);
  const { store } = useSelector((state: RootState) => state.stores);
  const { isPortal } = useSelector((state: RootState) => state.stores);

  useEffect(() => {
    if (!loading && !user) {
      dispatch(setLoadingStatus(true));
      dispatch(fetchProfile());
    }
  }, []);

  useEffect(() => {
    const cart = localStoreGet("cart");
    if (cart) {
      dispatch(setCartItems(JSON.parse(cart)));
    }
  }, []);

  const signOut = () => {
    dispatch(logout(true));
    localStoreDelete("audioSocketToken");
    router.push("/");
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "profile",
      label: (
        <Link
          href={
            user?.role
              ? user?.role === "artist"
                ? "/artists/profiles"
                : "/collaborator/artists"
              : "/user/edit"
          }
          onClick={() => {
            handleNavClose();
          }}
        >
          <span>
            {user?.role === "collaborator" ? "Manage Artist's" : "Profile"}{" "}
          </span>
        </Link>
      ),
      className:
        router.pathname.toLowerCase() === "/user/edit"
          ? "profile active"
          : "profile",
    },
    ...(!["artist", "collaborator"].includes(user?.role || "")
      ? [
          {
            key: "licenses",
            label: (
              <Link
                href="/user/licenses"
                onClick={() => {
                  handleNavClose();
                }}
              >
                <span>Licenses</span>
              </Link>
            ),
            className:
              router.pathname.toLowerCase() === "/user/licenses"
                ? "licenses active"
                : "licenses",
          },
          {
            key: "downloads",
            label: (
              <Link
                href="/user/downloads"
                onClick={() => {
                  handleNavClose();
                }}
              >
                <span>Downloads</span>
              </Link>
            ),
            className:
              router.pathname.toLowerCase() === "/user/downloads"
                ? "downloads active"
                : "downloads",
          },
          {
            key: "playlists",
            label: (
              <Link
                href="/playlists/list/my"
                onClick={() => {
                  handleNavClose();
                }}
              >
                <span>Playlists</span>
              </Link>
            ),
            className:
              router.pathname.toLowerCase() === "/playlists/list/my"
                ? "playlists active"
                : "playlists",
          },
          {
            key: "favorites",
            label: (
              <Link
                href="/user/favorites"
                onClick={() => {
                  handleNavClose();
                }}
              >
                <span>Favorites</span>
              </Link>
            ),
            className:
              router.pathname.toLowerCase() === "/user/favorites"
                ? "favorites active"
                : "favorites",
          },
        ]
      : []),
    {
      key: "signout",
      label: <span>Sign Out</span>,
      className: "signout-area",
      onClick: () => {
        signOut();
        handleNavClose();
      },
    },
  ];

  return (
    <>
      {loading ? (
        <InfinitySpin
          // @ts-ignore
          height="100"
          width="100"
          color="#C1D72E"
          ariaLabel="audio-loading"
          wrapperStyle={{}}
          wrapperClass="wrapper-class"
          visible={true}
        />
      ) : (
        <>
          {user ? (
            <>
              <div style={{ position: "relative", display: "inline-block" }}>
                <Dropdown
                  menu={{ items: menuItems }}
                  trigger={["click"]}
                  className="headerAccount btn btnMainSmall account-menu"
                  overlayClassName="account-dropdown-menu"
                  // placement="bottomRight"
                  // getPopupContainer={(triggerNode) =>
                  //   triggerNode.parentElement || document.body
                  // }
                >
                  {/* <a onClick={(e) => e.preventDefault()}>Account</a> */}
                  <a onClick={(e) => e.preventDefault()} className="">
                    Account{" "}
                    <DownOutlined
                      style={{ fontSize: "10px", marginLeft: "4px" }}
                    />
                  </a>
                </Dropdown>
              </div>
              {user?.role !== "artist" && (
                <div>
                  <Link href="/cart">
                    <div
                      className={`cartItem${
                        router.pathname.toLowerCase() === "/cart"
                          ? " active"
                          : ""
                      }`}
                      onClick={() => {
                        handleNavClose();
                      }}
                      style={{
                        cursor: "pointer",
                        paddingLeft: "16px",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22.994"
                        height="23.024"
                        viewBox="0 0 17.994 17.024"
                        style={{ verticalAlign: "middle" }}
                      >
                        <g id="icon-cart" transform="translate(0.5 0.5)">
                          <g
                            id="Group_155"
                            data-name="Group 155"
                            transform="translate(0)"
                          >
                            <g id="shopping-cart-add">
                              <path
                                id="Oval_67"
                                data-name="Oval 67"
                                d="M255.607,1411.542a1.047,1.047,0,1,0-1.108-1.045A1.078,1.078,0,0,0,255.607,1411.542Z"
                                transform="translate(-250.067 -1397.608)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Shape_1172"
                                data-name="Shape 1172"
                                d="M248.5,1392.452h2a.732.732,0,0,1,.72.537l2.822,11.306H257"
                                transform="translate(-248.5 -1392.452)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Shape_1173"
                                data-name="Shape 1173"
                                d="M265.656,1401.62l.8-2.251a.663.663,0,0,0-.1-.628.753.753,0,0,0-.6-.289H253.412"
                                transform="translate(-249.783 -1394.272)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Shape_1174"
                                data-name="Shape 1174"
                                d="M255.293,1406.452h3.459"
                                transform="translate(-250.274 -1396.698)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Oval_68"
                                data-name="Oval 68"
                                d="M265.2,1412.419a3.489,3.489,0,1,0-3.694-3.483A3.594,3.594,0,0,0,265.2,1412.419Z"
                                transform="translate(-251.895 -1396.395)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Shape_1175"
                                data-name="Shape 1175"
                                d="M266.5,1408.452v2.787"
                                transform="translate(-253.201 -1397.305)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                              <path
                                id="Shape_1176"
                                data-name="Shape 1176"
                                d="M264.5,1410.452h2.955"
                                transform="translate(-252.679 -1397.912)"
                                fill="none"
                                stroke="#fff"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1"
                              />
                            </g>
                          </g>
                        </g>
                      </svg>
                      {items.length > 0 && (
                        <span
                          className="cartBadge"
                          style={{
                            marginTop: "-8px",
                            marginLeft: "-2px",
                          }}
                        >
                          {items.length}
                        </span>
                      )}
                    </div>
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
              <AuthPopUp />
            </>
          )}
        </>
      )}
    </>
  );
};

export default AuthControl;
