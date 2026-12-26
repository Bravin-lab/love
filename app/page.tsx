 "use client";

import { useState } from "react";

export default function Home() {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className={`scene ${revealed ? "is-revealed" : ""}`}>
      <div className="photo" aria-hidden="true" />
      <div className="shade" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="topline">
        <span className="brand"><span className="brand-dot" /> A LITTLE NOTE</span>
        <span className="top-right">JUST FOR YOU <span>♡</span></span>
      </div>

      <section className="content">
        {!revealed ? (
          <div className="intro" key="intro">
            <div className="eyebrow"><span>✳</span> UNEXPECTED MESSAGE INCOMING</div>
            <p className="tiny-label">hey, you.</p>
            <h1>Can I tell<br />you <em>something?</em></h1>
            <p className="subcopy">I made a tiny corner of the internet<br className="desktop-break" /> just to say a little something to you.</p>
            <button className="reveal-button" onClick={() => setRevealed(true)}>
              <span>Okay, tell me</span><span className="button-icon">↗</span>
            </button>
            <p className="microcopy">no pressure. just a little honesty. ♡</p>
          </div>
        ) : (
          <div className="confession" key="confession">
            <div className="heart-mark">♡</div>
            <div className="eyebrow"><span>✳</span> THE PLOT TWIST</div>
            <p className="tiny-label">so... here goes nothing</p>
            <h1>I think<br />I’m falling<br /><em>for you.</em></h1>
            <p className="love-line">I LOVE YOU. <span>♡</span></p>
            <p className="subcopy confession-copy">
              You make the little things feel a little brighter. I don’t know exactly what happens next, but I wanted you to know that you’re someone really special to me.
            </p>
            <div className="signature">— someone who thinks you’re pretty amazing <span>♡</span></div>
            <button className="again-button" onClick={() => setRevealed(false)}>read it again ↺</button>
          </div>
        )}
      </section>

      <div className="bottomline">
        <span>MADE WITH A LITTLE COURAGE</span>
        <span className="bottom-heart">♥</span>
        <span>THE END? MAYBE NOT.</span>
      </div>

      {revealed && <div className="float-hearts" aria-hidden="true">
        {["♡", "♥", "✳", "♡", "♥", "♡", "✦"].map((heart, i) => <span key={i} style={{ animationDelay: `${i * 0.35}s`, left: `${8 + i * 13}%` }}>{heart}</span>)}
      </div>}
    </main>
  );
}