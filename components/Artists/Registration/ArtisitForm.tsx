import React from "react";
import { Form, Steps, Button, Row, Col } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { setCurrentStep } from "../../../store/authSlice";
import AboutForm from "./AboutForm";
import AdditionalForm from "./AdditionalForm";
import ArtistInfoForm from "./ArtistInfoForm";
import MusicInfoForm from "./MusicInfoForm";

const { Step } = Steps;

const ArtisitForm = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, currentStep } = useSelector(
    (state: RootState) => state.auth
  );

  const steps = [
    {
      title: "About You",
      content: <AboutForm />
    },
    {
      title: "Artist",
      content: <ArtistInfoForm />
    },
    {
      title: "Music",
      content: <MusicInfoForm />
    },
    {
      title: "Additional",
      content: <AdditionalForm />
    }
  ];

  const next = () => {
    form.validateFields().then((values) => {
      dispatch(setCurrentStep(currentStep + 1));
    });
  };

  const prev = () => {
    dispatch(setCurrentStep(currentStep - 1));
  };

  return (
    <Form layout="vertical" name="signup" form={form} className="artists-registration" >
      <Steps labelPlacement="vertical" current={currentStep}>
        {steps.map((item) => (
          <Step key={item.title} title={item.title} />
        ))}
      </Steps>
      <div style={{ margin: "10px 0", width: '100%' }}>{steps[currentStep].content}</div>
      <Row>
        <Col sm={12} xs={24}>
          {currentStep <= steps.length - 1 && (
            <Button className="default-btn" type="default" onClick={prev}>
              Previouse
            </Button>
          )}
        </Col>
        <Col sm={12} xs={24} style={{ textAlign: "right" }}>
          {currentStep < steps.length - 1 && (
            <Button type="primary" onClick={next}>
              Next
            </Button>
          )}
        </Col>
      </Row>
    </Form>
  );
};

export default ArtisitForm;
