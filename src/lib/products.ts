export type Product = {
  slug: string;
  name: string;
  family: string;
  producer: string;
  origin: string;
  length: string;
  diameter: string;
  ring: string;
  availability: string;
  code: string;
  price: number;
  accent: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "cohiba-panetelas",
    name: "Cohiba Panetelas",
    family: "Cuban cigars",
    producer: "Habanos SA",
    origin: "Cuba",
    length: "115 mm",
    diameter: "1.5 cm",
    ring: "26",
    availability: "Upon request",
    code: "4880",
    price: 47.95,
    accent: "#d8a13d",
    description:
      "A refined short-format cigar with bright cedar, honeyed spice, and a clean aromatic finish.",
  },
  {
    slug: "montecristo-no-2",
    name: "Montecristo No. 2",
    family: "Piramides",
    producer: "Habanos SA",
    origin: "Cuba",
    length: "156 mm",
    diameter: "2.1 cm",
    ring: "52",
    availability: "In stock",
    code: "7251",
    price: 62.5,
    accent: "#b83f34",
    description:
      "A classic torpedo profile with cocoa, roasted coffee, and a balanced earthy backbone.",
  },
  {
    slug: "davidoff-signature-2000",
    name: "Davidoff Signature 2000",
    family: "Corona",
    producer: "Oettinger Davidoff",
    origin: "Dominican Republic",
    length: "129 mm",
    diameter: "1.7 cm",
    ring: "43",
    availability: "Limited stock",
    code: "1194",
    price: 31.25,
    accent: "#efe7d2",
    description:
      "A smooth, elegant cigar with toasted grain, cream, and delicate floral character.",
  },
  {
    slug: "padron-1964-anniversary",
    name: "Padron 1964 Anniversary",
    family: "Box pressed",
    producer: "Padron Cigars",
    origin: "Nicaragua",
    length: "152 mm",
    diameter: "2.0 cm",
    ring: "50",
    availability: "In stock",
    code: "6404",
    price: 58.0,
    accent: "#7b5a38",
    description:
      "A box-pressed profile with dark chocolate, pepper, and a long roasted-nut finish.",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}
