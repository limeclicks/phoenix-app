// pages/Redemption.tsx
import React from "react";
import type { NextPage } from "next";
import Head from "next/head";
import AppsumoSignUp from "../components/Auth/AppsumoSignUp";

const Redemption: NextPage = () => {
  // (you can still keep your OAuth helper here if you need it)
  // const startAppsumoOAuth = () => { … }

  return (
    <>
      <Head>
        <title>Audiosocket • AppSumo Activation</title>
        <meta
          name="description"
          content="Activate your Audiosocket license via AppSumo"
        />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
        <div className="w-full max-w-md">
          <AppsumoSignUp />
        </div>
      </main>
    </>
  );
};

export default Redemption;
