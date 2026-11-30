import React, { Suspense } from 'react'
import LoginPage from './client'
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Admin Login",
  description: "Sign in to the Design Hub administration portal.",
  path: "/login",
  noIndex: true,
});

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginPage />
    </Suspense>
  )
}

export default Page
