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
import ArtistProfileUploader from "./ArtistProfileUploader";

const EditProfile = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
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

  if (profile.loading)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          height: "100%",
          fontSize: "16px",
        }}
      >
        Loading...
      </div>
    );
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
            width: "200px",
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
            Add Artist Profile
          </span>
        </Link>
      </section>

      {profile.profiles.length === 0 && <ArtistProfileUploader />}

      <section className="pb-5">
        <Row gutter={[24, 24]} style={{ margin: "0 auto", paddingTop: 20 }}>
          {profile?.profiles?.map((playlist) => {
            const isHover = hoveredId === playlist._id;
            return (
              <Col xs={12} sm={8} lg={4} key={playlist._id}>
                <Link href={`/artists/profile/${playlist._id}`}>
                  <div
                    onMouseEnter={() => setHoveredId(playlist._id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      gap: "10px",
                      // backgroundColor: "green",
                      width: "150px",
                      position: "relative", // <-- allow absolute child
                    }}
                  >
                    <Image
                      src={
                        playlist.profileImage ||
                        "https://audio-socket-public-assets.s3.us-east-1.amazonaws.com/albums/audiosocket_thumbnail.png"
                      }
                      alt={playlist.artistName}
                      width={80}
                      height={80}
                      style={{
                        objectFit: "cover",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "5px",
                        height: "120px",
                        width: "120px",
                        borderRadius: "100px",
                        border: "1px solid black",
                        borderStyle: "dashed",
                        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                        cursor: "pointer",
                        // backgroundColor: "yellow",
                      }}
                    />
                    {/* edit icon, absolutely centered over image */}
                    <span
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        // display: isHover ? "flex" : "none",
                        display: "flex", // always there
                        opacity: isHover ? 0.8 : 0, // fade in/out
                        transition: "opacity 0.5s ease", // smooth over 2s
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                        background: "rgba(0,0,0,0.5)",
                        borderRadius: "50%",
                        width: "36px",
                        height: "36px",
                        cursor: "pointer",
                        color: "#c1d72e",
                        // backgroundColor: "red",
                      }}
                    >
                      <EditOutlined />
                    </span>
                    <span
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        letterSpacing: "-0.45px",
                        lineHeight: "1.28",
                        marginBottom: "10px",

                        whiteSpace: "normal", // allow wrapping
                        overflowWrap: "break-word", // break long words
                        wordBreak: "break-word", // ensure wrapping if necessary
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
      </section>
    </>
  );
};

export default EditProfile;

// const ProfileItems = [
//   {
//     key: "1",
//     label: "New",
//     path: "profile",
//     icon: <UserAddOutlined />,
//   },
// ];
