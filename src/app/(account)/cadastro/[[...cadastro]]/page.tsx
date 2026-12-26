import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { WeekPicture } from "@/components/illustrations";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center">
      <div className="-mx-4 -mt-6 flex justify-center self-stretch rounded-b-[2rem] bg-today px-4 pt-4 pb-14 md:mx-0 md:mt-0 md:rounded-[2rem]">
        <WeekPicture className="w-56" />
      </div>
      <div className="relative -mt-8 max-w-full">
        <SignUp />
      </div>
    </div>
  );
}
