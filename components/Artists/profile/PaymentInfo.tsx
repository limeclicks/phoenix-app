import { Alert, Button, Col, Form, Input, Row, Radio } from "antd";
import React, { useEffect } from "react";
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { useRouter } from "next/router";
import { isEmpty } from "lodash";

const PaymentInfo = ({ activeTab }) => {
  const { user, loading, collaborator } = useSelector((state: RootState) => {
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

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        payee: user?.paymentDetails?.payee,
        paypalEmail: user?.paymentDetails?.paypalEmail,
        bankName: user?.paymentDetails?.bankName,
        routing: user.paymentDetails?.routing,
        accountNumber: user.paymentDetails?.accountNumber
      });
    }
  }, [user, activeTab]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const data = {
        user: {
          paymentDetails: values,
          artistStep: 2
        },
        onSuccess: handleOnSuccess
      };
      //@ts-ignore
      dispatch(updateArtistProfile(data));
    });
  };

  const handleOnSuccess = () => {
    router.push("/artists/partner");
  };

  console.log("Is US",isUSCitizen)

  return (
    <>
      <Alert
        message=""
        description={`
          Please enter your US bank details if you're based in the USA, we offer payment via ACH/Direct Deposit.
          If you're based internationally, please provide your PayPal address or your TransferWise bank details.
        `}
        type="warning"
        style={{
          width: "100%",
          marginBottom: 30
        }}
      />
      <div style={{ textAlign: "center", marginBottom: "20px" }} key={`RadioGroup${isUSCitizen}`}  >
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

      <Form
        form={form}
        name="artist-contact-form"
        layout="vertical"
        className="profile-form-vertical"
        disabled={collaborator ? !collaborator?.invite?.canModify : false}
      >
        {isUSCitizen ? (
          <>
            <Row gutter={12}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="payee"
                  rules={[
                    {
                      required: true,
                      message: "Payee name is required"
                    }
                  ]}
                  label={`Payee Name`}
                  hasFeedback
                >
                  <Input placeholder={`Payee Name`} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="bankName"
                  rules={[
                    {
                      required: true,
                      message: "Bank name is required"
                    }
                  ]}
                  label={`Bank Name`}
                  hasFeedback
                >
                  <Input placeholder={`Bank Name`} />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={12}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="routing"
                  rules={[
                    {
                      required: true,
                      message: "Routing number is required"
                    }
                  ]}
                  label={`Routing`}
                  hasFeedback
                >
                  <Input placeholder={`Routing number is required`} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="accountNumber"
                  rules={[
                    {
                      required: true,
                      message: "Account number is required"
                    }
                  ]}
                  label={`Account Number`}
                  hasFeedback
                >
                  <Input placeholder={`Account Number`} />
                </Form.Item>
              </Col>
            </Row>
          </>
        ) : (
          <Row gutter={12}>
            <Col xs={24}>
              <Form.Item
                label="Paypal Email"
                name="paypalEmail"
                rules={[
                  {
                    required: true,
                    message: "Paypal email is required"
                  },
                  {
                    type: "email",
                    message: "E-mail is not valid"
                  }
                ]}
                hasFeedback
              >
                <Input placeholder="Paypal Email" />
              </Form.Item>
            </Col>
          </Row>
        )}

        <Form.Item>
          <Button
            type="primary"
            onClick={handleOnFinish}
            disabled={
              loading ||
              (collaborator ? !collaborator?.invite?.canModify : false)
            }
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default PaymentInfo;
