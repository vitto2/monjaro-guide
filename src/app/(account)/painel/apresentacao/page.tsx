import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { Tour } from "@/components/tour";
import { ROUTES } from "@/config/app";

export const metadata: Metadata = { title: "Como o app funciona" };

/** The presentation of the first access, for whoever wants to see it again. */
export default async function TourPage() {
  await auth.protect();
  return (
    <div>
      <Tour done={{ href: ROUTES.dashboard, label: "Ir para Hoje" }} />
    </div>
  );
}
