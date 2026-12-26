import "./labshelf.css";
import { Art, Rings, Star } from "./drawings";
import { LabFinder } from "./lab-finder";
import { countdownOf, countLabel, LABS, linkTo, list, opensLong } from "./labs.mjs";

function Labels({ left, right }) {
  return <div className="ls-labels"><p className="ls-label">{left}</p><p className="ls-meta">{right}</p></div>;
}

function LabCard({ lab, n }) {
  const href = linkTo(lab), countdown = countdownOf(lab), titleId = `lab-${lab.id}`;
  const poster = (
    <>
      <span className="ls-poster-name">
        {lab.wordmark.map((word, i) => <span key={word}>{word}{i === lab.wordmark.length - 1 && <i className="ls-stop">.</i>}</span>)}
      </span>
      <Art name={lab.drawing} />
      {href && <span className="ls-poster-arrow">↗</span>}
    </>
  );
  return (
    <article className="ls-lab" aria-labelledby={titleId}>
      {/* The poster repeats the button below, so keyboards and screen readers skip it. */}
      {href ? <a className={`ls-poster ls-${lab.color}`} href={href} tabIndex={-1} aria-hidden="true">{poster}</a> : <div className={`ls-poster ls-${lab.color}`} aria-hidden="true">{poster}</div>}
      <Labels left={`${String(n).padStart(2, "0")} / ${lab.subject}`} right={lab.level} />
      <h3 className="ls-lab-title" id={titleId}><span className="ls-hidden">{lab.name}: </span>{lab.title[0]}<span>{lab.title[1]}</span></h3>
      <p className="ls-about">{lab.about}</p>
      <dl className="ls-inside">{lab.inside.map((x) => <div key={x.what}><dt>{x.what}</dt><dd>{x.count}</dd></div>)}</dl>
      <p className="ls-state ls-small">{lab.state.kind && <span className={`ls-badge ls-${lab.state.kind}`}>{lab.state.kind === "complete" ? "Complete" : "Growing"}</span>}{lab.state.note}</p>
      <p className="ls-go ls-row">{href ? <a className="ls-btn" href={href}>Open {lab.name}<i aria-hidden="true">↗</i></a> : <span className="ls-soon">{opensLong(lab)}</span>}{countdown && <a className="ls-link" href={countdown}>See the countdown<i aria-hidden="true">↗</i></a>}</p>
    </article>
  );
}

export function Labshelf() {
  return (
    <div className="labshelf">
      <section className="ls-band ls-hero">
        <Labels left="Hands-on courses" right={list(LABS.map((l) => l.subject))} />
        <h1 className="ls-wordmark"><span>labshelf</span><i className="ls-stop ls-drop">.</i></h1>
        <div className="ls-hero-foot">
          <p className="ls-claim">Open a lab.<span>Take software apart.</span></p>
          <div className="ls-hero-act">
            <p>Each lab is a course about one piece of software behind big websites. You change something, see what happens, and learn why.</p>
            <div className="ls-row">
              <a className="ls-btn" href="#labs">Choose a lab<i aria-hidden="true">↓</i></a>
              <a className="ls-link" href="#find">Not sure which one?<i aria-hidden="true">↓</i></a>
            </div>
          </div>
        </div>
      </section>

      <section className="ls-band ls-stone" id="labs">
        <Labels left="01 / The labs" right={countLabel()} />
        <h2 className="ls-hidden">The labs</h2>
        <div className={`ls-labs${LABS.length % 2 ? " ls-odd" : ""}`}>{LABS.map((lab, i) => <LabCard key={lab.id} lab={lab} n={i + 1} />)}</div>
      </section>

      <div className="ls-pad">
        <section className="ls-panel ls-dark" id="find">
          <p className="ls-label">02 / Find yours</p>
          <h2 className="ls-pair">Start with a question.<span>Then go and try it.</span></h2>
          <LabFinder />
        </section>
      </div>

      <section className="ls-band" id="how">
        <Labels left="03 / How it works" right="The same in every lab" />
        <div className="ls-intro">
          <h2 className="ls-pair">Do something.<span>Then it makes sense.</span></h2>
          <p className="ls-lead">You don’t have to install anything or sign up. Everything runs in your browser.</p>
        </div>
        <ol className="ls-steps">
          <li><span className="ls-meta">Read</span><h3>One idea at a time</h3><p className="ls-small">Short lessons in plain words, from the basics up.</p></li>
          <li><span className="ls-meta">Try</span><h3>A model you can break</h3><p className="ls-small">Crash a server or fill its memory. Nothing real gets hurt.</p></li>
          <li><span className="ls-meta">Check</span><h3>See if you got it</h3><p className="ls-small">Small questions show what you understood. Each lab saves your place in your browser.</p></li>
        </ol>
      </section>

      <section className="ls-band ls-flush">
        <div className="ls-trust">
          <div className="ls-trust-text">
            <p className="ls-label">04 / What you can trust</p>
            <h2 className="ls-pair">Independent.<span>And open about the limits.</span></h2>
            <p>The makers of these products didn’t build the labs. Lessons follow one exact version and link to their sources. Every model says what it leaves out.</p>
          </div>
          <div className="ls-slip">
            <p className="ls-meta">What the lessons follow</p>
            <dl>{LABS.map((lab) => <div key={lab.id}><dt>{lab.name}</dt><dd>{lab.version}</dd></div>)}</dl>
          </div>
          <Star size={150} />
        </div>
      </section>

      <section className="ls-band ls-night ls-dark">
        <Rings />
        <Labels left="Your turn" right="No sign-up" />
        <div className="ls-closing">
          <h2 className="ls-pair">What will<span>you take apart</span><b>first?</b></h2>
          <a className="ls-circle" href="#labs"><span aria-hidden="true">↑</span><span className="ls-hidden">Back to the labs</span></a>
        </div>
        <p className="ls-row ls-ends">{LABS.map((lab) => { const href = linkTo(lab); return href && <a key={lab.id} className="ls-link" href={href}>{lab.name}<i aria-hidden="true">↗</i></a>; })}</p>
        <p className="ls-small ls-note">Independent projects, not made or supported by {list(LABS.map((l) => l.maker.replace(/\.$/, "")), "disjunction")}. The product names belong to their owners.</p>
      </section>
    </div>
  );
}
