import { config } from "dotenv";
import { missingOperatorFields } from "../src/config/operator";
import { EMERGENCY_CALL, EMERGENCY_SIGNS } from "../src/content/clinical/emergency";
import { LEAFLET_RULES } from "../src/content/clinical/rules";
import { HEALTH_CONSENT } from "../src/content/legal/consent";
import { COOKIE_POLICY } from "../src/content/legal/cookies";
import { isDraft } from "../src/content/legal/document";
import { PRIVACY } from "../src/content/legal/privacy";
import { TERMS } from "../src/content/legal/terms";
import { findLaunchProblems } from "./launch-problems";

/*
 * Lists what still stops the app from opening to the public, and fails while there is something.
 * On the hosting it reads the variables configured there; on a computer, the ones in .env.local.
 */
config({ path: [".env.local"], quiet: true });

const clinical = [EMERGENCY_CALL, ...EMERGENCY_SIGNS].concat(
  Object.values(LEAFLET_RULES).flatMap((rules) => Object.values(rules)),
);
const legal = [
  PRIVACY,
  TERMS,
  COOKIE_POLICY,
  { title: "Autorização para dados de saúde", version: HEALTH_CONSENT.version },
];

const problems = findLaunchProblems({
  env: process.env,
  missingOperatorFields: missingOperatorFields(),
  draftLegalTexts: legal.filter(isDraft).map(({ title }) => title),
  draftClinicalItems: clinical.filter(({ review }) => review.status === "draft").length,
});

for (const group of ["Configuração", "Textos"] as const) {
  const items = problems.filter((problem) => problem.group === group);
  if (items.length > 0)
    console.log(`\n${group}\n${items.map(({ text }) => `  - ${text}`).join("\n")}`);
}
console.log(
  problems.length > 0
    ? `\nAinda não dá para abrir ao público: ${problems.length} pendências.`
    : "\nNada pendente no que dá para conferir por aqui. Confira também a lista de docs/seguranca.md.",
);
process.exitCode = problems.length > 0 ? 1 : 0;
