import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Entrar" };

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center">
      <div data-deep className="-mt-6 h-44 self-stretch band md:-mt-8" />
      <div className="relative -mt-40 max-w-full">
        <SignIn />
      </div>
    </div>
  );
}
