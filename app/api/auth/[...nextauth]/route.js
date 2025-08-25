import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Simple hardcoded user (replace with DB lookup later)
        if (
          credentials.username === "admin" &&
          credentials.password === "password"
        ) {
          return { id: 1, name: "Admin User" };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login", // Custom login page
  },
  secret: process.env.NEXTAUTH_SECRET || "super-secret-key",
});

export { handler as GET, handler as POST };


