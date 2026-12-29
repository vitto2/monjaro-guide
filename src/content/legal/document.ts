/** A paragraph, a list of items or a link to another page of the app. */
export type Block = string | readonly string[] | { readonly href: string; readonly label: string };

export type LegalText = {
  title: string;
  version: string;
  summary: readonly string[];
  sections: readonly { id: string; title: string; blocks: readonly Block[] }[];
};

/** A text stops being a draft when who offers the app approves it and the suffix is removed. */
export const isDraft = ({ version }: { version: string }) => version.endsWith("-rascunho");
