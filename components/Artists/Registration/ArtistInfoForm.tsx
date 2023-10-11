import React from "react";
import { Row, Col, Form, Input, Switch } from "antd";

const ArtistInfoForm = () => {
  return (
    <>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            label="Artist Name"
            name="artistName"
            help="If accepted, this cannot be changed."
            rules={[
              {
                required: true,
                message: "Please enter artist name!"
              }
            ]}
            hasFeedback
          >
            <Input placeholder="First Name" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={12}>
          <Form.Item
            label="Is your music currently repped by any other music licensing companies? If so which?"
            name="otherLicensing"
            valuePropName="checked"
            hasFeedback
          >
            <Switch />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Interested in being an exclusive artist?"
            name="isExclusiveArtist"
            hasFeedback
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            label="Genre"
            name="genre"
            hasFeedback
          >
            <Input placeholder="Select Genre" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            label="Sounds like"
            name="soundsLike"
            help="Who does your band sound like?"
            hasFeedback
          >
            <Input placeholder="Fats Domino, Trombone Shorty, Irina thomas" />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default ArtistInfoForm;
