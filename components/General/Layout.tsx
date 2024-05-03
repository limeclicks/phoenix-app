import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { useRouter } from "next/router";
import Notification from "./Notification";
import ProfileMenu from "../ProfileMenu";
import user from "../../styles/User.module.scss";
import CheckoutDrawer from "../Checkout/CheckoutDrawer";
import Header from './Header';
import Footer from './Footer';
import dynamic from "next/dynamic";
import { setIsPortal } from "../../store/storesSlice";

const AudioPlayer = dynamic(() => import("../AudioPlayer"), {
  ssr: false,
});

const PlayListDrawer = dynamic(() => import("../Playlists/PlayListDrawer"), {
  ssr: false,
});

const Layout = ({ children }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { isPortal } = useSelector((state: RootState) => state.stores);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      const domainParts = hostname.split(".");
      if (domainParts.length > 2 && (domainParts[0].toLowerCase() === 'portal') ) {
        dispatch(setIsPortal(true));
      }
    }
  }, []);

  if (isPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <Notification />
      <Header />
      <div className="content-area">
        <main className="main">
          {router.pathname.toLowerCase().includes("/user/") ? (
            <div className={user.accountWrapper}>
              <div className="fixed-container">
                <div className={user.accountHeader}>
                  <h1>Account</h1>
                  <ProfileMenu />
                </div>
                <div className="userAccountInner">{children}</div>
              </div>
            </div>
          ) : (
            <>{children}</>
          )}
          <AudioPlayer />
          <PlayListDrawer />
          <CheckoutDrawer />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Layout;
