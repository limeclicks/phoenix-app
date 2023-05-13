import React from "react";
import dynamic from "next/dynamic";
import Footer from "./Footer";
import { useRouter } from "next/router";
import Notification from "./Notification";
import ProfileMenu from "../ProfileMenu";
import user from "../../styles/User.module.scss";
import CheckoutDrawer from "../Checkout/CheckoutDrawer";

const AudioPlayer = dynamic(() => import("../AudioPlayer"), {
  ssr: false,
});

const Header = dynamic(() => import("./Header"), {
  ssr: false,
});

const PlayListDrawer = dynamic(() => import("../Playlists/PlayListDrawer"), {
  ssr: false,
});

type Prop = {
  children: JSX.Element;
};
const Layout = ({ children }: Prop) => {
  const router = useRouter();
  return (
    <>
      <Notification />
      <Header />
      <div className="content-area">
        <main className="main">
          {router.pathname.toLowerCase().indexOf("/user/") !== -1 ? (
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
            [children]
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
