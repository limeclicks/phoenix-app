import React from "react";
import type { NextPage } from "next";
import Head from "next/head";

const Redemption: NextPage = () => {
  const startAppsumoOAuth = () => {
    const params = new URLSearchParams({
      client_id: process.env.NEXT_PUBLIC_APPSUMO_CLIENT_ID || "",
      response_type: "code",
      redirect_uri: process.env.NEXT_PUBLIC_APPSUMO_REDIRECT_URI || "",
      scope: "openid email",
    });

    // Kick off the OAuth flow
    window.location.href = `https://appsumo.com/openid/authorize?${params.toString()}`;
  };

  return (
    <>
      <Head>
        <title>Audiosocket • AppSumo Activation</title>
        <meta name="description" content="Activate your Audiosocket license via AppSumo" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
        <h1 className="text-3xl font-bold mb-4">Activate Your Audiosocket License</h1>
        <p className="text-center mb-8 max-w-lg">
          Click the button below to authenticate with your AppSumo account.
          After you grant access, you’ll be redirected back here and
          automatically signed in with your lifetime license.
        </p>

        <button
          onClick={startAppsumoOAuth}
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
        >
          Activate via AppSumo
        </button>
      </main>
    </>
  );
};

export default Redemption;
