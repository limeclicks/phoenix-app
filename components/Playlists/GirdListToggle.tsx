import { TableOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { Radio } from "antd";
import React from "react";

const GirdListToggle = ({ value, onChange }) => {
  return (
    <Radio.Group value={value} buttonStyle="solid" onChange={onChange}>
      <Radio.Button value="grid">
        <TableOutlined />
      </Radio.Button>
      <Radio.Button value="list">
        <UnorderedListOutlined />
      </Radio.Button>
    </Radio.Group>
  );
};

export default GirdListToggle;
