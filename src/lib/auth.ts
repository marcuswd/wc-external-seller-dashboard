import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export type WooAuthResponse = {
  token: string
  user_email: string
  user_nicename: string
  user_display_name: string
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  basePath: "/api/auth",
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null

        try {
          const res = await fetch(
            `${process.env.WOOCOMMERCE_URL}/wp-json/jwt-auth/v1/token`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                username: credentials.email,
                password: credentials.password,
              }),
            }
          )

          if (!res.ok) return null

          const data = (await res.json()) as WooAuthResponse

          return {
            id: data.user_nicename,
            name: data.user_display_name,
            email: data.user_email,
            accessToken: data.token,
          }
        } catch {
          return null
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.name = user.name
        token.email = user.email
        token.accessToken = user.accessToken
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.name = token.name as string
        session.user.email = token.email as string
        session.accessToken = token.accessToken as string
      }
      return session
    },
  },
})
