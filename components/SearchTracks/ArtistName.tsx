import React from "react";
import Link from "next/link";

interface IArtistProps {
  artist: string;
  performedBy: string;
}

const ArtistName = ({ artist, performedBy }: IArtistProps) => {

  return (
    <p>
      <Link href={`/search?query=[{"key":"${artist}","value":"${performedBy}","type":"performedBy","meta":[]}]&sort={"featured":-1,"createdAt":-1}`} >
        {artist}
      </Link>
    </p>
  );
};

export default ArtistName;
