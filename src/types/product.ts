export interface SpecTableData {
  title: string;
  note?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface ProductSection {
  heading: string;
  body?: string;
  tables?: SpecTableData[];
  specs?: { label: string; value: string }[];
  features?: string[];
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: string;
  colorClass: string;
  applications: string[];
  sections: ProductSection[];
  hasCertPlaceholder?: boolean;
}
