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

const headingsArr = ["Commercial", "Personal Rights", "Small Business"];

const MaaS = () => {
  const { commercialOption } = useSelector(
    (state: RootState) => state.checkout
  );
  const dispatch = useDispatch();
  const handleClick = (heading: string) => {
    if (heading == "Medium / Large Business" || heading == "Commercial Rights") {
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
            description="Our users are individuals. They will only need rights for their personal media or streaming."
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Commercial Rights"
            description="Our users may be businesses and /or they can use the music for business purposes."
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
            heading="Small Business"
            description="The company makes less than 2.5 Million USD per year and has fewer than 5 million users."
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Medium / Large Business"
            description="The company makes more than 2.5 Million USD per year AND / OR has more than 5 million users."
            onClick={handleClick}
          />
        </>
      )}
      {commercialOption == "Small Business" && (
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
