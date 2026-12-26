/** A paragraph, a list of items or a link to another page of the app. */
export type Block = string | readonly string[] | { readonly href: string; readonly label: string };

export type LegalText = {
  title: string;
  version: string;
  summary: readonly string[];
  sections: readonly { id: string; title: string; blocks: readonly Block[] }[];
};
