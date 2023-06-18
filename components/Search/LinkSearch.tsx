import { useRouter } from "next/router";
import React, { MouseEventHandler, useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const LinkSearch = ({
  placeholder = "Enter a keyword, YouTube link, or Spotify song link…",
  genre,
  vocal,
  filtersAndKeyswords = false,
}) => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: any) => {
    e.preventDefault();
    let query = [{ key: searchValue, value: searchValue, type: "" }] as any[];
    if (searchValue.includes("http")) {
      query[0].type = "similar";
    } else {
      query[0].type = "free";
    }
    if (filtersAndKeyswords) {
      if (genre != "") {
        query.push({
          SFXcount: 0,
          _id: "63d75f57a2ab1faad3d7fbb7",
          key: genre,
          value: genre.toLowerCase(),
          type: "genres",
          count: 625,
          __v: 0,
        });
      }
      if (vocal != "") {
        query.push({
          SFXcount: 0,
          _id: "63d75f5ba2ab1faad3d7fc1d",
          key: vocal,
          value: vocal.toLowerCase(),
          type: "vocals",
          count: 147,
          meta: [],
          __v: 0,
        });
      }
    }
    router.push(
      `https://www.audiosocket.net/search?query=${JSON.stringify(
        query
      )}&sort=null`
    );
  };
  return (
    <Form
      className="stickySearch"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <Form.Control
        type="text"
        placeholder={placeholder}
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
      />
      <Button
        variant="default"
        type="submit"
        className="btnMainLarge stickyBtn"
        onClick={(e) => handleSearch(e)}
      >
        Search
      </Button>
    </Form>
  );
};

export default LinkSearch;
