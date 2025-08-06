import React from "react";
import type { NextPage } from "next";
import Head from "next/head";
import { Button } from "antd";
import { useRouter } from "next/router";

const ThankYou: NextPage = () => {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Audiosocket – Thank You</title>
        <meta name="description" content="Thank you for registering with Audiosocket" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      <div style={{ maxWidth: 600, margin: "4rem auto", textAlign: "center", padding: "0 1rem" }}>
        <h1>Thank You!</h1>
        <p>
          Thank you for accepting the agreement. Further instructions will be sent—kindly check your email.
        </p>
        <Button type="primary" onClick={() => router.push("/")}>
          Back to Home
        </Button>
      </div>
    </>
  );
};

export default ThankYou;