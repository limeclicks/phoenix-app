import { Alert, Button, Col, Form, Input, Row, Radio } from "antd";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { getTaxProForm } from "../../../store/services/artist";
import { useRouter } from "next/router";

const TaxInfo = ({ activeTab }) => {
  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const router = useRouter();
  const [form] = Form.useForm();
  const [isUSCitizen, setIsUSCitizen] = React.useState(true);

  useEffect(() => {
    if (user) {
      if (user?.paymentDetails.accountNumber) {
        setIsUSCitizen(true);
      } else if (user?.paymentDetails.paypalEmail) {
        setIsUSCitizen(false);
      } else {
        setIsUSCitizen(true);
      }
    }
  }, [user]);

  const getTaxForm = () => {
    const type = isUSCitizen ? "w9" : "w8ben";
    // @ts-ignore
    dispatch(getTaxProForm(type)).then((res) => {
      window.open(res.payload.url, '_blank');
    });
  };

  return (
    <>
      <Alert
        message=""
        description={`
          A Tax form is required by the US Government, 
          for the payee associated with your account. 
          If you're in the USA, please fill out a W9; if you're an international payee, please fill out a W-8BEN. 
          Commercial forms are also available. You can use the form below to safely provide this information.
        `}
        type="warning"
        style={{
          width: "100%",
          marginBottom: 30
        }}
      />
      <div
        style={{ textAlign: "center", marginBottom: "20px" }}
        key={`RadioGroup${isUSCitizen}`}
      >
        <Radio.Group
          defaultValue={isUSCitizen}
          onChange={(e) => setIsUSCitizen(e.target.value)}
          buttonStyle="solid"
          size="large"
        >
          <Radio.Button value={true}>USA Payments</Radio.Button>
          <Radio.Button value={false}>International Payments</Radio.Button>
        </Radio.Group>
      </div>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <Button
          type="primary"
          style={{ width: "400px" }}
          loading={loading}
          onClick={getTaxForm}
        >
          Fill {isUSCitizen ? "W9" : "W8"} Form Here
        </Button>
      </div>
    </>
  );
};

export default TaxInfo;
