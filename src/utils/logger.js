import util from "util";

const formatMessage = (level, message, meta) => {
  const timestamp = new Date().toISOString();
  const text =
    typeof message === "string" ? message : util.inspect(message, { depth: 5 });
  const metaString = meta ? ` ${JSON.stringify(meta)}` : "";
  return `[${timestamp}] [${level}] ${text}${metaString}`;
};

const logger = {
  info: (message, meta) => console.log(formatMessage("INFO", message, meta)),
  warn: (message, meta) => console.warn(formatMessage("WARN", message, meta)),
  error: (message, meta) =>
    console.error(formatMessage("ERROR", message, meta)),
  stream: {
    write: (message) => {
      const trimmed = message.toString().trim();
      if (trimmed) {
        console.log(`[HTTP] ${trimmed}`);
      }
    },
  },
};

export default logger;
