import type { NextPage } from "next";
import Head from "next/head";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import ProfileForm from "../../components/profile/ProfileForm";
import Security from "../../components/profile/Security";
import Settings from "../../components/profile/Settings";
import Subscription from "../../components/profile/Subscription";
import AppSumoSubsInfo from "../../components/profile/AppSumoSubsInfo";
import Channels from "../../components/profile/Channels";
import OtherChannels from "../../components/profile/OtherChannels";
import { Button } from "antd";
import { setDrawerStatus } from "../../store/checkoutSlice";

const Edit: NextPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { store } = useSelector((state: RootState) => state.stores);
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <>
      <Head>
        <title>edit</title>
        <meta name="edit" content="edit" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="boxDivision">
        <div className="boxColumn">
          <div className="boxWithShadow">
            <div className="boxHeading">Profile Info</div>
            <ProfileForm
            //   countries={countries}
            //   states={states}
            //   onCountryChange={handleCountryChange}
            />
          </div>
          <div className="boxWithShadow">
            <div className="boxHeading">WhiteList Youtube Channels</div>
            {
              user?.youtubeWhiteListing ?
                <Channels /> : <div style={{ textAlign: 'center' }} >
                  <Button
                    className="btn btnMainLarge"
                    onClick={() => dispatch(setDrawerStatus(true))}
                  >
                    Purchase Subscription
                  </Button>
                </div>
            }
          </div>
          <div className="boxWithShadow">
            <div className="boxHeading">WhiteList Others</div>
            <OtherChannels />
          </div>
        </div>
        <div className="boxColumn">
          {(store && store.primary) && (
            <div className="boxWithShadow">
              <div className="boxHeading">Subscription</div>
              <Subscription />
            </div>
          )}
          {
            user?.appSumoSubStatus ? <AppSumoSubsInfo /> : <></>
          }
          <div className="boxWithShadow">
            <div className="boxHeading">Settings</div>
            <Settings />
          </div>
          <div className="boxWithShadow">
            <div className="boxHeading">Profile Security</div>
            <Security />
          </div>
        </div>
      </div >
    </>
  );
};

export default Edit;
