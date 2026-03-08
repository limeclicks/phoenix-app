import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Drawer } from "antd";
import { AppDispatch, RootState } from "../../store";
import {
  setCommercialOption,
  setDrawerStatus,
  setOption,
  setOptionSelected,
} from "../../store/checkoutSlice";
import CheckoutCard from "./Card";
import PurchaseOption from "./PurchaseOption";
import Back from "./Back";
import Commercial from "./Commercial";
import StripePopup from "./StripePopup";
import { getPlans } from "../../store/services/checkout";
import ContactPopUp from "../Contact/ContactPopUp";
import useWindowResize from "../../hooks/useWindowSize";
import MaaS from "./MaaS";
import Image from "next/image";
import personal from "../../images/redesign/personal.svg";
import commercial from "../../images/redesign/commercial.svg";
import maas from "../../images/redesign/maas.svg";

const CheckoutDrawer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const isMobile = useWindowResize();
  const { drawer, option, optionSelected, currentTrack } = useSelector(
    (state: RootState) => {
      return state.checkout;
    }
  );

  const { user } = useSelector((state: RootState) => {
    return state.auth;
  });

  const onClose = () => {
    dispatch(setDrawerStatus(false));
  };
  const handleBackClick = () => {
    dispatch(setOptionSelected(false));
    dispatch(setCommercialOption("Commercial"));
  };

  const handleClick = (option) => {
    dispatch(setOptionSelected(true));
    dispatch(getPlans());
    dispatch(setOption(option));
  };
  const options = [
    {
      heading: "Personal",
      description:
        "Unlimited music for creating and publishing videos on your personal channels.",
      optionIcon: (
        <Image
          src={personal}
          alt="personal"
          width={30}
          style={{
            marginBottom: 10,
          }}
        />
      ),
    },
    {
      heading: "Commercial",
      description: "Unlimited music for businesses or freelancers.",
      optionIcon: (
        <Image
          src={commercial}
          alt="commercial"
          width={30}
          style={{
            marginBottom: 10,
          }}
        />
      ),
    },
    {
      heading: "MaaS",
      description:
        "Integrate music within your app, metaverse, game, or website.",
      optionIcon: (
        <Image
          src={maas}
          alt="maas"
          width={30}
          style={{
            marginBottom: 10,
          }}
        />
      ),
    },
  ];
  const header = (
    <>
      <h5 style={{ paddingLeft: 5, margin: 0 }}>
        {currentTrack?.title?.toUpperCase()}
      </h5>
      <p style={{ paddingLeft: 5, fontWeight: 400, margin: 0 }}>
        {currentTrack?.artist}
      </p>
    </>
  );

  return (
    <Drawer
      title={header}
      placement="right"
      // @ts-ignore
      onClose={onClose}
      open={drawer}
      mask={false}
      className="custom-drawer checkout-drawer"
      width={isMobile ? "100%" : "520px"}
    >
      <div style={{ margin: "0px 20px 10px 20px" }}>
        <h2
          style={{
            marginBottom: "0.5rem",
            lineHeight: "1.2",
          }}
        >
          Choose Your Plan:{" "}
        </h2>

        {!optionSelected && (
          <div>
            <p> What type of content are you creating?</p>

            {options?.map((option) => {
              return (
                <CheckoutCard
                  heading={option.heading}
                  description={option.description}
                  optionIcon={option.optionIcon}
                  onClick={handleClick}
                  key={option.heading}
                />
              );
            })}
          </div>
        )}
        {optionSelected && <Back onClick={handleBackClick} />}
        {optionSelected && option == "Personal" && (
          <PurchaseOption type="personal" />
        )}
        {optionSelected && option == "Commercial" && <Commercial />}
        {optionSelected && option == "MaaS" && <MaaS />}
      </div>
      <StripePopup />
      <ContactPopUp />
    </Drawer>
  );
};

export default CheckoutDrawer;
