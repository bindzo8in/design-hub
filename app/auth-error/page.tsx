import React, { Suspense } from 'react'
import AuthErrorPage from './client'
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Sign-in Error",
  description: "Resolve a sign-in issue with the Design Hub account.",
  path: "/auth-error",
  noIndex: true,
});

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthErrorPage />
    </Suspense>
  )
}

export default Page
