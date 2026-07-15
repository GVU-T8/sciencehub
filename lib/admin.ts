import "server-only";
import { currentUser } from "@clerk/nextjs/server";

export async function isCurrentUserAdmin() {
  const user = await currentUser();
  if (!user) return false;

  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  const userEmails = user.emailAddresses.map((e) => e.emailAddress.toLowerCase());

  return userEmails.some((email) => adminEmails.includes(email));
}
