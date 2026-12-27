/**
 * Drawings on a 120 by 120 sheet, in the color of the text. Each one is two paths:
 * line has an outline only, solid is filled as well.
 */
export const DRAWINGS = {
  // A question among points. The ones inside the ring are the answer.
  nearest: {
    line: "M39 56a23 23 0 1 0 46 0a23 23 0 1 0 -46 0zM22 56a40 40 0 1 0 80 0a40 40 0 1 0 -80 0zM5 56a57 57 0 1 0 114 0a57 57 0 1 0 -114 0zM62 56L50 48M62 56L69 40M62 56L75 64M62 56L55 71M27.4 30a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM89.4 22a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM97.4 70a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM81.4 98a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM23.4 86a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM11.4 56a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM57.4 8a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0zM91.4 46a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0z",
    solid: "M47 48a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM66 40a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM72 64a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM52 71a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM58 52h8v8h-8z",
  },
  // Names on the left, each leading to what is kept under it.
  keyspace: {
    line: "M4 10h30v14h-30zM34 17H50M34 39H50M4 54h30v14h-30zM34 61H50M4 76h30v14h-30zM4 98h30v14h-30zM34 105H50M57 10h26a7 7 0 0 1 7 7a7 7 0 0 1 -7 7h-26a7 7 0 0 1 -7 -7a7 7 0 0 1 7 -7zM57 32h50a7 7 0 0 1 7 7a7 7 0 0 1 -7 7h-50a7 7 0 0 1 -7 -7a7 7 0 0 1 7 -7zM50 54h13v14h-13zM66 54h13v14h-13zM98 54h13v14h-13zM57 98h12a7 7 0 0 1 7 7a7 7 0 0 1 -7 7h-12a7 7 0 0 1 -7 -7a7 7 0 0 1 7 -7zM76 105H86M93 98h12a7 7 0 0 1 7 7a7 7 0 0 1 -7 7h-12a7 7 0 0 1 -7 -7a7 7 0 0 1 7 -7zM10 83H28",
    solid: "M4 32h30v14h-30zM82 54h13v14h-13z",
  },
  // Three records. Each one holds its own values and leads to the others.
  cluster: {
    line: "M40 30a20 20 0 1 0 40 0a20 20 0 1 0 -40 0zM8 86a20 20 0 1 0 40 0a20 20 0 1 0 -40 0zM72 86a20 20 0 1 0 40 0a20 20 0 1 0 -40 0zM50 47L38 69M70 47L82 69M48 86H72M62 26h8v8h-8zM30 82h8v8h-8zM82 82h8v8h-8z",
    solid: "M50 26h8v8h-8zM18 82h8v8h-8zM94 82h8v8h-8z",
  },
  // Free, for labs to come.
  storage: {
    line: "M14 8h92a6 6 0 0 1 6 6v92a6 6 0 0 1 -6 6h-92a6 6 0 0 1 -6 -6v-92a6 6 0 0 1 6 -6zM22 26h46a4 4 0 0 1 4 4v68a4 4 0 0 1 -4 4h-46a4 4 0 0 1 -4 -4v-68a4 4 0 0 1 4 -4zM84 26h14a4 4 0 0 1 4 4v68a4 4 0 0 1 -4 4h-14a4 4 0 0 1 -4 -4v-68a4 4 0 0 1 4 -4zM28 60h34a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-34a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2zM28 82h34a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-34a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2zM86 40H96M86 50H96M86 60H96M86 70H96M18 17H48",
    solid: "M28 38h34a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-34a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z",
  },
  pages: {
    line: "M43 10h56a3 3 0 0 1 3 3v76a3 3 0 0 1 -3 3h-56a3 3 0 0 1 -3 -3v-76a3 3 0 0 1 3 -3zM31 20h56a3 3 0 0 1 3 3v76a3 3 0 0 1 -3 3h-56a3 3 0 0 1 -3 -3v-76a3 3 0 0 1 3 -3zM19 30h56a3 3 0 0 1 3 3v76a3 3 0 0 1 -3 3h-56a3 3 0 0 1 -3 -3v-76a3 3 0 0 1 3 -3zM26 44H66M26 54H58M26 88H66M26 98H50",
    solid: "M26 64h42v14h-42z",
  },
  source: {
    line: "M34 14C18 14 26 56 10 60C26 64 18 106 34 106M86 14C102 14 94 56 110 60C94 64 102 106 86 106M42 34H78M42 47H66M50 60H78M50 73H70M42 86H60",
    solid: "M66 82h8v8h-8z",
  },
  wave: {
    line: "M8 60C20 14 34 14 46 48S72 104 84 66S104 26 112 34M8 60H18V24H36V40H48V84H60V92H74V84H86V60H98V36H112",
    solid: "M24 24a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM64 92a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z",
  },
  route: {
    line: "M18 60H44M44 60C62 60 58 24 78 24H92M44 60H92M44 60C62 60 58 96 78 96H92M38 54h12v12h-12zM92 24a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM92 96a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z",
    solid: "M9 60a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM92 60a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z",
  },
  stack: {
    line: "M17 46h86a3 3 0 0 1 3 3v18a3 3 0 0 1 -3 3h-86a3 3 0 0 1 -3 -3v-18a3 3 0 0 1 3 -3zM17 80h86a3 3 0 0 1 3 3v22a3 3 0 0 1 -3 3h-86a3 3 0 0 1 -3 -3v-22a3 3 0 0 1 3 -3zM24 58H60M24 94H44M100 36V46M20 70V80M100 70V80M20 36V46",
    solid: "M17 12h86a3 3 0 0 1 3 3v18a3 3 0 0 1 -3 3h-86a3 3 0 0 1 -3 -3v-18a3 3 0 0 1 3 -3z",
  },
  chart: {
    line: "M8 14V106H112M8 78H34L44 70L54 80L64 24L74 74L88 66H112M56 24a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM8 46H112",
    solid: "M61 24a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z",
  },
};

export function Art({ name }) {
  return (
    <svg className="ls-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false" stroke="currentColor" strokeWidth="1.5" fill="none">
      <path d={DRAWINGS[name].line} />
      <path d={DRAWINGS[name].solid} fill="currentColor" />
    </svg>
  );
}

/** Nine rings that leave the page at the top right corner. */
export function Rings() {
  return (
    <svg className="ls-rings" viewBox="0 0 600 600" aria-hidden="true" focusable="false" stroke="currentColor" strokeWidth="1.5" fill="none">
      {[90, 150, 210, 270, 330, 390, 450, 510, 570].map((r) => <circle key={r} cx="600" cy="0" r={r} />)}
    </svg>
  );
}

/** The eight-arm asterisk. */
export function Star({ size }) {
  return (
    <svg className="ls-star" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" stroke="currentColor" strokeWidth="0.35" fill="none">
      <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2L4.2 19.8" />
    </svg>
  );
}
