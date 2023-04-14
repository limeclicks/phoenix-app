import React, { useEffect } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { localStoreSave } from "../store/services/baseAxios";
const ResetPassword: NextPage = () => {
  const router = useRouter();

  useEffect(() => {
    if (router.query.token) {
      const token = Array.isArray(router.query.token)
        ? router.query.token[0]
        : router.query.token;
      localStoreSave("audioSocketToken", token);
      window.location.href = '/';
    }
  }, [router.query]);

  return (
    <>
      <Head>
        <title>Audiosocket - To Be Or Not To Be</title>
        <meta name="description" content="Audiosocket - Reset Password" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="generalContent">
        <div className="fixed-container">
          <h1 className="gCHeading">Becoming Something Awesome</h1>
          Redirecting...
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
