import React, { useState } from "react";
import { Divider, Steps } from "antd";
import CheckoutCard from "./Card";

const CommercialSteps: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const onChange = (value: number) => {
    console.log("onChange:", value);
    setCurrent(value);
  };
  const description = (
    <>
      {" "}
      <CheckoutCard
        heading="Web Only"
        description="This is for testing purposes"
        onClick={() => {}}
      />
      <CheckoutCard
        heading="Expanded Rights"
        description="Film, TV, VOD and other"
        onClick={() => {}}
      />
    </>
  );

  return (
    <>
      <Steps
        current={current}
        onChange={onChange}
        items={[
          {
            title: "Step 1",
            description,
          },
          {
            title: "Step 2",
            description,
          },
          {
            title: "Step 3",
            description,
          },
        ]}
      />

      <Divider />

      <Steps
        current={current}
        onChange={onChange}
        direction="vertical"
        items={[
          {
            title: "Step 1",
            description,
          },
          {
            title: "Step 2",
            description,
          },
          {
            title: "Step 3",
            description,
          },
        ]}
      />
    </>
  );
};

export default CommercialSteps;
