import React, { useMemo } from "react";
import { Row, Col, Form, Input, Switch, Select } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const ArtistInfoForm = () => {
  const mappings = useSelector((state: RootState) => state.mappings?.mappings);

  const genres = useMemo(() => mappings.filter(mapping => mapping.type === 'genres'), []);

  const options = useMemo(() => {
    return genres.map((genre) => ({
      label: genre.key,
      value: genre._id
    }));
  }, [genres]);

  console.log("options::::::", options);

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
            shouldUpdate={(prevValues, currentValues) => prevValues.otherLicensing 
              !== currentValues.otherLicensing}
            noStyle>
            {({ getFieldsValue }) => {
              return getFieldsValue().otherLicensing === true && (
                <Form.Item
                    label="licensing companies"
                    name="licensingCompanies"
                    help="List comma separated company names"
                    rules={[
                      {
                        required: true,
                        message: "Please enter licensing companies"
                      }
                    ]}
                    hasFeedback
                  >
                    <Input placeholder="License companies" />
                  </Form.Item>
              ) 
            }
          }
          </Form.Item>
        </Col>
      </Row>
      {/* <Col span={24}>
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
      </Col> */}
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            label="Genre"
            name="genre"
            hasFeedback
          >
            <Select
              mode="multiple"
              allowClear
              style={{ width: '100%' }}
              placeholder="Please select"
              onChange={() => {}}
              options={options}
            />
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
