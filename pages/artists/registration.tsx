import React, { useEffect } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";

const Resgistration: NextPage = () => {
  return (
    <>
      <Head>
        <title>Audiosocket - Artists Registration</title>
        <meta name="description" content="Audiosocket - Artists Registration" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="generalContent">
        <div className="fixed-container">
          <h1 className="gCHeading">Join the Family</h1>
        </div>
      </div>
    </>
  );
};

export default Resgistration;
