import { EditOutlined, UserAddOutlined } from "@ant-design/icons";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getProfile } from "../../store/services/profile";
import { AppDispatch, RootState } from "../../store";
import { Row, Col, Radio } from "antd";
import Link from "next/link";
import Image from "next/image";
import logo from "../../images/staticThumb.png";
import ArtistProfileUploader from "./ArtistProfileUploader";

const EditProfile = () => {
  const router = useRouter();

  // const handleRouteChange = (key: string) => {
  //   const selectedItemPath = ProfileItems.find(
  //     (item) => item.key === key
  //   )?.path;
  //   if (selectedItemPath) {
  //     router.push(`/artists/${selectedItemPath}`);
  //   }
  // };

  const dispatch = useDispatch<AppDispatch>();
  const profile = useSelector((state: RootState) => state.profile);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  console.log("testing profile", profile.profiles);

  if (profile.loading) return <div>Loading...</div>;
  if (profile.error) return <div>Error: {profile.error}</div>;

  return (
    <>
      <section
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          // margin: "0px auto",
          backgroundColor: "re",
          justifyContent: "end",
        }}
      >
        <Link
          href={"/artists/profile"}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "5px",
            height: "50px",
            width: "150px",
            borderRadius: "5px",
            border: "1px solid black",
            borderStyle: "dashed",
            boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
            cursor: "pointer",
            fontSize: "18px",
            background: "#c1d72e",
            color: "#1a1c1d",
          }}
        >
          <span>
            <UserAddOutlined />
          </span>
          <span
          // style={{
          //   fontSize: "18px",
          // }}
          >
            Add Profile
          </span>
        </Link>
      </section>

      {profile.profiles.length === 0 && <ArtistProfileUploader />}

      <section className="pb-5 ">
        {/* <div className="generalContainer">
        <div className="fixed-container"> */}
        <Row gutter={[24, 24]} style={{ margin: "0px auto", paddingTop: 20 }}>
          {profile?.profiles?.map((playlist) => {
            return (
              <Col xs={12} sm={8} lg={4} key={playlist._id}>
                <Link
                  href={`/artists/profile/${playlist._id}`}
                  // className="tileOverlay"
                >
                  <div
                    // className="moodSlide"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      alignContent: "center",
                      flexDirection: "column",
                      gap: "10px",
                      // height: "100px",
                      // width: "100px",
                      // borderRadius: "50px",
                      // border: "1px solid black",
                      // borderStyle: "dashed",
                      // boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                      // cursor: "pointer",
                    }}
                  >
                    {playlist.profileImage && (
                      <Image
                        src={playlist.profileImage}
                        alt={playlist.artistName}
                        width={80}
                        height={80}
                        style={{
                          objectFit: "cover",
                          // borderRadius: 10,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          alignContent: "center",
                          gap: "5px",
                          height: "120px",
                          width: "120px",
                          borderRadius: "100px",
                          border: "1px solid black",
                          borderStyle: "dashed",
                          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                          cursor: "pointer",
                        }}
                      />
                    )}
                    <span
                      className=""
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        letterSpacing: "-0.45px",
                        lineHeight: "1.28",
                        marginBottom: "10px",
                      }}
                    >
                      {playlist.artistName}
                    </span>
                  </div>
                </Link>
              </Col>
            );
          })}
        </Row>
        {/* </div>
      </div> */}
      </section>
    </>
  );
};

export default EditProfile;

const ProfileItems = [
  {
    key: "1",
    label: "New",
    path: "profile",
    icon: <UserAddOutlined />,
  },
];
