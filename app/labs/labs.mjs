/**
 * The labs, in the order of the page. This is the only file that changes when a lab launches, grows or is added.
 *
 * id         short, lower case, never changes
 * wordmark   the words on the poster, one line each
 * subject    the product it teaches; maker is who makes that product
 * url        the root of the lab's own site, without a slash at the end. null = not online yet: no link anywhere
 * opens      the day it opens, as YYYY-MM-DD. Remove it when the lab opens. While it is here the lab counts as coming,
 *            also when it has a url: then the only link leads to the countdown on the lab's own site
 * color      lilac, coral, leaf, mustard or peach
 * drawing    a name from drawings.jsx
 * title      two short statements: the first is bold, the second light
 * about      what the product is, what you learn, what you need to know first
 * inside     three numbers from the lab's own files
 * state      kind is "complete" or "growing", or left out: then the note stands alone
 * version    the version of the product that the lessons follow
 * questions  for the finder. path = the page of the lab that answers it. Without a path the link leads to the lab's front page
 */
export const LABS = [
  {
    id: "nearest",
    name: "Nearest Lab",
    wordmark: ["nearest", "lab"],
    subject: "Qdrant",
    maker: "Qdrant",
    url: "https://nearestlab.lokeshdhakar.in",
    color: "lilac",
    drawing: "nearest",
    level: "Beginner to advanced",
    title: ["Search by meaning.", "From the first vector to the source code."],
    about: "Qdrant is a database that finds things that are alike, such as texts with the same meaning. You learn how it stores them, how it finds the closest ones, and how to run it for real. The first level explains databases and vectors from the start.",
    inside: [{ count: 80, what: "lessons" }, { count: 21, what: "labs" }, { count: 11, what: "levels" }],
    state: { kind: "complete", note: "All 11 levels are finished." },
    version: "Qdrant 1.21.0",
    questions: [
      { ask: "How can a computer find similar things?", page: "Vector space", answer: "Drag points on a map, change how distance is measured, and see which one comes first.", path: "/labs/vector-space/" },
      { ask: "How does search stay fast with a lot of data?", page: "HNSW graph", answer: "Build a small network of points and follow a search through it, one step at a time.", path: "/labs/hnsw/" },
      { ask: "What still works when a server is down?", page: "Cluster simulator", answer: "Spread copies over several servers, switch some off, and see which reads and writes still work.", path: "/labs/cluster/" },
    ],
  },
  {
    id: "keyspace",
    name: "Keyspace Lab",
    wordmark: ["keyspace", "lab"],
    subject: "Redis",
    maker: "Redis Ltd.",
    url: null,
    opens: "2027-01-01",
    color: "coral",
    drawing: "keyspace",
    level: "Beginner to advanced",
    title: ["Data in memory.", "From the first command to many servers."],
    about: "Redis is a very fast database that keeps its data in memory. You learn how it stores each type of data, what a crash can lose, and how several servers share the work. You only need to know a little programming.",
    inside: [{ count: 153, what: "lessons" }, { count: 54, what: "labs" }, { count: 153, what: "challenges" }],
    state: { kind: "growing", note: "27 of 35 modules are finished. The other 8 are planned." },
    version: "Redis 8.12.2",
    questions: [
      { ask: "What do you lose when a server crashes?", page: "Save a snapshot, then crash", answer: "Save the data to a file, crash the server, and count what is missing.", path: "/labs/rdb" },
      { ask: "What happens when the memory is full?", page: "When memory is full", answer: "Fill a very small server and see which keys Redis removes under each rule.", path: "/labs/eviction" },
      { ask: "Why does one slow request make everyone wait?", page: "One worker, many clients", answer: "Many clients share one main thread. See how long each of them waits.", path: "/labs/event-loop" },
    ],
  },
  {
    id: "arcadedb",
    name: "ArcadeDB Lab",
    wordmark: ["arcadedb", "lab"],
    subject: "ArcadeDB",
    maker: "Arcade Data Ltd.",
    url: "https://arcadedblab.lokeshdhakar.in",
    opens: "2027-01-15",
    color: "leaf",
    drawing: "cluster",
    level: "Beginner to advanced",
    title: ["Many kinds of data.", "From the first query to the storage engine."],
    about: "ArcadeDB is a database that keeps several kinds of data in one place, such as documents, graphs and texts. You guess what it will do, then compare your guess with a recorded answer. The first lesson explains what a database does.",
    inside: [{ count: 125, what: "lessons" }, { count: 8, what: "labs" }, { count: 12, what: "levels" }],
    state: { note: "Seven labs show answers from a real ArcadeDB. The cluster lab is a simulation." },
    version: "ArcadeDB 26.12.1",
    questions: [
      { ask: "What if two people change the same thing at once?", page: "Transaction simulator", answer: "Two clients sell from the same stock. Guess whether both sales count, then see what the database did." },
      { ask: "How does a database find one book among thousands?", page: "Query playground", answer: "Look for one book among 2,000, with an index and without one, and compare how much the database had to read." },
      { ask: "Whom do you reach through the friends of your friends?", page: "Graph visualizer", answer: "Follow the connections from one person to the next, and see whom you reach with each step." },
    ],
  },
];

/** Open means: online, and no opening day left to wait for. */
export const isOpen = (lab) => Boolean(lab.url && !lab.opens);
/** The one rule for links into a lab: only an open lab has them. */
export const linkTo = (lab, path = "/") => (isOpen(lab) ? lab.url + path : null);
/** The front page of a lab that is online but not open yet. It shows a countdown until the day. */
export const countdownOf = (lab) => (lab.url && lab.opens ? `${lab.url}/` : null);
/** "January 1, 2027", or "Jan 1" when short. UTC, so that no time zone moves the day. */
const day = (iso, short) => new Intl.DateTimeFormat("en-US", { month: short ? "short" : "long", day: "numeric", year: short ? undefined : "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
export const opensLong = (lab) => (lab.opens ? `Opens ${day(lab.opens)}` : "Not open yet");
export const opensShort = (lab) => (lab.opens ? day(lab.opens, true) : "Soon");

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
const number = (n) => NUMBERS[n] ?? String(n);
/** "One open, one coming". When every lab is open: "Two labs so far". */
export function countLabel(labs = LABS) {
  const open = labs.filter(isOpen).length, coming = labs.length - open;
  return coming ? `${number(open)} open, ${number(coming).toLowerCase()} coming` : `${number(open)} ${open === 1 ? "lab" : "labs"} so far`;
}
export const list = (words, type = "conjunction") => new Intl.ListFormat("en", { type }).format([...new Set(words)]);
/** The page's title, without the site's own suffix. It names only the labs that are open. */
export const pageTitle = (labs = LABS) => `Labshelf: learn ${list(labs.filter(isOpen).map((l) => l.subject))} by doing`;
export const pageDescription = "Hands-on courses about the software behind big websites. Change something, see what happens, and learn why.";
