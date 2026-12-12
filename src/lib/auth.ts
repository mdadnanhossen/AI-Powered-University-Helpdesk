import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

if (!process.env.DB_URI) {
  throw new Error("DB_URI is missing from environment variables");
}

const client = new MongoClient(process.env.DB_URI);
const db = client.db("university-helpdesk");

export const auth = betterAuth({
  appName: "AI University Helpdesk",

  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },
});