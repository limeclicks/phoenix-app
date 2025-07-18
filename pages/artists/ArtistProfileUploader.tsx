import { UserAddOutlined } from "@ant-design/icons";
import Link from "next/link";
import React from "react";
import { RootState } from "../../store";
import { useSelector } from "react-redux";

const ArtistProfileUploader = () => {
  return (
    <div
      style={{
        border: "2px dashed #ccc",
        borderRadius: "8px",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        maxWidth: "800px",
        height: "400px",
        margin: "0 auto",
        marginTop: "20px",
      }}
    >
      <p
        style={{
          color: "#333",
          fontSize: "18px",
          marginBottom: "16px",
        }}
      >
        Please add an artist profile
      </p>
      <Link href={"/artists/profile"}>
        <button
          style={{
            padding: "10px 20px",
            background: "#c1d72e",
            color: "#1a1c1d",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "5px",
          }}
          onClick={() => {
            // handle add profile click
          }}
        >
          <span>
            <UserAddOutlined />
          </span>
          <span>Add Profile</span>
        </button>
      </Link>
    </div>
  );
};

export default ArtistProfileUploader;
