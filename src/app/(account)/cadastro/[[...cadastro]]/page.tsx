import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center">
      <div data-deep className="-mt-6 h-44 self-stretch band md:-mt-8" />
      <div className="relative -mt-40 max-w-full">
        <SignUp />
      </div>
    </div>
  );
}
