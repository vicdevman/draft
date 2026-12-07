import "./env";
import { emailProvider, sendEmail } from "../shared/email";

async function main() {
  const to = process.argv[2];
  if (!to) throw new Error("usage: pnpm email:test you@example.com");
  await emailProvider().verify();
  const result = await sendEmail({
    to,
    subject: "Draft email test",
    text: "Your email provider works.",
    html: "<p>Your email provider works.</p>",
  });
  console.log(`sent via ${emailProvider().name}`, result.id ?? "");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
