import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";
import User from "@/models/User";

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // Add other providers here (e.g., GitHub, Email)
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
    async jwt({ token, user }) {
      //On sign in, add the user's DB ID to the token
      if (user) {
        token.id = user.id;
      }
      // On every JWT call, fetch the user's role from the DB and add it to the token
      const dbUser = await User.findById(token.id || user?.id);
      if (dbUser) {

        if (!dbUser.role) dbUser.role = "normalUser";
        if (!dbUser.savedPrompts) dbUser.savedPrompts = [];
        await dbUser.save();

        token.role = dbUser.role;
      }
      return token;
    },
  },

  events: {
    async createUser({ user }) {
      // Runs only once on first login
      await connectDB();
      await User.findByIdAndUpdate(
        user.id,
        {
          $setOnInsert: {
            role: "normalUser",
            savedPrompts: [],
          },
        },
        { upsert: true, new: true }
      );
    },
  },

  
};


const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
