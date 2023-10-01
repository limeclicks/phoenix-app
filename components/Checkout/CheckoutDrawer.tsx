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
      description: "Personal Website, social media, student work",
    },
    {
      heading: "Commercial",
      description: "Work that can be used by a business or client",
    },
    {
      heading: "MaaS (Music as a Service)",
      description: " Music that can be used by a Company to integrate or sell within their product, app, world, game, etc.",
    },
  ];
  const header = (
    <>
      <h4 style={{ paddingLeft: 5, margin: 0 }}>
        {currentTrack?.title?.toUpperCase()}
      </h4>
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
      width={isMobile ? "100%" : "520px"}
    >
      <div style={{ margin: "0px 20px 10px 20px" }}>
        <h2>Choose Your Plan </h2>

        {!optionSelected && (
          <div style={{ marginTop: 30 }}>
            <p style={{ fontSize: 23, width: "100%" }}>
              {" "}
              What type of content are you creating?
            </p>

            {options?.map((option) => {
              return (
                <CheckoutCard
                  heading={option.heading}
                  description={option.description}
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
        {optionSelected && option == "MaaS (Music as a Service)" && <MaaS />}
      </div>
      <StripePopup />
      <ContactPopUp />
    </Drawer>
  );
};

export default CheckoutDrawer;
