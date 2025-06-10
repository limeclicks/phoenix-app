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

const EditProfile = () => {
  const router = useRouter();
  const [viewType, setViewType] = useState("list");

  const handleRouteChange = (key: string) => {
    const selectedItemPath = ProfileItems.find(
      (item) => item.key === key
    )?.path;
    if (selectedItemPath) {
      router.push(`/artists/${selectedItemPath}`);
    }
  };

  const dispatch = useDispatch<AppDispatch>();
  const profile = useSelector((state: RootState) => state.profile);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  console.log("testing profile", profile.profiles);

  if (profile.loading) return <div>Loading...</div>;
  if (profile.error) return <div>Error: {profile.error}</div>;

  return (
    // <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
    //   {ProfileItems.map((item) => {
    //     return (
    //       <div
    //         key={item.key}
    //         onClick={() => handleRouteChange(item.key)}
    //         style={{
    //           display: "flex",
    //           justifyContent: "center",
    //           alignItems: "center",
    //           gap: "5px",
    //           height: "100px",
    //           width: "100px",
    //           borderRadius: "50px",
    //           border: "1px solid black",
    //           borderStyle: "dashed",
    //           boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
    //           cursor: "pointer",
    //         }}
    //       >
    //         {item.icon}
    //         {item.label}
    //       </div>
    //     );
    //   })}

    //   {profile.profiles.map((Item, index) => {
    //     return (
    //       <div key={index}>
    //         <p>{Item.artistName}</p>
    //       </div>
    //     );
    //   })}
    // </div>

    <section className="pb-5">
      <div className="generalContainer">
        <div className="fixed-container">
          <Row gutter={[16, 32]} style={{ margin: "0px auto", paddingTop: 20 }}>
            {viewType == "grid"
              ? profile.profiles.map((playlist) => {
                  return (
                    <Col lg={6} md={8} sm={12} xs={12} key={playlist._id}>
                      <Link
                        href={`/artists/profile/${playlist._id}`}
                        className="tileOverlay"
                      >
                        <div
                          className="moodSlide"
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "5px",
                            height: "100px",
                            width: "100px",
                            borderRadius: "50px",
                            border: "1px solid black",
                            borderStyle: "dashed",
                            boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                            cursor: "pointer",
                          }}
                        >
                          {playlist.bannerImage && (
                            // <img
                            //   src={playlist.bannerImage}
                            //   alt={playlist.artistName}
                            //   width="100%"
                            //   height="100%"
                            //   style={{ objectFit: "cover" }}
                            // />
                            <Image
                              src={playlist.bannerImage}
                              alt={playlist.artistName}
                              width={80}
                              height={80}
                              style={{
                                objectFit: "cover",
                                borderRadius: 10,
                              }}
                            />
                          )}
                          <span className="moodOverlayText">
                            {playlist.artistName}
                          </span>
                        </div>
                      </Link>
                    </Col>
                  );
                })
              : profile.profiles.map((playlist) => {
                  return (
                    <Col xs={22} key={playlist._id}>
                      <Link href={`/artists/profile/${playlist._id}`}>
                        <div
                          style={{
                            color: "white",
                            display: "flex",
                            // justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          {playlist.profileImage ? (
                            // <img
                            //   src={playlist.bannerImage}
                            //   alt={playlist.artistName}
                            //   width="80px"
                            //   height="80px"
                            //   style={{
                            //     objectFit: "cover",
                            //     borderRadius: 10,
                            //   }}
                            // />

                            <Image
                              src={playlist.bannerImage}
                              alt={playlist.artistName}
                              width={80}
                              height={80}
                              style={{
                                objectFit: "cover",
                                borderRadius: 10,
                              }}
                            />
                          ) : (
                            <Image
                              src={logo}
                              alt="test"
                              style={{
                                width: 80,
                                height: 80,
                                borderRadius: 10,
                              }}
                            />
                          )}
                          <div
                            style={{
                              fontSize: 20,
                              marginLeft: 20,
                              color: "black",
                            }}
                          >
                            {playlist.artistName}
                          </div>
                        </div>
                      </Link>

                      <div
                        style={{
                          height: 1,
                          backgroundColor: "grey",
                          width: "100%",
                          margin: 10,
                        }}
                      ></div>
                    </Col>
                  );
                })}
          </Row>
        </div>
      </div>
    </section>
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
  // {
  //   key: "2",
  //   label: "Edit",
  //   path: "profile/1222",
  //   icon: <EditOutlined />,
  // },
];
