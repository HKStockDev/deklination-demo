export type DeclensionEntry = {
  person: string;
  type: string;
  case: string;
  result: string;
};

export type FilterKey = "person" | "type" | "case";
