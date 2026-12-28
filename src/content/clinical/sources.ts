import type { ClinicalSource } from "./schema";

/**
 * None of the leaflets was downloaded from Anvisa's Bulário Eletrônico, which blocks automated
 * access. Check every item against the leaflet in force before marking it as reviewed.
 * Details and file hashes: docs/seguranca-clinica.md.
 */
export const LEAFLET_VIAL_2026: ClinicalSource = {
  id: "F-26",
  title: "Bula do paciente, Mounjaro (tirzepatida), frasco-ampola",
  url: "https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:7429cff2-5cb5-4c7c-a81e-819fa4361f8c/renditions/original/as/MOUNJARO_Bula_Paciente.pdf",
  documentDate: "2026-03-24",
  accessedOn: "2026-12-26",
};

/** Text code CDS12FEV26, file made on 2026-05-21. The document does not print its approval date. */
export const LEAFLET_PEN_2026: ClinicalSource = {
  id: "C-26",
  title: "Bula do paciente, Mounjaro (tirzepatida), caneta de uso único",
  url: "https://bulas-ecommerce.s3.sa-east-1.amazonaws.com/Mounjaro_115124ce-41f6-4e51-b6c6-95f34d336d5d.pdf",
  documentDate: null,
  accessedOn: "2026-12-28",
};

export const SAMU_PAGE: ClinicalSource = {
  id: "SAMU",
  title: "SAMU 192, Ministério da Saúde",
  url: "https://www.gov.br/saude/pt-br/composicao/saes/samu-192",
  documentDate: null,
  accessedOn: "2026-12-26",
};

/** Official sources for what the leaflet names and does not describe. */
export const ANVISA_PANCREATITIS_ALERT: ClinicalSource = {
  id: "ANVISA-PANC",
  title: "Alerta da Anvisa sobre pancreatite aguda e canetas, 9 de fevereiro de 2026",
  url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-emite-alerta-para-risco-de-pancreatite-aguda-associada-ao-uso-indevido-de-canetas-emagrecedoras",
  documentDate: null,
  accessedOn: "2026-12-28",
};

export const DIARRHEA_PAGE: ClinicalSource = {
  id: "MS-DDA",
  title: "Doenças diarreicas agudas, Ministério da Saúde",
  url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dda",
  documentDate: null,
  accessedOn: "2026-12-28",
};

export const DIABETES_PROTOCOL: ClinicalSource = {
  id: "PCDT-DM2",
  title:
    "Protocolo clínico do diabete melito tipo 2, Ministério da Saúde (Portaria SCTIE/MS 13, de 21 de fevereiro de 2026)",
  url: "https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-diabete-melito-tipo-2",
  documentDate: null,
  accessedOn: "2026-12-28",
};

export const CVV_PAGE: ClinicalSource = {
  id: "CVV",
  title: "CVV, Centro de Valorização da Vida",
  url: "https://cvv.org.br/",
  documentDate: null,
  accessedOn: "2026-12-28",
};
