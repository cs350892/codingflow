import { SignUp } from '@clerk/nextjs'

// Simple registration page. You can add `afterSignUpUrl` or
// `redirectUrl` props to control where users land after creating an
// account.  The `path` and `routing` props are required in the
// app router so Clerk knows how to navigate.
export default function SignUpPage() {
  return (
    <main className="flex justify-center items-center min-h-screen">
      <SignUp
        path="/sign-up"
        routing="path"
        signInUrl="/sign-in"
        afterSignUpUrl="/"
      />
    </main>
  )
}