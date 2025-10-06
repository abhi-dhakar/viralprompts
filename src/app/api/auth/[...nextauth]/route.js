import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";
import User from "@/models/User";
import connectDB from "@/lib/db";

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    // This is the efficient callback config from before. It's still correct.
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role; // This will now work because of the `createUser` event
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },

  events: {
    async createUser({ user }) {
      await connectDB();
      await User.findByIdAndUpdate(user.id, {
        role: "normalUser",
        savedPrompts: [],
      });
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
