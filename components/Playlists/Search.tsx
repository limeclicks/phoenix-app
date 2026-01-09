import React from "react";
import { Button, Form, Input } from "antd";

const Search = ({ searchQuery, setSearchQuery, performSearch }) => {
  return (
    <Form
      className="stickySearch "
      style={{
        marginRight: 20,
      }}
      onFinish={performSearch}
    >
      <Input
        type="text"
        className="playlist-search-input"
        placeholder="Search playlists by title"
        onChange={(e) => setSearchQuery(e.target.value)}
        value={searchQuery}
      />
      <Button
        type="primary"
        className="btnMainLarge stickyBtn"
        htmlType="submit"
      >
        Search
      </Button>
    </Form>
  );
};

export default Search;
