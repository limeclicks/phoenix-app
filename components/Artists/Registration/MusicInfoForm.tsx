import React from "react";
import { Row, Col, Form, Input, Button, Space } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";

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
                        }
                      ]}
                      label={`Track Link ${index + 1}`}
                    >
                      <Input placeholder={`Track Link ${index + 1}`} />
                    </Form.Item>
                    <MinusCircleOutlined onClick={() => remove(field.name)} />
                  </Space>
                ))}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    icon={<PlusOutlined />}
                  >
                    Add more
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
        </Col>
      </Row>
    </>
  );
};

export default MusicInfoForm;
