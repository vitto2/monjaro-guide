"use client";

import { ActionForm } from "@/components/form/action-form";
import { CheckField } from "@/components/form/field";
import { start } from "./actions";

export function OnboardingForm({
  consentLabel,
  transferLabel,
  termsLabel,
  edMode,
}: {
  consentLabel: string;
  transferLabel: string;
  termsLabel: string;
  edMode: boolean;
}) {
  return (
    <ActionForm action={start} submitLabel="Autorizar e continuar">
      {({ errors, values, attempt }) => (
        <>
          <CheckField
            name="consent"
            label={consentLabel}
            error={errors.consent}
            defaultChecked={values.consent === "on"}
          />
          <CheckField
            name="transfer"
            label={transferLabel}
            error={errors.transfer}
            defaultChecked={values.transfer === "on"}
          />
          <CheckField
            name="terms"
            label={termsLabel}
            error={errors.terms}
            defaultChecked={values.terms === "on"}
          />
          <CheckField
            name="adult"
            label="Tenho 18 anos ou mais."
            error={errors.adult}
            defaultChecked={values.adult === "on"}
          />
          <CheckField
            name="edMode"
            label="Quero ligar o Modo ED (opcional)."
            hint="Para quem tem ou já teve um transtorno alimentar, ou prefere não ver certos números. Esconde peso, números de proteína e sequências de dias. Dá para ligar e desligar quando quiser, em Conta."
            defaultChecked={attempt ? values.edMode === "on" : edMode}
          />
        </>
      )}
    </ActionForm>
  );
}
