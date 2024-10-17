import React, { useEffect } from "react";
import { Alert, Button, Col, Form, Input, Row, Select } from "antd";
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { RootState } from "../../../store";

const { Option } = Select;

const PaymentInfo = ({ activeTab }) => {
  const { user, loading, collaborator } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const [form] = Form.useForm();

  // Watch the values of 'isUSCitizen' and 'paymentMethod' from the form
  const isUSCitizenValue = Form.useWatch("isUSCitizen", form);
  const paymentMethodValue = Form.useWatch("paymentMethod", form);
  const isUSCitizen = isUSCitizenValue === "us";

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        isUSCitizen: user?.paymentDetails?.isUSCitizen,
        paymentMethod: user?.paymentDetails?.paymentMethod,
        payee: user?.paymentDetails?.payee,
        bankName: user?.paymentDetails?.bankName,
        bankAddress: user?.paymentDetails?.bankAddress,
        routing: user?.paymentDetails?.routing,
        accountNumber: user?.paymentDetails?.accountNumber,
        iban: user?.paymentDetails?.iban,
        swift: user?.paymentDetails?.swift,
        wisetag: user?.paymentDetails?.wisetag,
        paypalEmail: user?.paymentDetails?.paypalEmail,
      });
    }
  }, [user]);

  // Reset fields when 'paymentMethod' or 'isUSCitizen' changes
  useEffect(() => {
    // Define fields to reset based on conditions
    const resetFields = () => {
      if (paymentMethodValue === "bank_transfer") {
        if (isUSCitizen) {
          // Reset non-US bank transfer fields
          form.setFieldsValue({
            bankAddress: undefined,
            iban: undefined,
            swift: undefined,
            wisetag: undefined,
            paypalEmail: undefined,
          });
        } else {
          // Reset US bank transfer fields
          form.setFieldsValue({
            routing: undefined,
            accountNumber: undefined,
            paypalEmail: undefined,
          });
        }
      } else if (paymentMethodValue === "paypal") {
        // Reset all other fields
        form.setFieldsValue({
          payee: undefined,
          bankName: undefined,
          bankAddress: undefined,
          routing: undefined,
          accountNumber: undefined,
          iban: undefined,
          swift: undefined,
          wisetag: undefined,
        });
      } else if (paymentMethodValue === "wise") {
        // Reset fields not related to 'wise'
        form.setFieldsValue({
          bankName: undefined,
          bankAddress: undefined,
          routing: undefined,
          accountNumber: undefined,
          iban: undefined,
          swift: undefined,
          paypalEmail: undefined,
        });
      } else {
        // Reset all fields if paymentMethod is undefined or unrecognized
        form.resetFields([
          "payee",
          "bankName",
          "bankAddress",
          "routing",
          "accountNumber",
          "iban",
          "swift",
          "wisetag",
          "paypalEmail",
        ]);
      }
    };

    resetFields();
  }, [paymentMethodValue, isUSCitizen, form]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      // Add the updatedAt field with the current date
      const updatedPaymentDetails = {
        ...values,
        updatedAt: new Date(),
      };
      
      const data = {
        user: {
          paymentDetails: updatedPaymentDetails,
          artistStep: 2,
        },
        onSuccess: handleOnSuccess,
      };
      // @ts-ignore
      dispatch(updateArtistProfile(data));
    });
  };

  const handleOnSuccess = () => {
    router.push("/artists/partner");
  };

  console.log("Is US", isUSCitizen);

  // Additional fields based on 'paymentMethod' and 'isUSCitizen'
  const AdditionalFields = () => {
    if (paymentMethodValue === "bank_transfer") {
      if (isUSCitizen) {
        // Fields for US bank transfer
        return (
          <Row gutter={16}>
            {/* Payee Name */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="payee"
                label="Payee Name"
                rules={[{ required: true, message: "Payee Name is required" }]}
              >
                <Input placeholder="Enter Payee Name" />
              </Form.Item>
            </Col>
            {/* Bank Name */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="bankName"
                label="Bank Name"
                rules={[{ required: true, message: "Bank Name is required" }]}
              >
                <Input placeholder="Enter Bank Name" />
              </Form.Item>
            </Col>
            {/* Routing Number */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="routing"
                label="Routing Number"
                rules={[{ required: true, message: "Routing Number is required" }]}
              >
                <Input placeholder="Enter Routing Number" />
              </Form.Item>
            </Col>
            {/* Account Number */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="accountNumber"
                label="Account Number"
                rules={[{ required: true, message: "Account Number is required" }]}
              >
                <Input placeholder="Enter Account Number" />
              </Form.Item>
            </Col>
          </Row>
        );
      } else {
        // Fields for international bank transfer
        return (
          <Row gutter={16}>
            {/* Payee Name */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="payee"
                label="Payee Name"
                rules={[{ required: true, message: "Payee Name is required" }]}
              >
                <Input placeholder="Enter Payee Name" />
              </Form.Item>
            </Col>
            {/* Bank Name */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="bankName"
                label="Bank Name"
                rules={[{ required: true, message: "Bank Name is required" }]}
              >
                <Input placeholder="Enter Bank Name" />
              </Form.Item>
            </Col>
            {/* Bank Address */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="bankAddress"
                label="Bank Address"
                rules={[{ required: true, message: "Bank Address is required" }]}
              >
                <Input placeholder="Enter Bank Address" />
              </Form.Item>
            </Col>
            {/* IBAN */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="iban"
                label="IBAN"
                rules={[{ required: true, message: "IBAN is required" }]}
              >
                <Input placeholder="Enter IBAN" />
              </Form.Item>
            </Col>
            {/* SWIFT / BIC code */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="swift"
                label="SWIFT / BIC code"
              >
                <Input placeholder="Enter SWIFT / BIC code" />
              </Form.Item>
            </Col>
            {/* Wisetag */}
            <Col xs={24} sm={12}>
              <Form.Item
                name="wisetag"
                label="Wisetag"
              >
                <Input placeholder="Enter Wisetag" />
              </Form.Item>
            </Col>
          </Row>
        );
      }
    } else if (paymentMethodValue === "paypal") {
      // Fields for PayPal
      return (
        <Row gutter={16}>
          {/* PayPal Email Account */}
          <Col xs={24} sm={12}>
            <Form.Item
              name="paypalEmail"
              label="PayPal Email Account"
              rules={[
                { required: true, message: "PayPal email account is required", type: "email" },
              ]}
            >
              <Input placeholder="Enter PayPal Email Account" />
            </Form.Item>
          </Col>
        </Row>
      );
    } else if (paymentMethodValue === "wise") {
      // Fields for Wise
      return (
        <Row gutter={16}>
          {/* Payee Name */}
          <Col xs={24} sm={12}>
            <Form.Item
              name="payee"
              label="Payee Name"
              rules={[{ required: true, message: "Payee Name is required" }]}
            >
              <Input placeholder="Enter Payee Name" />
            </Form.Item>
          </Col>
          {/* Wisetag */}
          <Col xs={24} sm={12}>
            <Form.Item
              name="wisetag"
              label="Wisetag"
              rules={[{ required: true, message: "Wisetag is required" }]}
            >
              <Input placeholder="Enter Wisetag" />
            </Form.Item>
          </Col>
        </Row>
      );
    } else {
      return null;
    }
  };

  return (
    <>
      <Form
        form={form}
        name="artist-contact-form"
        layout="vertical"
        className="profile-form-vertical"
        disabled={collaborator ? !collaborator?.invite?.canModify : false}
        initialValues={user?.paymentDetails}
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="isUSCitizen"
              rules={[
                {
                  required: true,
                  message: "Citizenship is required!",
                },
              ]}
              label="Payment Delivery"
              hasFeedback
            >
              <Select placeholder="Select Citizen Type">
                <Option value="us" key="UsCitizen">
                  USA Payment
                </Option>
                <Option value="nonUS" key="InternationalPayments">
                  International Payment
                </Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              shouldUpdate={(prevValues, currentValues) =>
                prevValues.isUSCitizen !== currentValues.isUSCitizen
              }
            >
              {() => (
                <Form.Item
                  name="paymentMethod"
                  rules={[
                    {
                      required: !!form.getFieldValue("isUSCitizen"),
                      message: "Payment Method is required",
                    },
                  ]}
                  label="Payment Method"
                  hasFeedback
                >
                  <Select
                    placeholder="Select Payment Method"
                    disabled={!form.getFieldValue("isUSCitizen")}
                  >
                    {isUSCitizen ? (
                      <>
                        <Option value="bank_transfer" key="pm1">
                          Bank Transfer (ACH - USA only)
                        </Option>
                        <Option value="wise" key="pm2">
                          WISE (account)
                        </Option>
                        <Option value="paypal" key="pm3">
                          PayPal
                        </Option>
                      </>
                    ) : (
                      <>
                        <Option value="bank_transfer" key="pm1">
                          Bank Transfer (International)
                        </Option>
                        <Option value="paypal" key="pm3">
                          PayPal
                        </Option>
                      </>
                    )}
                  </Select>
                </Form.Item>
              )}
            </Form.Item>
          </Col>
        </Row>

        {/* Render additional fields based on 'paymentMethod' and 'isUSCitizen' */}
        {paymentMethodValue && <AdditionalFields />}

        <Form.Item>
          <Button
            type="primary"
            onClick={handleOnFinish}
            disabled={
              loading || (collaborator ? !collaborator?.invite?.canModify : false)
            }
          >
            Save
          </Button>
        </Form.Item>
      </Form>
      <Alert
        message="DISCLAIMERS"
        description={
          <div>
            {/* Existing content */}
            <p>Our payments are made in <strong>USD</strong>.</p>
            <p>
              If you&apos;re outside of the USA, we can only process the payment via <strong>WISE</strong> (to your bank or WISE account) or via <strong>PayPal</strong>. We recommend WISE as the preferred payment method.
            </p>
            <p>
              To learn which countries/regions/territories WISE can send money to, please consult&nbsp;
              <a href="https://wise.com/help" target="_blank" rel="noopener noreferrer">THIS</a>
              &nbsp;link.
            </p>
            <p>
              To learn which countries/regions/territories PayPal can send money to, please consult&nbsp;
              <a href="https://www.paypal.com/worldwide/" target="_blank" rel="noopener noreferrer">THIS</a>
              &nbsp;link.
            </p>

            {/* New content added below */}
            <p><strong>Where shall we send your Royalties to?</strong></p>
            <p>
              We have a few ways we can pay you, please select your preferred method. If you have any questions, please do not hesitate to reach out at <a href="mailto:artists@audiosocket.com">artists@audiosocket.com</a>.
            </p>
            <p><strong>DISCLAIMERS:</strong></p>
            <p>Our payments are made in <strong>USD</strong>.</p>
            <p>
              If you’re based in the USA, we offer payment via ACH, WISE, or PayPal.
            </p>
            <p>
              If you're outside of the USA, we can only process the payment via <strong>WISE</strong> (to your bank or WISE account) or via <strong>PayPal</strong>. We recommend WISE as the preferred payment method.
            </p>
            <p>
              To learn which countries/regions/territories WISE can send money to, please consult&nbsp;
              <a href="https://wise.com/help" target="_blank" rel="noopener noreferrer">THIS</a>
              &nbsp;link.
            </p>
            <p>
              To learn which countries/regions/territories PayPal can send money to, please consult&nbsp;
              <a href="https://www.paypal.com/worldwide/" target="_blank" rel="noopener noreferrer">THIS</a>
              &nbsp;link.
            </p>
          </div>
        }
        type="warning"
        style={{ width: "100%", marginBottom: 20 }}
      />
    </>
  );
};

export default PaymentInfo;
