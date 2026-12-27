import { DRAWINGS } from './labs/drawings';

const PAPER = '#f2eee7', INK = '#22221f';
const CARD = { width: 196, height: 240, top: 440 };

/** One of the project cards from the homepage. It runs off the bottom edge of the picture. */
function Card({ left, top = CARD.top, background, color, label, children }) {
  return (
    <div style={{ position: 'absolute', left, top, display: 'flex', width: CARD.width, height: CARD.height, borderRadius: 22, background, color, overflow: 'hidden' }}>
      {children}
      <div style={{ position: 'absolute', left: 20, top: 19, display: 'flex', flexDirection: 'column', fontFamily: 'Manrope', fontWeight: 800, fontSize: 27, lineHeight: 1, letterSpacing: -1.7 }}>
        {label.map((line) => <div key={line}>{line}</div>)}
      </div>
    </div>
  );
}

/** The picture of a shared link, 1200 by 630, for ImageResponse from next/og. It has inline styles only, because ImageResponse reads no style sheet. */
export function SharePicture() {
  return (
    <div style={{ position: 'relative', display: 'flex', width: 1200, height: 630, background: PAPER, color: INK, fontFamily: 'DM Sans', fontWeight: 500, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 56, top: 42, display: 'flex', fontSize: 32 }}>
        Lokesh Dhakar
        <div style={{ padding: '0 14px', color: '#9c9992' }}>/</div>
        Founding & full-stack engineer
      </div>

      <div style={{ position: 'absolute', left: 28, top: 102, display: 'flex', fontFamily: 'Manrope', fontWeight: 800, fontSize: 356, lineHeight: 0.85, letterSpacing: -37.4 }}>Lokesh</div>
      <div style={{ position: 'absolute', left: 1092, top: 342, width: 52, height: 48, background: '#3148d5' }} />

      <div style={{ position: 'absolute', left: 56, bottom: 48, display: 'flex', flexDirection: 'column', fontFamily: 'Manrope', fontWeight: 500, fontSize: 42, lineHeight: 1.2, letterSpacing: -1.9 }}>
        <div>Thoughtful products.</div>
        <div style={{ color: '#5e5d58' }}>Built from the ground up.</div>
      </div>

      <Card left={528} background="#b9b5ec" color="#1e2030" label={['knowledge', 'graphs']}>
        <svg width={CARD.width} height={CARD.height} viewBox="0 0 196 240" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d="M106 140 20 112M106 140 182 84M106 140 188 196M106 140 30 216" stroke="#7370ba" strokeWidth="2" fill="none" />
          <circle cx="20" cy="112" r="27" fill="#d4d0f4" stroke="#7774ba" strokeWidth="2" />
          <circle cx="182" cy="86" r="27" fill="#c8c3f2" stroke="#7774ba" strokeWidth="2" />
          <circle cx="184" cy="192" r="24" fill="#e7ddf4" stroke="#7774ba" strokeWidth="2" />
          <circle cx="106" cy="140" r="41" fill="#2734a2" />
          <path d="M106 117V163M83 140H129M89.7 123.7 122.3 156.3M122.3 123.7 89.7 156.3" stroke="#d9d6ff" strokeWidth="5" fill="none" />
        </svg>
      </Card>

      <Card left={738} top={420} background="#2d45bb" color="#fff" label={['applied', 'AI']}>
        <div style={{ position: 'absolute', left: 74, top: 66, width: 146, height: 146, borderRadius: 73, background: 'radial-gradient(circle at 30% 25%, #e6adbf, #8496ea 35%, #243ab0 72%)' }} />
        <div style={{ position: 'absolute', left: 18, top: 98, width: 190, height: 150, display: 'flex', flexDirection: 'column', padding: '22px 20px', borderRadius: 16, background: '#f4f0e9', color: '#24242a', fontFamily: 'Manrope', fontWeight: 800, fontSize: 28, lineHeight: 1.02, letterSpacing: -1.5, transform: 'rotate(-5deg)' }}>
          <div>Ask better</div>
          <div style={{ display: 'flex' }}>questions<div style={{ color: '#3c52dc' }}>.</div></div>
        </div>
      </Card>

      <Card left={948} background="#24232d" color="#f2eee7" label={['distributed', 'systems']}>
        <svg width="138" height="138" viewBox="0 0 120 120" stroke="#c5c0ed" strokeWidth="1.8" fill="none" style={{ position: 'absolute', left: 31, top: 70 }}>
          <path d={DRAWINGS.route.line} />
          <path d={DRAWINGS.route.solid} fill="#c5c0ed" />
        </svg>
      </Card>
    </div>
  );
}
