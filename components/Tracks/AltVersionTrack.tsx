import React from "react";
import Accordion from "react-bootstrap/Accordion";
import { Row, Col, AccordionButton} from "react-bootstrap";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import Waveform from "../AudioPlayer/Waveform";
import TrackIcons from "./TrackIcons";
import PlayIcon from "../../images/playIcon.svg";

const AltVersionTrack = () => {
  return (
    <>
     <div className="altVersions">
      <Accordion >
        <AccordionButton>Click me</AccordionButton>
        
      </Accordion>


     </div>
     
   
    </>
  );
};

export default AltVersionTrack;
