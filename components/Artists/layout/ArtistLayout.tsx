import React, { useEffect, useMemo, useState } from "react";
import { ConfigProvider, Layout, Menu, Row, Col, Select } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { useRouter } from "next/router";
import ConditionallyRender from "../../General/ConditionallyRender";
import AuthPopUp from "../../Auth/AuthPopUp";
import { useDispatch } from "react-redux";
import { setStatus } from "../../../store/authSlice";
import { fetchProfile } from "../../../store/services/auth";
import { AiOutlineUserSwitch } from "react-icons/ai";
import { switchArtist } from "../../../store/services/artist";
import { setNotification } from "../../../store/notificationSlice";
import { isEmpty } from "lodash";

const { Content, Sider } = Layout;
const { Option } = Select;

const ArtistLayout = ({ children, page = "agreement", step = 0 }) => {
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const user = auth?.user;
  const collaborator = auth?.collaborator;

  useEffect(() => {
    // @ts-ignore
    dispatch(fetchProfile());
  }, []);

  useEffect(() => {
    if (user && user?.role === "collaborator" && !auth?.faliure) {
      router.push("/collaborator/artists");
    }
  }, [user?.role]);

  useEffect(() => {
    if (!user && !auth.loading && auth.faliure) {
      setTimeout(() => {
        dispatch(setStatus("in"));
      }, 500);
    }
  }, [auth?.faliure, auth?.loading]);

  const redirects = {
    0: "/artists/agreement",
    1: "/artists/profile",
    2: "/artists/partner",
    3: "/artists/music",
    4: "/artists/faqs",
  };

  // useEffect(() => {
  //   if (!user?.firstName) return;

  //   if (router.route === "/artists/profile") {
  //     if (user.status !== "accepted") {
  //       router.push("/artists/agreement");
  //       dispatch(
  //         setNotification({
  //           message: "",
  //           description: "You must accept the agreement before continuing.",
  //           type: "error",
  //         })
  //       );
  //       return;
  //     }
  //   }

  //   // 2) /artists/partner can only be accessed if user.status === "accepted" AND user.address is not empty
  //   //    otherwise:
  //   //    - if user.status !== "accepted": redirect back to /artists/agreement
  //   //    - if user.status === "accepted" but address is missing: redirect to /artists/profile
  //   if (router.route === "/artists/partner") {
  //     if (user.status !== "accepted") {
  //       router.push("/artists/agreement");
  //       dispatch(
  //         setNotification({
  //           message: "Please accept the agreement!",
  //           description: "You must accept the agreement before continuing.",
  //           type: "error",
  //         })
  //       );
  //       return;
  //     } else if (isEmpty(user.address)) {
  //       router.push("/artists/profile");
  //       dispatch(
  //         setNotification({
  //           message: "Please complete your profile!",
  //           description:
  //             "You must fill out your profile address before continuing.",
  //           type: "error",
  //         })
  //       );
  //       return;
  //     }
  //   }

  //   // 3) /artists/music or any /artists/tracks route:
  //   //    - We still need to check that user is "accepted" AND has a non-empty address
  //   //      before even checking for a writer with PRO.
  //   //    - If those conditions fail, redirect and show appropriate notifications.
  //   //    - Then check for the presence of at least one writer with PRO.
  //   if (
  //     router.route === "/artists/music" ||
  //     router.route.includes("/artists/tracks")
  //   ) {
  //     // a) Check if user is accepted
  //     if (user.status !== "accepted") {
  //       router.push("/artists/agreement");
  //       dispatch(
  //         setNotification({
  //           message: "Please accept the agreement!",
  //           description: "You must accept the agreement before continuing.",
  //           type: "error",
  //         })
  //       );
  //       return;
  //     }

  //     if (isEmpty(user.address)) {
  //       router.push("/artists/profile");
  //       dispatch(
  //         setNotification({
  //           message: "Please complete your profile!",
  //           description:
  //             "You must fill out your profile address before continuing.",
  //           type: "error",
  //         })
  //       );
  //       return;
  //     }

  //     // c) Finally, check for the presence of at least one writer with a PRO
  //     if (user.collaborators) {
  //       const hasProWriter = user.collaborators.some((collaborator: any) => {
  //         return (
  //           collaborator.collaborator.type === "writer" &&
  //           collaborator.collaborator.pro &&
  //           collaborator.collaborator.pro.trim() !== ""
  //         );
  //       });

  //       if (!hasProWriter && isEmpty(user?.writerPRO)) {
  //         router.push("/artists/partner");
  //         dispatch(
  //           setNotification({
  //             message: "One Writer with PRO Required!",
  //             description: "Please add one writer with PRO details.",
  //             type: "error",
  //           })
  //         );
  //       }
  //     }
  //   }
  // }, [user, router, dispatch]);

  const items = [
    { label: "Agreement", path: "/artists/agreement" },
    { label: "Profile", path: "/artists/profiles" },

    // { label: "Artist", path: "/artists/profile" },
    { label: "Writers & Publishers", path: "/artists/partner" },
    { label: "Music", path: "/artists/music" },
    // { label: "Payment Info", path: "/artists/payment" },
    {
      label: "Security",
      path: "/artists/security",
    },
    { label: "FAQs", path: "/artists/faqs" },
  ].map((text, index) => ({
    key: String(index),
    label: text.label,
    path: text.path,
  }));

  const handleRouteChange = (e) => {
    const selecteItemPath = items.find((item) => item?.key === e.key)?.path;
    router.push(selecteItemPath as string);
  };

  const selectedKeys = useMemo(() => {
    switch (page) {
      case "agreement":
        return ["0"];
      case "profile":
        return ["1"];
      case "partner":
        return ["2"];
      case "music":
        return ["3"];
      case "payment":
        return ["4"];
      case "faqs":
        return ["5"];
    }
  }, []);

  const handleSwitchArtist = () => {
    // @ts-ignore
    dispatch(switchArtist({ onSuccess: handleSuccess }));
  };

  const handleSuccess = (redirectTo) => {
    if (redirectTo) {
      router.push(redirectTo);
    }
  };

  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const dropdownItems = items.map((item) => (
    <Option key={item.key} value={item.path}>
      {item.label}
    </Option>
  ));

  const handleDropdownChange = (value) => {
    router.push(value);
  };

  return (
    <ConditionallyRender
      condition={!!user}
      fallback={
        <>
          <AuthPopUp type="in" />
        </>
      }
    >
      <Layout style={{ paddingBottom: 0 }}>
        {isMobileView ? (
          <div className="mt-4 px-2">
            <Select
              defaultValue={redirects[0]}
              value={router.pathname}
              style={{ width: "100%" }}
              onChange={handleDropdownChange}
            >
              {dropdownItems}
            </Select>
          </div>
        ) : (
          <Sider width={250}>
            <ConfigProvider
              theme={{
                components: {
                  Menu: {
                    colorItemBgSelected: "#c1d72e",
                    colorItemTextSelected: "#1a1c1d",
                  },
                },
              }}
            >
              <ConditionallyRender
                condition={collaborator?.role === "collaborator"}
              >
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "white",
                    paddingTop: 20,
                    paddingLeft: 30,
                    paddingRight: 20,
                  }}
                >
                  <h5 style={{ display: "flex", flex: 1 }}>
                    {user?.artistName}
                  </h5>
                  <AiOutlineUserSwitch
                    size={20}
                    style={{ cursor: "pointer" }}
                    onClick={handleSwitchArtist}
                  />
                </div>
              </ConditionallyRender>
              <Menu
                mode="inline"
                defaultSelectedKeys={["0"]}
                selectedKeys={selectedKeys}
                style={{ height: "100%", paddingTop: 40 }}
                items={items}
                theme="light"
                onClick={handleRouteChange}
              />
            </ConfigProvider>
          </Sider>
        )}
        <Content
          style={{
            padding: isMobileView ? "10px" : "0 50px",
            backgroundColor: "white",
          }}
        >
          {children}
        </Content>
      </Layout>
    </ConditionallyRender>
  );
};

export default ArtistLayout;
