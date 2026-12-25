import { LABS, list } from "./labs.mjs";

const COLORS = { lilac: "#C5C0ED", coral: "#FFAB95", leaf: "#C8DB9B", mustard: "#E9CB87", peach: "#F3C7AA" };

/** The picture of a shared link, 1200 by 630, for ImageResponse from next/og. It has inline styles only, because ImageResponse reads no style sheet. */
export function SharePicture() {
  return (
    <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 56, background: "#F2EEE7", color: "#22221F", fontFamily: "DM Sans" }}>
      <div style={{ display: "flex", fontSize: 26, fontWeight: 500 }}>{`Hands-on courses: ${list(LABS.map((l) => l.subject))}`}</div>
      <div style={{ display: "flex", alignItems: "flex-end", fontFamily: "Manrope", fontWeight: 800, fontSize: 210, lineHeight: 0.95, letterSpacing: -19 }}>
        labshelf
        <div style={{ width: 36, height: 36, marginLeft: 19, marginBottom: 19, background: "#3149D8" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Manrope", fontWeight: 500, fontSize: 38, lineHeight: 1.25, letterSpacing: -1.5 }}>
          <div>Open a lab.</div>
          <div style={{ color: "#66625C" }}>Take software apart.</div>
        </div>
        <div style={{ display: "flex" }}>
          {LABS.slice(0, 3).map((lab) => (
            <div key={lab.id} style={{ display: "flex", alignItems: "flex-end", width: 200, height: 150, marginLeft: 16, padding: 18, borderRadius: 18, background: COLORS[lab.color], fontFamily: "Manrope", fontWeight: 800, fontSize: 27, letterSpacing: -1.8 }}>{lab.wordmark.join(" ")}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
