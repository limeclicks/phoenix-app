import React, { useEffect, useMemo } from "react";
import { ConfigProvider, Layout, Menu, Row } from "antd";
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

const { Sider, Content } = Layout;

const ArtistLayout = ({ children, page = "agreement", step = 0 }) => {
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const user = auth?.user;
  const collaborator = auth?.collaborator;

  // ts-ignore
  useEffect(() => {
    // @ts-ignore
    dispatch(fetchProfile())
  }, [])

  useEffect(() => {
    if(user && user?.role === "collaborator" && !auth?.faliure){
      router.push("/collaborator/artists");
    }
  }, [user?.role])

  useEffect(() => {
    if(!user && !auth.loading && auth.faliure) {
      setTimeout(() => {
        dispatch(setStatus('in'));
      }, 500);
    }
  }, [auth?.faliure, auth?.loading])

  const redirects = {
    0: "/artists/agreement",
    1: "/artists/profile",
    2: "/artists/partner",
    3: "/artists/music",
    4: "/artists/faqs",
  };

  useEffect(() => {
    if (user?.firstName) {
      const artistStep = user?.artistStep ? user.artistStep : 0;
      if ((step > artistStep && step !== 4)) {
        router.push(redirects[artistStep]);
      }
    }
  }, [user?.artistStep, user]);

  const items = [
    { label: "Agreement", path: "/artists/agreement" },
    { label: "Artist", path: "/artists/profile" },
    { label: "Partner", path: "/artists/partner" },
    { label: "Music", path: "/artists/music" },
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
        return ["3"]
      case "faqs":
        return ["4"]
    }
  }, []);

  const handleSwitchArtist = () => {
    // @ts-ignore
    dispatch(switchArtist({
      onSuccess: handleSuccess
    }));
  }

  const handleSuccess = (redirectTo) => {
    if(redirectTo) {
      router.push(redirectTo);
    }
  }

  return (
    <ConditionallyRender condition={!!user} fallback={
      <>
        <AuthPopUp type="in" />
      </>
    }>
      <Layout style={{ paddingBottom: 0 }}> 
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
            <ConditionallyRender condition={collaborator?.role === 'collaborator'}>
              <div style={{ display: 'flex', backgroundColor: 'white', paddingTop: 20, paddingLeft: 30, paddingRight: 20 }}>
                <h5 style={{display: 'flex', flex: 1}}>{user?.artistName}</h5>
                <AiOutlineUserSwitch  size={20} style={{ cursor: 'pointer' }} onClick={handleSwitchArtist}/>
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
        <Content style={{ padding: "0 50px", backgroundColor: 'white' }}>{children}</Content>
      </Layout>
    </ConditionallyRender>
  );
};

export default ArtistLayout;
