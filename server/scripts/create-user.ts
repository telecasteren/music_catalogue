import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { prisma } from "../src/db.js";
import { hashPassword } from "../src/lib/password.js";

const [username, role] = process.argv.slice(2);
if (!username || (role !== "USER" && role !== "ADMIN")) {
  console.error(
    "Usage: npx tsx scripts/create-user.ts <username> <USER|ADMIN>",
  );
  process.exit(1);
}

const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
const prompt = createInterface({
  input: process.stdin,
  output: silent,
  terminal: true,
});

const askHidden = async (label: string) => {
  process.stdout.write(label);
  const answer = await prompt.question("");
  process.stdout.write("\n");
  return answer;
};

const password = await askHidden("Password: ");
const passwordRepeated = await askHidden("Repeat password: ");
prompt.close();

if (password.length < 12 || password !== passwordRepeated) {
  console.error("Passwords must match and be at least 12 chars.");
  process.exit(1);
}

const { hostname } = new URL(process.env.DATABASE_URL!);

try {
  const passwordHash = await hashPassword(password);
  await prisma.user.create({
    data: { username, passwordHash, role },
  });
  console.log(`Created ${role} "${username}" on ${hostname}`);
} catch (error) {
  console.error("Could not create user", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}

// Run from server folder
// npx tsx scripts/create-user.ts <username> <USER|ADMIN>
// you'll be prompted for password twice
