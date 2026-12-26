"use client";
import { useState } from "react";
import { Art } from "./drawings";
import { isOpen, LABS, linkTo, opensLong, opensShort } from "./labs.mjs";

/** The questions of all labs, taking turns, so that neighbours come from different labs. */
const most = Math.max(...LABS.map((lab) => lab.questions.length));
const QUESTIONS = Array.from({ length: most }, (_, i) => LABS.flatMap((lab) => (lab.questions[i] ? [{ ...lab.questions[i], lab }] : []))).flat();

export function LabFinder() {
  const [at, setAt] = useState(0);
  const question = QUESTIONS[at];
  const href = linkTo(question.lab, question.path);
  return (
    <div className="ls-finder">
      <div className="ls-asks" role="group" aria-label="Questions">
        {QUESTIONS.map((q, i) => (
          <button key={q.ask} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <span>{q.ask}</span>
            {isOpen(q.lab) ? <i aria-hidden="true">→</i> : <i className="ls-date">{opensShort(q.lab)}</i>}
          </button>
        ))}
      </div>
      <div className={`ls-answer ls-${question.lab.color}`} aria-live="polite">
        <Art name={question.lab.drawing} />
        <p className="ls-label">{question.lab.name} / {question.lab.subject}</p>
        <p className="ls-answer-page">{question.page}<i className="ls-stop">.</i></p>
        <p>{question.answer}</p>
        <p>{href ? <a className="ls-btn" href={href}>Try it<i aria-hidden="true">↗</i></a> : <span className="ls-soon">{opensLong(question.lab)}</span>}</p>
      </div>
    </div>
  );
}
