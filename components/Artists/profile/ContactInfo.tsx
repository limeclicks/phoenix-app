import { Button, Col, Form, Input, Row, Select } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import {
  getCountries,
  getStateByCountryCode,
  regex,
} from "../../../utils/helpers";
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { AppDispatch, RootState } from "../../../store";
import {
  existingProfile,
  updateProfile,
} from "../../../store/services/profile";
import { toast } from "react-toastify";

const ContactInfo = () => {
  const [selectedCountryCode, setSelectedCountryCode] = useState("");

  // const { user, loading, collaborator } = useSelector((state: RootState) => {
  //   return state.auth;
  // });
  const dispatch = useDispatch<AppDispatch>();

  const router = useRouter();

  const { query } = useRouter();
  const profile_id = query.id;
  console.log("getting id in contact info", profile_id);

  const [form] = Form.useForm();

  const { user } = useSelector((state: RootState) => state.auth);
  console.log("user is in contact", user);

  useEffect(() => {
    if (profile_id) {
      //@ts-ignore
      dispatch(existingProfile(profile_id));
    }
  }, [profile_id]);

  const currentProfileData = useSelector((state: RootState) => {
    return state.profile.current;
  });

  //  for prefilled data
  useEffect(() => {
    if (profile_id) {
      form.setFieldsValue({
        // name: currentProfileData?.firstName + " " + currentProfileData?.lastName,
        email: currentProfileData?.email,
        address: currentProfileData?.address,
        countryContact: currentProfileData?.countryContact,
        state: currentProfileData?.state,
        postalCode: currentProfileData?.postalCode,
        phone: currentProfileData?.phone,
        city: currentProfileData?.city,
      });
      if (currentProfileData?.countryContact) {
        const found = countries.find(
          (c) => c.value === currentProfileData.countryContact
        );
        setSelectedCountryCode(found?.code as string);
      }
    }
  }, [currentProfileData]);

  // getting profile response id
  const current_id = useSelector((state: RootState) => {
    return state.profile.current?._id;
  });
  console.log("current id in contact", current_id);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const { artistName, ...updateData } = values; //Remove artistName

      const id = profile_id || current_id;
      // if (!id) {
      //   toast.error("Profile ID is missing!");
      //   return;
      // }

      dispatch(updateProfile({ id, data: updateData }))
        .unwrap()
        .then(() => {
          toast.success("Profile updated successfully");
          router.push("/artists/profile");
        })
        .catch((err: any) => {
          toast.error("Profile update failed");
          console.error("Update error:", err);
        });
    });
  };

  //   form.validateFields().then((values) => {
  //     dispatch(updateArtist(values))
  //       .unwrap()
  //       .then((updatedUser) => {
  //         // updatedUser is the same as state.artist.user
  //         toast.success("Profile updated successfully");
  //         console.log("🎉 state now has:", updatedUser);
  //         router.push("/artists/profile");
  //       })
  //       .catch((err) => {
  //         toast.error("Profile update failed");
  //         console.error("Update error:", err);
  //       });
  //   });
  // };

  // const handleOnFinish = () => {
  //   form.validateFields().then((values) => {
  //     const input = {
  //       ...values,
  //     };
  //     //@ts-ignore
  //     // dispatch(updateArtistProfile(input));
  //     dispatch(updateProfile({ id: current_id, data: input }));
  //     dispatch(setActiveTab(ProfileTabs.Contact)); // 👈 go to Social Info tab
  //   });
  // };

  const countries = useMemo(() => getCountries(), []);
  const states = useMemo(
    () => getStateByCountryCode(selectedCountryCode),
    [selectedCountryCode]
  );

  const handleCountrySelect = (country) => {
    const found = countries.find((c) => c.value === country);
    form.setFieldValue("state", "");
    form.setFieldValue("city", "");
    form.setFieldValue("postalCode", "");
    form.setFieldValue("phone", "");
    setSelectedCountryCode(found?.code as string);
  };

  const handleStateSelect = (state) => {
    form.setFieldValue("city", "");
    form.setFieldValue("postalCode", "");
  };

  return (
    <Form
      form={form}
      name="artist-contact-form"
      layout="vertical"
      className="profile-form-vertical"
      // disabled={collaborator ? !collaborator?.invite?.canModify : false}
    >
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="address"
            rules={[
              {
                required: true,
                message: "Address is required",
              },
            ]}
            label={`Address`}
            hasFeedback
          >
            <Input placeholder={`Address`} />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: "Email is required",
              },
              {
                type: "email",
                message: "The input is not a valid email!",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Email" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="countryContact"
            label="Country"
            rules={[
              {
                required: true,
                message: "Country is required",
              },
            ]}
            hasFeedback
          >
            <Select
              showSearch
              onSelect={(v) => handleCountrySelect(v)}
              options={countries}
            />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12}>
          <Form.Item name="city" label="City">
            <Input placeholder={`City`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="state"
            label="State"
            rules={[
              {
                required: true,
                message: "State is required",
              },
            ]}
            hasFeedback
          >
            <Select
              showSearch
              onSelect={(v) => handleStateSelect(v)}
              options={states}
            />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12}>
          <Form.Item
            name="postalCode"
            rules={[
              {
                required: true,
                message: "Postal code is required",
              },
            ]}
            label={`Postal code`}
            hasFeedback
          >
            <Input placeholder={`Postal code is required`} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="phone"
            rules={[
              {
                required: true,
                message: "Phone number is required",
              },
            ]}
            label={`Phone`}
            hasFeedback
          >
            <Input placeholder={`phone number`} />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item>
        <Button
          type="primary"
          onClick={handleOnFinish}
          // disabled={
          //   loading || (collaborator ? !collaborator?.invite?.canModify : false)
          // }
        >
          Save
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ContactInfo;
