import { useRouter } from "next/router";
import React, { MouseEventHandler, useState } from "react";
import { Form, Button, Input } from "antd";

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
    let query: ISearchQuery[] = [];
    if (searchValue != "") {
      query.push({ key: searchValue, value: searchValue });
      let searchTerm = searchValue;
      if (isUrl(searchTerm)) {
        const checkYoutubeRegex =
          /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)/i;
        if (checkYoutubeRegex.test(searchTerm)) {
          const regex =
            /^(?:https?:\/\/)?(?:www\.)?(?:m\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([\w-]{11})(?:\S+)?$/;
          const youtubeId = searchTerm.replace(regex, "$1");
          searchTerm = `https://www.youtube.com/watch?v=${youtubeId}`;
        }
        query[0].type = "similar";
        query[0].value = `url:${searchTerm}`;
      } else {
        query[0].type = "free";
      }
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
    router.push(`/search?query=${JSON.stringify(query)}&sort=null`);
  };

  const isUrl = (s) => {
    var regexp =
      /(http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return regexp.test(s);
  };

  return (
    <Form
      className="stickySearch searchFormMain"
      onFinish={(e) => {
        handleSearch(e);
      }}
    >
      <Input
        type="text"
        placeholder={placeholder}
        value={searchValue}
        className="form-control" // Add this line
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
      />
      <Button
        type="primary"
        htmlType="submit"
        className="btnMainLarge stickyBtn"
        onClick={(e) => handleSearch(e)}
      >
        Search
      </Button>
    </Form>
  );
};

interface ISearchQuery {
  SFXcount?: number;
  _id?: string;
  key: string;
  value: string;
  type?: string;
  count?: number;
  meta?: [];
  __v?: number;
}

export default LinkSearch;
