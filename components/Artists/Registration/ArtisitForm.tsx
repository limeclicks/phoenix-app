import React, { useEffect, useState } from "react";
import { Form, Steps, Button, Row, Col } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import { setCurrentStep } from "../../../store/authSlice";
import AboutForm from "./AboutForm";
import AdditionalForm from "./AdditionalForm";
import ArtistInfoForm from "./ArtistInfoForm";
import MusicInfoForm from "./MusicInfoForm";
import { fetchMappings } from "../../../store/services/mappings";
import ConditionallyRender from "../../General/ConditionallyRender";
import { registerArtist } from "../../../store/services/auth";

const { Step } = Steps;

const ArtisitForm = ({ onRegistered }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, currentStep } = useSelector(
    (state: RootState) => state.auth
  );

  const [artistDetails, setArtistDetails] = useState(Array<any>);

  useEffect(() => {
    dispatch(fetchMappings());
    dispatch(setCurrentStep(0));
    form.resetFields();
  }, []);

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
      const artist = [...artistDetails];
      artist[currentStep] = values;
      setArtistDetails(artist);
      dispatch(setCurrentStep(currentStep + 1));
    });
  };

  const prev = () => {
    dispatch(setCurrentStep(currentStep - 1));
  };

  const handleSubmit = () => {
    const flattedDetails = artistDetails.reduce(
      (obj, item) => Object.assign(obj, item), {});
    
    const { licensingCompanies, otherLicensing,tracks, ...rest } = flattedDetails;
    let artist = rest;
    artist = {
      ...artist,
      trackLink: tracks.map(t => t.text),
      password: "12345678$",
      role: 'artist',
    }
    
    if (otherLicensing) {
      artist = {
        ...artist,
        otherLicensing,
        licensingCompanies: licensingCompanies.split(",").map((item) => item.trim()).filter(item => item !== '')
      }
    }

    const body = {
      artist,
      onSuccess: onArtistRegistered,
      onError: onError
    }
    // @ts-ignore
    dispatch(registerArtist(body))
  };

  const onArtistRegistered = (data) => {
    onRegistered();
  }

  const onError = (error) => {
    console.log("error:::", error);
  }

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
          <ConditionallyRender condition={currentStep <= steps.length - 1 && currentStep != 0}>
            <Button className="default-btn" type="default" onClick={prev}>
              Previouse
            </Button>
          </ConditionallyRender>
        </Col>
        <Col sm={12} xs={24} style={{ textAlign: "right" }}>
          <ConditionallyRender condition={currentStep < steps.length - 1} fallback={
            <Button loading={loading} disabled={loading} type="primary" onClick={handleSubmit}>
              Submit
            </Button>
          }>
            <Button type="primary" onClick={next}>
              Next
            </Button>
          </ConditionallyRender>
        </Col>
      </Row>
    </Form>
  );
};

export default ArtisitForm;
