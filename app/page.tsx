'use client'

import { Typography } from "@mui/material";
import Image from "next/image";

export default function Home() {
  return (
    <main className="home-page">

    <section className="map-section">

      <Image
        src="/images/dragons-flight-path.png"
        alt="Dragon's Flight Path"
        // 1102 x 1700
        height={1102}
        width={1700}
        priority
        sizes="100vw"
        className="background-image"
      />

      <div className="map-overlay">
        {/* map components */}
      </div>

    </section>

    <section className="home-content">
      <Typography variant="h1">
        Destruction's Light Tracker
      </Typography>

      <Typography variant="body1">
        Hello World!
        Sphinx of black quartz judge my vow.
      </Typography>

      <Typography variant="quoteText">
        Random quote about something.
      </Typography>

      <Typography variant="button">
        Numbers: 1 2 3 4 5 6 7 8 9 0
      </Typography>

    </section>
    </main>
  );
}
