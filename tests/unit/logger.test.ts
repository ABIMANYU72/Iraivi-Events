import { Writable } from "node:stream";
import { describe, expect, it } from "vitest";
import { createLogger } from "@/lib/logger";

function capture() {
  const lines: string[] = [];
  const stream = new Writable({
    write(chunk, _enc, cb) {
      lines.push(chunk.toString());
      cb();
    },
  });
  return { lines, stream };
}

describe("logger redaction", () => {
  it("redacts phone, email, name and message fields", () => {
    const { lines, stream } = capture();
    const log = createLogger(stream);
    log.info(
      {
        phone: "9962840408",
        email: "a@b.com",
        name: "Asha",
        message: "hello",
        source: "main-home",
      },
      "enquiry.test",
    );
    log.info({ data: { phone: "9962840408", name: "Asha" } }, "nested");
    const output = lines.join("");
    expect(output).not.toContain("9962840408");
    expect(output).not.toContain("a@b.com");
    expect(output).not.toContain("Asha");
    expect(output).not.toContain("hello");
    expect(output).toContain("main-home");
    expect(output).toContain("[REDACTED]");
  });
});
