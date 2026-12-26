import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center">
      <div
        data-deep
        className="-mx-4 -mt-6 h-28 self-stretch bg-deep md:mx-0 md:mt-0 md:rounded-xl"
      />
      <div className="relative -mt-20 max-w-full">
        <SignUp />
      </div>
    </div>
  );
}
