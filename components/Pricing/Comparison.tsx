import Link from "next/link";
import React from "react";

const Comparison = () => {
  return (
    <section className="campareWithCompetitor">
      <div className="blackSection">
        <div className="blackContent">
          <div className="blackHeading">
            <h2 style={{ color: '#fff' }} >It’s not even close.</h2>
          </div>
          <div className="blackPara">
            <p>
              Used by top creators in Film, TV &amp; Advertising, Audiosocket’s
              band &amp; composer roster is the largest &amp; most diverse in
              its class.
            </p>
          </div>
        </div>
      </div>
      <div className="greySection">
        <div className="greyInnerSec">
          <div className="comparisionRow">
            <div className="columnLabel">Provider</div>
            <div className="columnLabel destroyAfterTime">
              Number of tracks in catalog
            </div>
          </div>

          <div className="comparisionRow">
            <div className="columnData provider">Audiosocket</div>
            <div className="columnData trackCount">
              <span className="AsBar">80,000+ Tracks</span>
            </div>
          </div>

          <div className="comparisionRow">
            <div className="columnData provider">Epidemic Sound</div>
            <div className="columnData trackCount">
              <span className="epidemicBar">&nbsp;</span>
            </div>
          </div>

          <div className="comparisionRow">
            <div className="columnData provider">Artlist</div>
            <div className="columnData trackCount">
              <span className="artlistBar">&nbsp;</span>
            </div>
          </div>

          <div className="comparisionRow">
            <div className="columnData provider">Soundstripe</div>
            <div className="columnData trackCount">
              <span className="soundstripeBar">&nbsp;</span>
            </div>
          </div>
        </div>
        <div className="browseMusic">
          <Link href="/search">
            <button className="btn btnMainXlarge">Browse Music</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
