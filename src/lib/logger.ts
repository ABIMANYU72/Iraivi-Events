import path from "node:path";
import pino, { type DestinationStream, type Logger, type LoggerOptions } from "pino";

/**
 * Fields that may carry personal data. Redacted at any depth we use, so a careless
 * `logger.info({ phone })` never writes plain text to disk.
 */
export const REDACT_PATHS = [
  "phone",
  "email",
  "name",
  "message",
  "*.phone",
  "*.email",
  "*.name",
  "*.message",
  "req.headers.cookie",
  "req.headers.authorization",
];

export function buildLoggerOptions(level: string): LoggerOptions {
  return {
    level,
    redact: { paths: REDACT_PATHS, censor: "[REDACTED]" },
    base: { service: "iraivi-events" },
    timestamp: pino.stdTimeFunctions.isoTime,
  };
}

/** Factory, so tests can pass an in-memory stream. */
export function createLogger(destination?: DestinationStream, level = "info"): Logger {
  const options = buildLoggerOptions(level);
  return destination ? pino(options, destination) : pino(options);
}

function createDefaultLogger(): Logger {
  const level = process.env.LOG_LEVEL || "info";
  if (process.env.NODE_ENV === "test") return createLogger(undefined, "silent");

  const logsDir = path.join(process.cwd(), "logs");
  const transport = pino.transport({
    targets: [
      // Daily rotation, keep 14 files. Errors and above also go to a separate file.
      {
        target: "pino-roll",
        level,
        options: {
          file: path.join(logsDir, "app"),
          frequency: "daily",
          mkdir: true,
          limit: { count: 14 },
          extension: ".log",
          dateFormat: "yyyy-MM-dd",
        },
      },
      {
        target: "pino-roll",
        level: "error",
        options: {
          file: path.join(logsDir, "error"),
          frequency: "daily",
          mkdir: true,
          limit: { count: 14 },
          extension: ".log",
          dateFormat: "yyyy-MM-dd",
        },
      },
      ...(process.env.NODE_ENV === "production"
        ? []
        : [{ target: "pino/file", level, options: { destination: 1 } }]),
    ],
  });
  return pino(buildLoggerOptions(level), transport);
}

const globalForLogger = globalThis as unknown as { __logger?: Logger };

export const logger: Logger = (globalForLogger.__logger ??= createDefaultLogger());
