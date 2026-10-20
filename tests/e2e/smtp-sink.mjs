// Tiny SMTP server for e2e runs: accepts any login, stores each message as JSON in .e2e-mail/
// so tests can assert what was (or was not) emailed. Never used outside tests.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { simpleParser } from "mailparser";
import { SMTPServer } from "smtp-server";

const port = Number(process.env.SMTP_SINK_PORT || 2525);
const outDir = path.join(process.cwd(), ".e2e-mail");
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

let counter = 0;
const server = new SMTPServer({
  authOptional: true,
  allowInsecureAuth: true,
  disabledCommands: ["STARTTLS"],
  onAuth(_auth, _session, callback) {
    callback(null, { user: "test" });
  },
  onData(stream, _session, callback) {
    simpleParser(stream)
      .then((mail) => {
        counter += 1;
        writeFileSync(
          path.join(outDir, `${String(counter).padStart(4, "0")}.json`),
          JSON.stringify({
            subject: mail.subject,
            to: mail.to?.text,
            from: mail.from?.text,
            text: mail.text,
          }),
        );
        callback();
      })
      .catch(callback);
  },
});

server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`SMTP sink listening on ${port}\n`);
});
