import React from "react";
import { capitalize } from "lodash";
import { Col } from "antd";

const TrackMetaInfo = ({ title, collection }: any) => {
  return (
    <>
      <Col md={3} sm={4} xs={8} className="track-meta-info-head">
        <span className="GenresInfoSpan">{title}</span>
      </Col>
      <Col md={5} sm={8} xs={16} className="track-meta-info-value">
        {collection.length > 0
          ? collection
              .map((item) => {
                return capitalize(item);
              })
              .join(", ")
          : "N/A"}
      </Col>
    </>
  );
};

export default TrackMetaInfo;