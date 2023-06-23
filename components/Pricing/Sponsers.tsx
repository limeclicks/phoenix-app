import Image from "next/image";
import React from "react";
import pricingStyles from "../../styles/Pricing.module.scss";
import amazon from "../../images/amazon.svg";
import disnep from "../../images/Disnep.svg";
import hbo from "../../images/HBO.svg";
import mailchimp from "../../images/mailchimp.svg";
import nbc from "../../images/NBC.svg";
import netflix from "../../images/netflix.svg";
import vice from "../../images/vice.svg";
const Sponsers = () => {
  return (
    <section className={pricingStyles.brandStripWrapper}>
      <div className="fixed-container">
        <div className="brandsStrip">
          <Image src={amazon} alt="Amazon" className="heroBrand" />
          <Image
            src={mailchimp}
            alt="Mailchimp"
            className="heroBrand mailChimp"
          />
          <Image src={disnep} alt="Disnep" className="heroBrand" />
          <Image src={hbo} alt="HBO" className="heroBrand" />
          <Image src={netflix} alt="NETFLIX" className="heroBrand" />
          <Image src={nbc} alt="NBC" className="heroBrand" />
          <Image src={vice} alt="VICE" className="heroBrand" />
        </div>
      </div>
    </section>
  );
};

export default Sponsers;
