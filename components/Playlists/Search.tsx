import React from "react";
import { Button, Form } from "react-bootstrap";

const Search = ({ searchQuery, setSearchQuery, performSearch }) => {
  return (
    <Form
      className="stickySearch"
      style={{
        marginRight: 20,
      }}
      onSubmit={performSearch}
    >
      <Form.Control
        type="text"
        placeholder="Search playlists by title"
        onChange={(e) => setSearchQuery(e.target.value)}
        value={searchQuery}
        style={{
          backgroundColor: "rgb(49, 52, 56)",
          borderColor: "rgb(110, 115, 119)",
        }}
      />
      <Button
        variant="default"
        className="btnMainLarge stickyBtn"
        type="submit"
      >
        Search
      </Button>
    </Form>
  );
};

export default Search;
