import React, { useEffect, useState } from "react";
import { Form, Switch, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";
import userStyle from "../../styles/User.module.scss";
import { setLoadingStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";
import { isEmpty } from "lodash";
import { setDrawerStatus } from "../../store/checkoutSlice";

const Settings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((state: RootState) => state.auth);
  const [youtubeWhiteListing, setYoutubeWhiteListing] = useState(false);
  const [marketingEmail, setMarketingEmail] = useState(false);
  const [youtubeClearedContent, setYoutubeClearedContent] = useState(false);

  useEffect(() => {
    if (user) {
      setYoutubeWhiteListing(user?.youtubeWhiteListing);
      setMarketingEmail(user?.marketingEmail);
      setYoutubeClearedContent(user?.youtubeClearedContent);
    }
  }, [user]);

  const onFinish = (values: any) => {
    values.youtubeWhiteListing = youtubeWhiteListing;
    values.marketingEmail = marketingEmail;
    values.youtubeClearedContent = youtubeClearedContent;
    dispatch(setLoadingStatus(true));
    dispatch(updateProfile(values));
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const needCheckoutDrawer = () => {
    return (
      user?.stripeSubscriptionStatus != "active" &&
      window.location.hostname === process.env.ownStoreUrl
    );
  };

  return (
    <div>
      {user && (
        <Form
          name="Profile Info"
          layout="inline"
          autoComplete="off"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{ ...user }}
        >
          <Form.Item
            label=""
            valuePropName="checked"
            name="youtubeWhiteListing"
          >
            <Switch
              disabled={isEmpty(user.youtubeUrl)}
              checked={youtubeWhiteListing}
              onChange={setYoutubeWhiteListing}
              onClick={() => {
                if (needCheckoutDrawer()) {
                  dispatch(setDrawerStatus(true));
                }
              }}
            />
            <span className="profile-settings-switch-span">
              YouTube whitelisting Enabled
            </span>
            <OverlayTrigger
              overlay={
                <Tooltip>
                  If you&#39;re monetizing your YouTube channel, please add your
                  YouTube URL to the Profile Info, enable this whitelisting
                  toggle and click Update Settings.
                </Tooltip>
              }
            >
              <a className={userStyle.info}></a>
            </OverlayTrigger>
          </Form.Item>
          <Form.Item label="" valuePropName="checked" name="youtubeClearedContent">
            <Switch checked={youtubeClearedContent} onChange={setYoutubeClearedContent} />
            <span className="profile-settings-switch-span">
              Show YouTube Cleared Content
            </span>
            <OverlayTrigger
              overlay={
                <Tooltip>
                  Enable this option to view music that has been pre-cleared for use on YouTube. This helps you find tracks that are ready to use in your YouTube videos.
                </Tooltip>
              }
            >
              <a className={userStyle.info}></a>
            </OverlayTrigger>
          </Form.Item>
          <Form.Item label="" valuePropName="checked" name="marketingEmail">
            <Switch checked={marketingEmail} onChange={setMarketingEmail} />
            <span className="profile-settings-switch-span">
              Receive marketing emails from Audiosocket
            </span>
          </Form.Item>
          <div className="col-md-12 pt-3 text-center">
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                className="btn btnMainLarge"
                loading={loading}
                style={{ color: "#1a1c1d" }}
              >
                Update Settings
              </Button>
            </Form.Item>
          </div>
        </Form>
      )}
    </div>
  );
};

export default Settings;
