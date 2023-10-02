import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import {
  setCommercialOption,
  setContactPopup,
  setDrawerStatus,
} from "../../store/checkoutSlice";
import CheckoutCard from "./Card";
import PurchaseOption from "./PurchaseOption";

const headingsArr = ["Commercial", "Personal Rights", "Under 5 Million Users"];

const MaaS = () => {
  const { commercialOption } = useSelector(
    (state: RootState) => state.checkout
  );
  const dispatch = useDispatch();
  const handleClick = (heading: string) => {
    if (heading == "Over 5 Million Users" || heading == "Commercial Rights") {
      dispatch(setContactPopup(true));
      dispatch(setDrawerStatus(false));
      return;
    }
    dispatch(setCommercialOption(heading));
  };

  const renderHeadings = () => {
    const index = headingsArr.indexOf(commercialOption);
    const filteredArray = headingsArr.slice(0, index + 1);

    return filteredArray.map((heading) => {
      return (
        <div
          key={`commercial-${heading}`}
          style={{
            backgroundColor: "#F0F2F4",
            padding: "20px 30px 08px 30px",
            marginBottom: 5,
            overflow: "hidden",
            position: "relative",
            width: "521px",
            left: "-45px",
          }}
          onClick={() => dispatch(setCommercialOption(commercialOption))}
        >
          <p style={{ fontSize: 18, fontWeight: 600 }}>
            { heading === "Commercial" ? 'MaaS' : heading}</p>
        </div>
      );
    });
  };
  return (
    <div>
      {renderHeadings()}
      {commercialOption == "Commercial" && (
        <>
          <p
            style={{
              fontSize: 24,
              fontWeight: 400,
              marginTop: 50,
              marginBottom: 25,
            }}
          >
            {" "}
            What rights will you be granting to your users?
          </p>
          <CheckoutCard
            heading="Personal Rights"
            description="Personal Rights"
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Commercial Rights"
            description="Commercial Rights"
            onClick={handleClick}
          />
        </>
      )}
      {commercialOption == "Personal Rights" && (
        <>
          <p
            style={{
              fontSize: 24,
              fontWeight: 400,
              marginTop: 50,
              marginBottom: 25,
            }}
          >
            What is the size of your company?
          </p>
          <CheckoutCard
            heading="Under 5 Million Users"
            description="Or under 2.5 Million Revenue"
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Over 5 Million Users"
            description="Or under 2.5 Million Revenue"
            onClick={handleClick}
          />
        </>
      )}
      {commercialOption == "Under 5 Million Users" && (
        <>
          <div style={{ marginTop: 25 }}>
            <PurchaseOption type="maas" />
          </div>
        </>
      )}
    </div>
  );
};

export default MaaS;
