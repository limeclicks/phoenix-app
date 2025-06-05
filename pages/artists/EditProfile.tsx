import { EditOutlined, UserAddOutlined } from "@ant-design/icons";
import { useRouter } from "next/router";
import React from "react";

const EditProfile = () => {
  const router = useRouter();

  const handleRouteChange = (key: string) => {
    const selectedItemPath = ProfileItems.find(
      (item) => item.key === key
    )?.path;
    if (selectedItemPath) {
      router.push(`/artists/${selectedItemPath}`);
    }
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
      {ProfileItems.map((item) => {
        return (
          <div
            key={item.key}
            onClick={() => handleRouteChange(item.key)}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              height: "100px",
              width: "100px",
              borderRadius: "50px",
              border: "1px solid black",
              borderStyle: "dashed",
              boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
              cursor: "pointer",
            }}
          >
            {item.icon}
            {item.label}
          </div>
        );
      })}
    </div>
  );
};

export default EditProfile;

const ProfileItems = [
  {
    key: "1",
    label: "New",
    path: "profile",
    icon: <UserAddOutlined />,
  },
  {
    key: "2",
    label: "Edit",
    path: "profile/1222",
    icon: <EditOutlined />,
  },
];
