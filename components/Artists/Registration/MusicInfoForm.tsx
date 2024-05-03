import React from "react";
import { Row, Col, Form, Input, Space } from "antd";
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
                          pattern: regex.linkValidationRegex,
                          message: 'Link is not valid'
                        },
                        ({ getFieldValue }) => ({
                          validator: (_, value) => {
                            const trackValues = getFieldValue('tracks');
                            console.log("tracks Value:::::", trackValues)
                            const filledTrackCount = trackValues.filter((track) => track?.text && track.text !== "").length;
                            console.log("filledTrackCount:::", filledTrackCount);
                            if (filledTrackCount === 0) {
                              return Promise.reject(`At least one track link is required`);
                            } else if (value && trackValues.filter((track) => track.text === value).length > 1) {
                              return Promise.reject("Track already added");
                            } else {
                              return Promise.resolve();
                            }
                          }
                        })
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
