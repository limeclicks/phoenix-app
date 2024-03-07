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
      value: genre.value
    }));
  }, [genres]);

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
      <Row justify='space-between' className="mb-3">
        <Col span={16}>
          <label>Is your music currently repped by any other music licensing companies? If so which?</label>
        </Col>
        <Col span={3}>
          <Form.Item
            name="otherLicensing"
            valuePropName="checked"
            hasFeedback
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>
      <Row justify='space-between'>
        <Col span={18}>
          <label>Interested in being an exclusive artist?</label>
        </Col>
        <Col span={3}>
          <Form.Item
            name="isExclusiveArtist"
            initialValue={true}
            hasFeedback
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-2">
        <Col span={24}>
          <Form.Item 
            shouldUpdate={(prevValues, currentValues) => prevValues.otherLicensing 
              !== currentValues.otherLicensing}
            noStyle>
            {({ getFieldValue }) => {
              return getFieldValue('otherLicensing') === true && (
                <Form.Item
                    label="Licensing companies"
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
