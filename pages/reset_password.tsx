import type { NextPage } from "next";
import Head from "next/head";
import RestPassword from "../components/Auth/RestPassword";

const ResetPassword: NextPage = () => {
  return (
    <>
      <Head>
        <title>Audiosocket - Reset Password</title>
        <meta name="description" content="Audiosocket - Reset Password" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="generalContent">
        <div className="fixed-container">
          <h1 className="gCHeading">Reset Password</h1>
          <RestPassword />
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
