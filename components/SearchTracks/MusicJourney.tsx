import React from "react";
import { Row, Col } from "react-bootstrap";

const MusicJourney = () => {
  return (
    <div className="musical-journey">
      <Row>
          <Col lg={6}>
            <h1>Your Musical Journey Awaits.</h1>
            <p>Discover the perfect soundtrack from our deep and diverse
              catalog of over <span className="bands-text">3,000 indie bands and artists.</span> Search like
              never before with our innovative <span className="ai-text">Al prompt search</span> -simply
              use everyday phrases, sync briefs, scene descriptions, or any
              other ideas to quickly find the right track.</p>
          </Col>
      </Row>
  </div>
  );
};

export default MusicJourney;
