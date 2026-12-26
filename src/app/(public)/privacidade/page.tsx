import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";
import { DATA_INVENTORY } from "@/content/legal/data-inventory";
import { PRIVACY } from "@/content/legal/privacy";

export const metadata: Metadata = { title: PRIVACY.title };

function DataInventory() {
  return (
    <ul className="flex flex-col gap-3">
      {DATA_INVENTORY.map(({ what, why, basis, sensitive }) => (
        <li key={what} className="flex flex-col gap-2 card p-5">
          <h3 className="font-semibold text-pretty">{what}</h3>
          {sensitive && (
            <p className="self-start rounded-md bg-primary-soft px-2 py-0.5 text-sm font-medium text-primary">
              Dado de saúde
            </p>
          )}
          <p className="max-w-[60ch] text-pretty">{why}</p>
          <p className="text-sm text-pretty text-muted">Base legal: {basis}</p>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return <LegalDocument text={PRIVACY} icon={ShieldCheck} extra={{ dados: <DataInventory /> }} />;
}
