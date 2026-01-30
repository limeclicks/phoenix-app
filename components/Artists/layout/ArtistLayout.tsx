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
import { getProfile } from "../../../store/services/profile";
import { isEmpty } from "lodash";

const { Content, Sider } = Layout;
const { Option } = Select;

const ArtistLayout = ({ children, page = "agreement", step = 0 }) => {
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const user = auth?.user;
  const collaborator = auth?.collaborator;
  const profiler = useSelector((state: RootState) => state.profile);

  useEffect(() => {
    // @ts-ignore
    dispatch(fetchProfile());
    // @ts-ignore
    dispatch(getProfile());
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
    1: "/artists/contact",
    2: "/artists/profiles",
    3: "/artists/partner",
    4: "/artists/music",
    5: "/artists/payment",
    6: "/artists/security",
    7: "/artists/faqs",
  };

  useEffect(() => {
    if (user && user.status !== "accepted") {
      dispatch(
        setNotification({
          message: "Please accept agreement!",
          description: "You must accept the agreement before continuing.",
          type: "error",
        })
      );
      router.push("/artists/agreement");
      return;
    }

    if (user && isEmpty(user.address)) {
      dispatch(
        setNotification({
          message: "Please add contact info!",
          description: "Please provide contact info before continuing.",
          type: "error",
        })
      );
      router.push("/artists/contact");
      return;
    }

    if (user && user.profileCount === 0) {
      dispatch(
        setNotification({
          message: "Please create profile!",
          description: "You must need atleast one profile before continuing.",
          type: "error",
        })
      );
      router.push("/artists/profile");
      return;
    }
  }, [user, profiler.loading]);

  const isCollaborator = collaborator?.role === "collaborator";

  useEffect(() => {
    if (isCollaborator && router.pathname.includes("/artists/payment")) {
      dispatch(
        setNotification({
          message: "Access denied!",
          description: "Collaborators do not have access to Payment Info.",
          type: "error",
        })
      );
      router.push("/artists/music");
    }
  }, [isCollaborator, router.pathname]);

  const items = [
    { label: "Agreement", path: "/artists/agreement" },
    { label: "Contact Info", path: "/artists/contact" },
    { label: "Artist", path: "/artists/profiles" },
    { label: "Writers & Publishers", path: "/artists/partner" },
    { label: "Music", path: "/artists/music" },
    ...(!isCollaborator
      ? [{ label: "Payment Info", path: "/artists/payment" }]
      : []),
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
    const pathname = router.pathname;
    const match = items.find((item) => pathname.includes(item.path));
    return match ? [match.key] : [];
  }, [router.pathname, items]);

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
          <div
            // className="mt-4 px-2"
            style={{
              marginTop: "1.5rem",
              paddingLeft: "0.5rem",
              paddingRight: "0.5rem",
            }}
          >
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
