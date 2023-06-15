import { useRouter } from "next/router";
import React, { MouseEventHandler, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const LinkSearch = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: any) => {
    e.preventDefault();
    let query = { key: searchValue, value: searchValue, type: "" };
    if (searchValue.includes("http")) {
      query.type = "similar";
    } else {
      query.type = "free";
    }
    router.push(
      `https://www.audiosocket.net/search?query=[${JSON.stringify(
        query
      )}]&sort=null`
    );
  };
  return (
    <Form className="footerForm" style={{ width: 580 }}>
      <div className="roundedForm">
        <Form.Control
          style={{ height: 45 }}
          type="text"
          className="circularInput default"
          placeholder="Enter a keyword, YouTube link, or Spotify song link…"
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
        />
        <Button
          variant="default"
          type="submit"
          style={{
            position: "absolute",
            top: "49%",
            right: 1,
            transform: "translateY(-49%)",
            backgroundColor: "#c1d72e",
            padding: "9px 33px",
            borderRadius: 29,
            lineHeight: "20px",
            height: 44,
            fontSize: 16,
            fontWeight: 500,
            color: "#1a1c1d",
          }}
          onClick={handleSearch}
        >
          Search
        </Button>
      </div>
    </Form>
  );
};

export default LinkSearch;
