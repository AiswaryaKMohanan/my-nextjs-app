// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";

// declare module "next-auth" {
//   interface User {
//     role?: string;
//     accessToken?: string;
//   }

//   interface Session {
//     accessToken?: string;
//     user?: {
//       id?: string;
//       role?: string;
//     };
//   }
// }
// console.log("AUTH_API_URL:", process.env.AUTH_API_URL);

// export const { handlers, auth, signIn, signOut } = NextAuth({
  
//   session: {
//     strategy: "jwt",
//   },

//   providers: [
//     Credentials({
//       name: "Credentials",
//       credentials: {
//         email: {
//           label: "Email",
//           type: "email",
//           placeholder: "user@example.com",
//         },
//         password: {
//           label: "Password",
//           type: "password",
//         },
//       },

//       async authorize(credentials) {
//         if (!credentials?.email || !credentials.password) {
//           return null;
//         }

//         // 🔐 Example: call your backend API
//         const res = await fetch(`${process.env.AUTH_API_URL}`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             email: credentials.email,
//             password: credentials.password,
//           }),
//         });

//         if (!res.ok) return null;

//         const user = await res.json();

//         // Must return a user object
//         return {
//           id: user.id,
//           email: user.email,
//           name: user.name,
//           role: user.role,
//           accessToken: user.accessToken,
//         };
//       },
//     }),
//   ],

//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//         token.accessToken = user.accessToken;
//       }
//       return token;
//     },

//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as string;
//         session.accessToken = token.accessToken as string;
//       }
//       return session;
//     },
//   },

//   pages: {
//     signIn: "/login",
//   },

//   secret: process.env.NEXTAUTH_SECRET,
// });

// src/lib/auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

declare module "next-auth" {
  interface User {
    role?: string;
    accessToken?: string;
  }

  interface Session {
    accessToken?: string;
    user?: {
      id?: string;
      role?: string;
      name?: string;
      email?: string;
    };
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "test@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        // Call local API route
        const res = await fetch(`${process.env.AUTH_API_URL}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });

        if (!res.ok) return null;

        const user = await res.json();

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          accessToken: user.accessToken,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.accessToken = token.accessToken as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
});
