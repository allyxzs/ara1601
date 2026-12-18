// ARA 1601 Periodic Table Explorer — curated element dataset (35 elements:
// the first 20 complete, plus well-known heavier ones), search and trends.
export interface Element {
  z: number; symbol: string; name_en: string; name_pt: string; name_es: string;
  mass: number; group: number; period: number; category: string;
  electronegativity: number | null;
}
export const ELEMENTS: Element[] = [
 {
  "z": 1,
  "symbol": "H",
  "name_en": "Hydrogen",
  "name_pt": "Hidrogênio",
  "name_es": "Hidrógeno",
  "mass": 1.008,
  "group": 1,
  "period": 1,
  "category": "nonmetal",
  "electronegativity": 2.2
 },
 {
  "z": 2,
  "symbol": "He",
  "name_en": "Helium",
  "name_pt": "Hélio",
  "name_es": "Helio",
  "mass": 4.003,
  "group": 18,
  "period": 1,
  "category": "noble gas",
  "electronegativity": null
 },
 {
  "z": 3,
  "symbol": "Li",
  "name_en": "Lithium",
  "name_pt": "Lítio",
  "name_es": "Litio",
  "mass": 6.94,
  "group": 1,
  "period": 2,
  "category": "alkali metal",
  "electronegativity": 0.98
 },
 {
  "z": 4,
  "symbol": "Be",
  "name_en": "Beryllium",
  "name_pt": "Berílio",
  "name_es": "Berilio",
  "mass": 9.012,
  "group": 2,
  "period": 2,
  "category": "alkaline earth",
  "electronegativity": 1.57
 },
 {
  "z": 5,
  "symbol": "B",
  "name_en": "Boron",
  "name_pt": "Boro",
  "name_es": "Boro",
  "mass": 10.81,
  "group": 13,
  "period": 2,
  "category": "metalloid",
  "electronegativity": 2.04
 },
 {
  "z": 6,
  "symbol": "C",
  "name_en": "Carbon",
  "name_pt": "Carbono",
  "name_es": "Carbono",
  "mass": 12.011,
  "group": 14,
  "period": 2,
  "category": "nonmetal",
  "electronegativity": 2.55
 },
 {
  "z": 7,
  "symbol": "N",
  "name_en": "Nitrogen",
  "name_pt": "Nitrogênio",
  "name_es": "Nitrógeno",
  "mass": 14.007,
  "group": 15,
  "period": 2,
  "category": "nonmetal",
  "electronegativity": 3.04
 },
 {
  "z": 8,
  "symbol": "O",
  "name_en": "Oxygen",
  "name_pt": "Oxigênio",
  "name_es": "Oxígeno",
  "mass": 15.999,
  "group": 16,
  "period": 2,
  "category": "nonmetal",
  "electronegativity": 3.44
 },
 {
  "z": 9,
  "symbol": "F",
  "name_en": "Fluorine",
  "name_pt": "Flúor",
  "name_es": "Flúor",
  "mass": 18.998,
  "group": 17,
  "period": 2,
  "category": "halogen",
  "electronegativity": 3.98
 },
 {
  "z": 10,
  "symbol": "Ne",
  "name_en": "Neon",
  "name_pt": "Neônio",
  "name_es": "Neón",
  "mass": 20.18,
  "group": 18,
  "period": 2,
  "category": "noble gas",
  "electronegativity": null
 },
 {
  "z": 11,
  "symbol": "Na",
  "name_en": "Sodium",
  "name_pt": "Sódio",
  "name_es": "Sodio",
  "mass": 22.99,
  "group": 1,
  "period": 3,
  "category": "alkali metal",
  "electronegativity": 0.93
 },
 {
  "z": 12,
  "symbol": "Mg",
  "name_en": "Magnesium",
  "name_pt": "Magnésio",
  "name_es": "Magnesio",
  "mass": 24.305,
  "group": 2,
  "period": 3,
  "category": "alkaline earth",
  "electronegativity": 1.31
 },
 {
  "z": 13,
  "symbol": "Al",
  "name_en": "Aluminium",
  "name_pt": "Alumínio",
  "name_es": "Aluminio",
  "mass": 26.982,
  "group": 13,
  "period": 3,
  "category": "post-transition metal",
  "electronegativity": 1.61
 },
 {
  "z": 14,
  "symbol": "Si",
  "name_en": "Silicon",
  "name_pt": "Silício",
  "name_es": "Silicio",
  "mass": 28.085,
  "group": 14,
  "period": 3,
  "category": "metalloid",
  "electronegativity": 1.9
 },
 {
  "z": 15,
  "symbol": "P",
  "name_en": "Phosphorus",
  "name_pt": "Fósforo",
  "name_es": "Fósforo",
  "mass": 30.974,
  "group": 15,
  "period": 3,
  "category": "nonmetal",
  "electronegativity": 2.19
 },
 {
  "z": 16,
  "symbol": "S",
  "name_en": "Sulfur",
  "name_pt": "Enxofre",
  "name_es": "Azufre",
  "mass": 32.06,
  "group": 16,
  "period": 3,
  "category": "nonmetal",
  "electronegativity": 2.58
 },
 {
  "z": 17,
  "symbol": "Cl",
  "name_en": "Chlorine",
  "name_pt": "Cloro",
  "name_es": "Cloro",
  "mass": 35.45,
  "group": 17,
  "period": 3,
  "category": "halogen",
  "electronegativity": 3.16
 },
 {
  "z": 18,
  "symbol": "Ar",
  "name_en": "Argon",
  "name_pt": "Argônio",
  "name_es": "Argón",
  "mass": 39.948,
  "group": 18,
  "period": 3,
  "category": "noble gas",
  "electronegativity": null
 },
 {
  "z": 19,
  "symbol": "K",
  "name_en": "Potassium",
  "name_pt": "Potássio",
  "name_es": "Potasio",
  "mass": 39.098,
  "group": 1,
  "period": 4,
  "category": "alkali metal",
  "electronegativity": 0.82
 },
 {
  "z": 20,
  "symbol": "Ca",
  "name_en": "Calcium",
  "name_pt": "Cálcio",
  "name_es": "Calcio",
  "mass": 40.078,
  "group": 2,
  "period": 4,
  "category": "alkaline earth",
  "electronegativity": 1.0
 },
 {
  "z": 26,
  "symbol": "Fe",
  "name_en": "Iron",
  "name_pt": "Ferro",
  "name_es": "Hierro",
  "mass": 55.845,
  "group": 8,
  "period": 4,
  "category": "transition metal",
  "electronegativity": 1.83
 },
 {
  "z": 29,
  "symbol": "Cu",
  "name_en": "Copper",
  "name_pt": "Cobre",
  "name_es": "Cobre",
  "mass": 63.546,
  "group": 11,
  "period": 4,
  "category": "transition metal",
  "electronegativity": 1.9
 },
 {
  "z": 30,
  "symbol": "Zn",
  "name_en": "Zinc",
  "name_pt": "Zinco",
  "name_es": "Zinc",
  "mass": 65.38,
  "group": 12,
  "period": 4,
  "category": "transition metal",
  "electronegativity": 1.65
 },
 {
  "z": 35,
  "symbol": "Br",
  "name_en": "Bromine",
  "name_pt": "Bromo",
  "name_es": "Bromo",
  "mass": 79.904,
  "group": 17,
  "period": 4,
  "category": "halogen",
  "electronegativity": 2.96
 },
 {
  "z": 36,
  "symbol": "Kr",
  "name_en": "Krypton",
  "name_pt": "Criptônio",
  "name_es": "Kriptón",
  "mass": 83.798,
  "group": 18,
  "period": 4,
  "category": "noble gas",
  "electronegativity": 3.0
 },
 {
  "z": 47,
  "symbol": "Ag",
  "name_en": "Silver",
  "name_pt": "Prata",
  "name_es": "Plata",
  "mass": 107.868,
  "group": 11,
  "period": 5,
  "category": "transition metal",
  "electronegativity": 1.93
 },
 {
  "z": 53,
  "symbol": "I",
  "name_en": "Iodine",
  "name_pt": "Iodo",
  "name_es": "Yodo",
  "mass": 126.904,
  "group": 17,
  "period": 5,
  "category": "halogen",
  "electronegativity": 2.66
 },
 {
  "z": 54,
  "symbol": "Xe",
  "name_en": "Xenon",
  "name_pt": "Xenônio",
  "name_es": "Xenón",
  "mass": 131.293,
  "group": 18,
  "period": 5,
  "category": "noble gas",
  "electronegativity": 2.6
 },
 {
  "z": 56,
  "symbol": "Ba",
  "name_en": "Barium",
  "name_pt": "Bário",
  "name_es": "Bario",
  "mass": 137.327,
  "group": 2,
  "period": 6,
  "category": "alkaline earth",
  "electronegativity": 0.89
 },
 {
  "z": 74,
  "symbol": "W",
  "name_en": "Tungsten",
  "name_pt": "Tungstênio",
  "name_es": "Wolframio",
  "mass": 183.84,
  "group": 6,
  "period": 6,
  "category": "transition metal",
  "electronegativity": 2.36
 },
 {
  "z": 78,
  "symbol": "Pt",
  "name_en": "Platinum",
  "name_pt": "Platina",
  "name_es": "Platino",
  "mass": 195.084,
  "group": 10,
  "period": 6,
  "category": "transition metal",
  "electronegativity": 2.28
 },
 {
  "z": 79,
  "symbol": "Au",
  "name_en": "Gold",
  "name_pt": "Ouro",
  "name_es": "Oro",
  "mass": 196.967,
  "group": 11,
  "period": 6,
  "category": "transition metal",
  "electronegativity": 2.54
 },
 {
  "z": 80,
  "symbol": "Hg",
  "name_en": "Mercury",
  "name_pt": "Mercúrio",
  "name_es": "Mercurio",
  "mass": 200.592,
  "group": 12,
  "period": 6,
  "category": "transition metal",
  "electronegativity": 2.0
 },
 {
  "z": 82,
  "symbol": "Pb",
  "name_en": "Lead",
  "name_pt": "Chumbo",
  "name_es": "Plomo",
  "mass": 207.2,
  "group": 14,
  "period": 6,
  "category": "post-transition metal",
  "electronegativity": 2.33
 },
 {
  "z": 92,
  "symbol": "U",
  "name_en": "Uranium",
  "name_pt": "Urânio",
  "name_es": "Uranio",
  "mass": 238.029,
  "group": 3,
  "period": 7,
  "category": "actinide",
  "electronegativity": 1.38
 }
];

export interface Input { query?: string; category?: string; period?: number; }
export interface Result {
  reference_date: string; total_in_dataset: number; matched: number;
  elements: Element[]; categories: Record<string, number>;
  trend_note: string;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function analyze(input: Input): Result {
  let list = ELEMENTS;
  if (input.query) {
    const q = norm(input.query);
    list = list.filter((e) =>
      norm(e.symbol) === q || norm(e.name_en).includes(q) ||
      norm(e.name_pt).includes(q) || norm(e.name_es).includes(q) ||
      String(e.z) === q);
  }
  if (input.category) list = list.filter((e) => norm(e.category) === norm(input.category as string));
  if (input.period !== undefined) list = list.filter((e) => e.period === input.period);
  const categories: Record<string, number> = {};
  for (const e of ELEMENTS) categories[e.category] = (categories[e.category] ?? 0) + 1;
  return {
    reference_date: "2026-12-18",
    total_in_dataset: ELEMENTS.length,
    matched: list.length,
    elements: list,
    categories,
    trend_note: "Electronegativity generally rises left-to-right across a period and falls down a group; fluorine (3.98) is the peak in this dataset.",
  };
}

export function demoResult(): Result {
  return analyze({ period: 2 });
}

export function chartSVG(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="845" height="360" viewBox="0 0 845 360"><rect width="845" height="360" fill="#0a101c"/><text x="36" y="44" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff">Elements per period (dataset)</text><rect x="70" y="240.00" width="62" height="60.00" rx="8" fill="#a3e635"/><text x="101" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P1</text><text x="101" y="232.00" text-anchor="middle" font-size="13" fill="#ffffff">2</text><rect x="175" y="60.00" width="62" height="240.00" rx="8" fill="#a3e635"/><text x="206" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P2</text><text x="206" y="52.00" text-anchor="middle" font-size="13" fill="#ffffff">8</text><rect x="280" y="60.00" width="62" height="240.00" rx="8" fill="#a3e635"/><text x="311" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P3</text><text x="311" y="52.00" text-anchor="middle" font-size="13" fill="#ffffff">8</text><rect x="385" y="60.00" width="62" height="240.00" rx="8" fill="#a3e635"/><text x="416" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P4</text><text x="416" y="52.00" text-anchor="middle" font-size="13" fill="#ffffff">8</text><rect x="490" y="210.00" width="62" height="90.00" rx="8" fill="#a3e635"/><text x="521" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P5</text><text x="521" y="202.00" text-anchor="middle" font-size="13" fill="#ffffff">3</text><rect x="595" y="150.00" width="62" height="150.00" rx="8" fill="#a3e635"/><text x="626" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P6</text><text x="626" y="142.00" text-anchor="middle" font-size="13" fill="#ffffff">5</text><rect x="700" y="270.00" width="62" height="30.00" rx="8" fill="#a3e635"/><text x="731" y="326" text-anchor="middle" font-size="13" fill="#c9d6e8">P7</text><text x="731" y="262.00" text-anchor="middle" font-size="13" fill="#ffffff">1</text></svg>
`;
}
