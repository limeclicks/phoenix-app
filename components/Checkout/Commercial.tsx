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
import Image from "next/image";
import commercial from "../../images/redesign/commercial.svg";

const headingsArr = ["Commercial", "Web Only", "Under 50 Employees"];

const Commercial = () => {
  const { commercialOption } = useSelector(
    (state: RootState) => state.checkout
  );
  const dispatch = useDispatch();
  const handleClick = (heading: string) => {
    if (heading == "Over 50 Employees" || heading == "Expanded Rights") {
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
          className="plan-steps"
          onClick={() => dispatch(setCommercialOption(heading))}
        >
          <p>{heading}</p>
          <span>
            <Image
            src={commercial}
            alt="commercial"
            width={30}/>
          </span>
        </div>
      );
    });
  };
  return (
    <div>
      <div className="steps-selected-main">
        {renderHeadings()}
      </div>
      {commercialOption == "Commercial" && (
        <>
          <p
            style={{
              fontSize: 16,
              fontWeight: 600,
              marginTop: 25,
              marginBottom: 25,
            }}
          >
            {" "}
            What type of content are you creating?
          </p>
          <CheckoutCard
            heading="Web Only"
            description="Commercial License"
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Expanded Rights"
            description="Film, TV, VOD and other"
            onClick={handleClick}
          />
        </>
      )}
      {commercialOption == "Web Only" && (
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
            heading="Under 50 Employees"
            description="Commercial License"
            onClick={handleClick}
          />
          <CheckoutCard
            heading="Over 50 Employees"
            description="Film, TV, VOD and other"
            onClick={handleClick}
          />
        </>
      )}
      {commercialOption == "Under 50 Employees" && (
        <>
          <div style={{ marginTop: 25 }}>
            <PurchaseOption type="commercial" />
          </div>
        </>
      )}
    </div>
  );
};

export default Commercial;
