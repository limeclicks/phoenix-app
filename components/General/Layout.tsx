import React from "react";
import dynamic from "next/dynamic";
import Header from "./Header";
import Footer from "./Footer";

const AudioPlayer = dynamic(() => import("../AudioPlayer"), {
  ssr: false,
});

type Prop = {
  children: JSX.Element;
};
const Layout = ({ children }: Prop) => {
  return (
    <>
      <Header />
      <div className='content-area'>
        <main className='main'>
          {children}
          <AudioPlayer />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Layout;
