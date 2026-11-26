// Two Stars — a tiny CLI that prints one line of alien field notes.
// Flags: --shout prints the line in uppercase, --help prints usage to stderr.

const LINE =
  "Day two: the dominant species invented money, then spent their one short lifespan staring at rectangles that make them angry. 2 out of 10.";

const USAGE = "Usage: node main.ts [--shout] [--help]";

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }
  return LINE;
}

function parseFlags(argv) {
  const flags = new Set();
  for (const arg of argv) {
    if (arg === "--") {
      break;
    }
    if (arg.startsWith("--")) {
      flags.add(arg);
    }
  }
  return flags;
}

const flags = parseFlags(process.argv.slice(2));

function hasFlag(name) {
  return flags.has(name);
}

function main() {
  if (hasFlag("--help")) {
    console.error(USAGE);
    process.exit(0);
  }

  for (const flag of flags) {
    if (flag !== "--shout" && flag !== "--help") {
      console.error(`Unknown flag: ${flag}`);
      console.error(USAGE);
      process.exit(2);
    }
  }

  console.log(renderLine(hasFlag("--shout")));
}

main();
