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
        <meta
          name="description"
          content="Thank you for registering with Audiosocket"
        />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      <div
        style={{
          maxWidth: 700,
          margin: "4rem auto",
          textAlign: "center",
          padding: "0 1rem",
          lineHeight: 1.6,
        }}
      >
        <h1>Welcome to Audiosocket!</h1>
        <p>
          We&#39;re honored to have you on-board and cannot wait to showcase your
          music to our clients and partners!
        </p>
        <p>
          You will soon receive an email with next steps and instructions to
          sign up into our Artist Agreement. Within, you&#39;ll have the
          opportunity to enter your details and, of course, upload your songs.
        </p>
        <p>
          If you don&#39;t receive this email or if you have any questions at all,
          our A&amp;R team is here to help. You can reach us at{" "}
          <a href="mailto:artists@audiosocket.com">
            artists@audiosocket.com
          </a>
          .
        </p>
        <p>
          Thank you for being part of the Audiosocket Community! We&#39;re excited
          for this journey together.
        </p>
        <p>- The Audiosocket Team</p>

        <Button
          type="primary"
          size="large"
          onClick={() => (window.location.href = "https://audiosocket.com")}
        >
          Back to Audiosocket
        </Button>
      </div>
    </>
  );
};

export default ThankYou;
