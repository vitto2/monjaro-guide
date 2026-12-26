import type { ClinicalSource } from "./schema";

/**
 * Copies read on 2026-12-26. None was downloaded from Anvisa's Bulário Eletrônico, which
 * blocks automated access. Check every item against the current leaflet before marking it
 * as reviewed. Details and file hashes: docs/seguranca-clinica.md.
 */
export const LEAFLET_VIAL_2026: ClinicalSource = {
  id: "F-26",
  title: "Bula do paciente, Mounjaro (tirzepatida), frasco-ampola",
  url: "https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:7429cff2-5cb5-4c7c-a81e-819fa4361f8c/renditions/original/as/MOUNJARO_Bula_Paciente.pdf",
  documentDate: "2026-03-24",
  accessedOn: "2026-12-26",
};

export const LEAFLET_PEN_2025: ClinicalSource = {
  id: "C-25",
  title: "Bula do paciente, Mounjaro (tirzepatida), caneta de uso único",
  url: "https://bula-anvisa.s3.sa-east-1.amazonaws.com/112600202_paciente.pdf",
  documentDate: null,
  accessedOn: "2026-12-26",
};

export const SAMU_PAGE: ClinicalSource = {
  id: "SAMU",
  title: "SAMU 192, Ministério da Saúde",
  url: "https://www.gov.br/saude/pt-br/composicao/saes/samu-192",
  documentDate: null,
  accessedOn: "2026-12-26",
};
