import React from "react";
import { Row, Col, Form, Input, Button, Space } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { regex } from "../../../utils/helpers";

const MusicInfoForm = () => {
  return (
    <>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.List name="tracks" initialValue={["", "", "", ""]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <Space
                    key={field.key}
                    style={{ display: "flex", marginBottom: 8 }}
                    className="track-link-space"
                    align="baseline"
                  >
                    <Form.Item
                      {...field}
                      name={[field.name, "text"]}
                      rules={[
                        {
                          required: true,
                          message: `Track Link ${index + 1} Required`
                        },
                        {
                          pattern: regex.linkValidationRegex,
                          message: 'Link is not valid'
                        }
                      ]}
                      label={`Track Link ${index + 1}`}
                    >
                      <Input placeholder={`Track Link ${index + 1}`} />
                    </Form.Item>
                  </Space>
                ))}
              </>
            )}
          </Form.List>
        </Col>
      </Row>
    </>
  );
};

export default MusicInfoForm;
