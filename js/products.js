// Catalogue EPM : un objet par produit. Voir README.md pour ajouter ou modifier un produit.
// Une valeur identique dans les deux langues peut s'écrire comme un simple texte.
const FAMILIES = [
  {
    id: "",
    en: "All",
    fr: "Tout",
  },
  {
    id: "gauges",
    en: "Gauges and pressure",
    fr: "Mesure et pression",
  },
  {
    id: "hoses",
    en: "Hoses and tubing",
    fr: "Tuyaux et flexibles",
  },
  {
    id: "fittings",
    en: "Fittings",
    fr: "Raccords",
  },
  {
    id: "valves",
    en: "Valves and solenoids",
    fr: "Vannes et électrovannes",
  },
  {
    id: "suction",
    en: "Suction",
    fr: "Aspiration",
  },
  {
    id: "air",
    en: "Air accessories",
    fr: "Accessoires d’air",
  },
];

const SPEC_LABELS = {
  brand: {
    en: "Brand",
    fr: "Marque",
  },
  reference: {
    en: "Reference",
    fr: "Référence",
  },
  material: {
    en: "Material",
    fr: "Matière",
  },
  temperature: {
    en: "Temperature",
    fr: "Température",
  },
  pressure: {
    en: "Working pressure",
    fr: "Pression de service",
  },
  sizes: {
    en: "Sizes",
    fr: "Dimensions",
  },
  thread: {
    en: "Thread",
    fr: "Filetage",
  },
  fluids: {
    en: "Fluids",
    fr: "Fluides",
  },
  standard: {
    en: "Standard",
    fr: "Norme",
  },
  voltage: {
    en: "Voltage",
    fr: "Tension",
  },
  seals: {
    en: "Seals",
    fr: "Joints",
  },
  accuracy: {
    en: "Accuracy",
    fr: "Précision",
  },
  range: {
    en: "Adjustment range",
    fr: "Plage de réglage",
  },
  differential: {
    en: "Differential",
    fr: "Différentiel",
  },
  protection: {
    en: "Protection",
    fr: "Protection",
  },
  reset: {
    en: "Reset",
    fr: "Réarmement",
  },
  function: {
    en: "Function",
    fr: "Fonction",
  },
  orifices: {
    en: "Orifices",
    fr: "Orifices",
  },
  content: {
    en: "Content",
    fr: "Contenance",
  },
  packaging: {
    en: "Packaging",
    fr: "Conditionnement",
  },
  safety: {
    en: "Safety",
    fr: "Sécurité",
  },
  construction: {
    en: "Construction",
    fr: "Construction",
  },
  stock: {
    en: "In stock",
    fr: "Disponible",
  },
};

const PRODUCTS = [
  {
    n: "01",
    family: "gauges",
    drawing: "gauge",
    photo: "",
    name: {
      en: "Glycerine pressure gauge",
      fr: "Manomètre à glycérine",
    },
    detail: {
      en: "CITEC, MEI, WIKA",
      fr: "CITEC, MEI, WIKA",
    },
    description: {
      en: "Glycerine-filled gauge with bottom connection, for hydraulics, marine use, machinery and areas with vibration.",
      fr: "Manomètre rempli de glycérine à raccord vertical, pour l’hydraulique, le naval, les machines et les zones avec vibrations.",
    },
    specs: {
      brand: "CITEC, MEI, WIKA",
      sizes: {
        en: "100 mm dial",
        fr: "Cadran 100 mm",
      },
      thread: "1/2″",
      material: {
        en: "Stainless steel case, brass connection (MEI model)",
        fr: "Boîtier inox, connexion laiton (modèle MEI)",
      },
      accuracy: {
        en: "1.6 % (MEI model)",
        fr: "1,6 % (modèle MEI)",
      },
      standard: {
        en: "EN 837-1 (MEI model)",
        fr: "EN 837-1 (modèle MEI)",
      },
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "02",
    family: "valves",
    drawing: "valve",
    photo: "",
    name: {
      en: "VPC pneumatic solenoid valve",
      fr: "Électrovanne pneumatique VPC",
    },
    detail: {
      en: "VPC series",
      fr: "Série VPC",
    },
    description: {
      en: "Solenoid valve for pneumatic circuits, offered in several sizes and two voltages.",
      fr: "Électrovanne pour circuits pneumatiques, proposée en plusieurs tailles et deux tensions.",
    },
    specs: {
      reference: "PU225",
      material: {
        en: "Brass",
        fr: "Laiton",
      },
      sizes: "3/8″, 1/2″, 3/4″, 1 1/4″",
      voltage: "24 V, 220 V",
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "03",
    family: "hoses",
    drawing: "hot",
    photo: "",
    name: {
      en: "PTFE pneumatic hose",
      fr: "Tuyau pneumatique PTFE",
    },
    detail: {
      en: "Teflon",
      fr: "Téflon",
    },
    description: {
      en: "Heat- and chemical-resistant tubing for industrial uses, including food hygiene requirements. Flame resistant.",
      fr: "Tuyau résistant à la chaleur et aux produits chimiques, adapté aux exigences d’hygiène alimentaire. Résistant aux flammes.",
    },
    specs: {
      material: {
        en: "PTFE (polytetrafluoroethylene)",
        fr: "PTFE (polytétrafluoroéthylène)",
      },
      temperature: {
        en: "−65 to 260 °C; water: 0 to 100 °C",
        fr: "−65 à 260 °C ; eau : 0 à 100 °C",
      },
      fluids: {
        en: "Air, inert gas, water",
        fr: "Air, gaz inerte, eau",
      },
      sizes: "2×4, 4×6, 6×8, 8×10, 10×12 mm",
    },
    missing: ["pressure"],
  },
  {
    n: "04",
    family: "fittings",
    drawing: "fit",
    photo: "",
    name: {
      en: "Push-in fittings, stainless steel and copper",
      fr: "Raccords instantanés inox et cuivre",
    },
    detail: {
      en: "Stainless steel, copper",
      fr: "Inox, cuivre",
    },
    description: {
      en: "Electropolished stainless steel push-in fittings, suited to the chemical and food industries.",
      fr: "Raccords instantanés en inox électropoli, adaptés aux industries chimiques et alimentaires.",
    },
    specs: {
      material: {
        en: "AISI 316 stainless steel",
        fr: "Inox AISI 316",
      },
      seals: "Viton",
      pressure: {
        en: "0 to 20 bar",
        fr: "0 à 20 bar",
      },
      temperature: {
        en: "−20 to 150 °C",
        fr: "−20 à 150 °C",
      },
      sizes: {
        en: "For tubes from 4 to 16 mm",
        fr: "Pour tubes de 4 à 16 mm",
      },
    },
    missing: [],
  },
  {
    n: "05",
    family: "gauges",
    drawing: "switch",
    photo: "",
    name: {
      en: "KP36 pressure switch",
      fr: "Pressostat KP36",
    },
    detail: {
      en: "Danfoss, ref. 060-538766",
      fr: "Danfoss, réf. 060-538766",
    },
    description: {
      en: "Adjustable pressure switch with automatic reset.",
      fr: "Pressostat réglable à réarmement automatique.",
    },
    specs: {
      brand: "Danfoss",
      reference: "060-538766",
      range: {
        en: "2 to 14 bar",
        fr: "2 à 14 bar",
      },
      differential: {
        en: "0.7 to 4 bar",
        fr: "0,7 à 4 bar",
      },
      pressure: {
        en: "17 bar maximum",
        fr: "17 bar maximum",
      },
      thread: "G 1/4",
      protection: "IP55",
      reset: {
        en: "Automatic",
        fr: "Automatique",
      },
    },
    missing: ["material", "temperature"],
  },
  {
    n: "06",
    family: "hoses",
    drawing: "arm",
    photo: "",
    name: {
      en: "Reinforced food-grade hose",
      fr: "Tuyau alimentaire armé",
    },
    detail: {
      en: "Food-grade",
      fr: "Usage alimentaire",
    },
    description: {
      en: "Clear hose with a smooth bore and an embedded steel spiral. A food-grade version is available.",
      fr: "Tuyau transparent à intérieur lisse, avec spirale acier noyée. Une version alimentaire est disponible.",
    },
    specs: {
      material: "PVC",
      construction: {
        en: "Galvanised steel spiral",
        fr: "Spirale en acier galvanisé",
      },
      sizes: "10, 13, 16, 19, 25, 32, 40, 50, 60, 75, 100 mm",
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "07",
    family: "suction",
    drawing: "duct",
    photo: "",
    name: {
      en: "Suction and extraction duct",
      fr: "Gaine d’aspiration et d’extraction",
    },
    detail: {
      en: "Air, dust, chips",
      fr: "Air, poussières, copeaux",
    },
    description: {
      en: "Clear corrugated hose for extracting dust, powder, grain, sawdust, steam and air.",
      fr: "Tuyau annelé transparent pour extraire poussière, poudre, graines, sciure, vapeur et air.",
    },
    specs: {
      brand: "Wiseman",
      material: {
        en: "Polyethylene, bronze wire",
        fr: "Polyéthylène, fil en bronze",
      },
      sizes: "25, 32, 40, 50, 60, 75, 80, 90, 100, 110, 125, 140, 150, 160, 200, 250, 300 mm",
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "08",
    family: "air",
    drawing: "can",
    photo: "",
    name: {
      en: "High-pressure dust remover spray",
      fr: "Aérosol dépoussiérant haute pression",
    },
    detail: {
      en: "400 ml",
      fr: "400 ml",
    },
    description: {
      en: "Pressurised spray that removes dust from hard-to-reach places: lenses, computers, watchmaking and precision mechanics.",
      fr: "Aérosol sous pression qui chasse la poussière des endroits difficiles : optiques, ordinateurs, horlogerie et mécanique de précision.",
    },
    specs: {
      content: "400 ml",
      pressure: {
        en: "4 to 6 bar at 20 °C",
        fr: "4 à 6 bar à 20 °C",
      },
      packaging: {
        en: "Box of 12",
        fr: "Carton de 12",
      },
      safety: {
        en: "Extremely flammable",
        fr: "Extrêmement inflammable",
      },
    },
    missing: [],
  },
  {
    n: "09",
    family: "suction",
    drawing: "coil",
    photo: "",
    name: {
      en: "PU polyurethane tubing, 10 m coil",
      fr: "Tuyau polyuréthane PU, bobine de 10 m",
    },
    detail: {
      en: "Polyurethane",
      fr: "Polyuréthane",
    },
    description: {
      en: "Flexible hose for woodworking, dust and air extraction, supplied in 10 m coils.",
      fr: "Tuyau flexible pour le travail du bois et l’extraction de poussière et d’air, livré en bobine de 10 m.",
    },
    specs: {
      material: {
        en: "Polyurethane",
        fr: "Polyuréthane",
      },
      construction: {
        en: "Copper-coated steel wire",
        fr: "Fil d’acier revêtu de cuivre",
      },
      temperature: {
        en: "−40 to 90 °C",
        fr: "−40 à 90 °C",
      },
      packaging: {
        en: "10 m coil",
        fr: "Bobine de 10 m",
      },
    },
    missing: ["pressure"],
  },
  {
    n: "10",
    family: "valves",
    drawing: "check",
    photo: "",
    name: {
      en: "PCV pilot-operated check valve",
      fr: "Clapet anti-retour piloté PCV",
    },
    detail: {
      en: "PCV series",
      fr: "Série PCV",
    },
    description: {
      en: "Mounted on a cylinder, it holds the load if the air supply fails. A pilot signal reopens the exhaust.",
      fr: "Monté sur un vérin, il maintient la charge en cas de coupure d’air. Un signal de pilotage rouvre l’échappement.",
    },
    specs: {
      reference: "PCV06, PCV08, PCV10, PCV15",
      pressure: {
        en: "1 to 10 bar (0.1 to 1 MPa)",
        fr: "1 à 10 bar (0,1 à 1 MPa)",
      },
      thread: "1/8″, 1/4″, 3/8″, 1/2″ (BSP/PT)",
    },
    missing: ["material", "temperature"],
  },
  {
    n: "11",
    family: "fittings",
    drawing: "fit",
    photo: "",
    name: {
      en: "Quick coupling for compressors",
      fr: "Raccord rapide pour compresseur",
    },
    detail: {
      en: "Compressed air",
      fr: "Air comprimé",
    },
    description: {
      en: "Quick couplings and couplers for compressed-air lines and compressors.",
      fr: "Raccords rapides et coupleurs pour compresseurs et lignes d’air comprimé.",
    },
    specs: {
      fluids: {
        en: "Compressed air",
        fr: "Air comprimé",
      },
    },
    missing: ["material", "temperature", "pressure", "sizes"],
  },
  {
    n: "12",
    family: "hoses",
    drawing: "clear",
    photo: "",
    name: {
      en: "Silicone tube",
      fr: "Tube en silicone",
    },
    detail: {
      en: "SiO₂ silicone",
      fr: "Silicone SiO₂",
    },
    description: {
      en: "Flexible, unbreakable tube for the food and medical industries. UV and chemical resistant, can be sterilised.",
      fr: "Tube souple et incassable pour l’alimentaire et le médical. Résiste aux UV et aux produits chimiques, stérilisable.",
    },
    specs: {
      material: "Silicone (SiO₂)",
      temperature: {
        en: "−40 to 260 °C",
        fr: "−40 à 260 °C",
      },
    },
    missing: ["pressure", "sizes"],
  },
  {
    n: "13",
    family: "gauges",
    drawing: "gauge",
    photo: "",
    name: {
      en: "Taylan glycerine pressure gauge",
      fr: "Manomètre à glycérine Taylan",
    },
    detail: {
      en: "Taylan",
      fr: "Taylan",
    },
    description: {
      en: "Bourdon tube gauge for liquids and gases that are not abrasive and do not crystallise. Suitable for humid areas.",
      fr: "Manomètre à tube de Bourdon pour liquides et gaz non abrasifs et sans cristallisation. Adapté aux milieux humides.",
    },
    specs: {
      brand: "Taylan",
      material: {
        en: "AISI 304 stainless steel",
        fr: "Inox AISI 304",
      },
      pressure: {
        en: "Ranges from 0–0.6 to 0–600 bar, vacuum −1 to 0 bar",
        fr: "Plages de 0–0,6 à 0–600 bar, vide −1 à 0 bar",
      },
      stock: "−1/0 bar, 10 bar, 16 bar",
    },
    missing: ["temperature", "sizes"],
  },
  {
    n: "14",
    family: "gauges",
    drawing: "gauge",
    photo: "",
    name: {
      en: "WIKA pressure gauge",
      fr: "Manomètre WIKA",
    },
    detail: {
      en: "WIKA",
      fr: "WIKA",
    },
    description: {
      en: "WIKA pressure gauges, now available from EPM.",
      fr: "Manomètres WIKA, maintenant disponibles chez EPM.",
    },
    specs: {
      brand: "WIKA",
    },
    missing: ["material", "temperature", "pressure", "sizes"],
  },
  {
    n: "15",
    family: "valves",
    drawing: "valve",
    photo: "",
    name: {
      en: "VPCT high-temperature solenoid valve",
      fr: "Électrovanne haute température VPCT",
    },
    detail: {
      en: "VPCT series",
      fr: "Série VPCT",
    },
    description: {
      en: "Normally closed valve for hot media, with a choice of seals according to the fluid.",
      fr: "Électrovanne normalement fermée pour fluides chauds, avec joints au choix selon le fluide.",
    },
    specs: {
      reference: "VPCT015, VPCT020",
      material: {
        en: "Brass",
        fr: "Laiton",
      },
      function: {
        en: "Normally closed",
        fr: "Normalement fermée",
      },
      thread: {
        en: "1/2″ to 3/4″",
        fr: "1/2″ à 3/4″",
      },
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "16",
    family: "valves",
    drawing: "valve",
    photo: "",
    name: {
      en: "SLC solenoid valve for water dispensers",
      fr: "Électrovanne pour distributeur d’eau SLC",
    },
    detail: {
      en: "SLC series",
      fr: "Série SLC",
    },
    description: {
      en: "Food-grade plastic valve for water dispensers, washing machines and drinking systems.",
      fr: "Électrovanne plastique de niveau alimentaire pour fontaines à eau, machines à laver et systèmes d’abreuvement.",
    },
    specs: {
      reference: "SLC",
      material: {
        en: "PP or nylon",
        fr: "PP ou nylon",
      },
      orifices: {
        en: "2.5, 8 or 9 mm",
        fr: "2,5, 8 ou 9 mm",
      },
      thread: {
        en: "1/8″ to 1/4″",
        fr: "1/8″ à 1/4″",
      },
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "17",
    family: "valves",
    drawing: "cock",
    photo: "",
    name: {
      en: "Shut-off valve",
      fr: "Robinet d’arrêt",
    },
    detail: {
      en: "6 models",
      fr: "6 modèles",
    },
    description: {
      en: "Shut-off valves offered in six models.",
      fr: "Robinets d’arrêt proposés en six modèles.",
    },
    specs: {},
    missing: ["material", "temperature", "pressure", "sizes"],
  },
  {
    n: "18",
    family: "valves",
    drawing: "flow",
    photo: "",
    name: {
      en: "ASC one-way flow control valve",
      fr: "Régleur de débit unidirectionnel ASC",
    },
    detail: {
      en: "ASC200-08, ASC300-10",
      fr: "ASC200-08, ASC300-10",
    },
    description: {
      en: "One-way throttle valve that adjusts the speed of a pneumatic cylinder by limiting the air flow.",
      fr: "Étrangleur à un sens qui règle la vitesse d’un vérin pneumatique en limitant le débit d’air.",
    },
    specs: {
      reference: "ASC200-08, ASC300-10",
      thread: "1/4″ (ASC200-08), 3/8″ (ASC300-10)",
    },
    missing: ["material", "temperature", "pressure"],
  },
  {
    n: "19",
    family: "hoses",
    drawing: "clear",
    photo: "",
    name: {
      en: "Clear PVC crystal hose",
      fr: "Tuyau PVC cristal transparent",
    },
    detail: {
      en: "Food-grade",
      fr: "Usage alimentaire",
    },
    description: {
      en: "Clear food-grade crystal hose.",
      fr: "Tuyau cristal transparent de qualité alimentaire.",
    },
    specs: {
      material: "PVC",
    },
    missing: ["temperature", "pressure", "sizes"],
  },
  {
    n: "20",
    family: "hoses",
    drawing: "clear",
    photo: "",
    name: {
      en: "Food-grade crystal hose",
      fr: "Tuyau cristal alimentaire",
    },
    detail: {
      en: "Heliflex, ADFlex",
      fr: "Heliflex, ADFlex",
    },
    description: {
      en: "Food-grade crystal hose with reinforcing threads.",
      fr: "Tuyau cristal alimentaire avec fils de renfort.",
    },
    specs: {
      brand: "Heliflex, ADFlex",
      sizes: "DN 8, 10, 12, 16, 19, 25, 30, 40, 50 mm",
    },
    missing: ["material", "temperature", "pressure"],
  },
  {
    n: "21",
    family: "hoses",
    drawing: "tube",
    photo: "",
    name: {
      en: "PA12 polyamide tubing",
      fr: "Tuyau polyamide PA12",
    },
    detail: {
      en: "Polyamide",
      fr: "Polyamide",
    },
    description: {
      en: "Flexible PA12 polyamide tubing.",
      fr: "Tuyau flexible en polyamide PA12.",
    },
    specs: {
      material: {
        en: "Polyamide PA12",
        fr: "Polyamide PA12",
      },
    },
    missing: ["temperature", "pressure", "sizes"],
  },
  {
    n: "22",
    family: "hoses",
    drawing: "hot",
    photo: "",
    name: {
      en: "Compressed-air hose",
      fr: "Tuyau pour air comprimé",
    },
    detail: {
      en: "Compressed air",
      fr: "Air comprimé",
    },
    description: {
      en: "Clear hose reinforced with a nylon braid, compatible with a wide range of chemicals.",
      fr: "Tuyau transparent renforcé d’une tresse nylon, compatible avec de nombreux produits chimiques.",
    },
    specs: {
      material: {
        en: "PVC, nylon braid",
        fr: "PVC, tresse nylon",
      },
      fluids: {
        en: "Compressed air, water, gas",
        fr: "Air comprimé, eau, gaz",
      },
      sizes: {
        en: "Inner diameter 6, 8, 10, 12, 15 mm",
        fr: "Diamètre intérieur 6, 8, 10, 12, 15 mm",
      },
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "23",
    family: "hoses",
    drawing: "arm",
    photo: "",
    name: {
      en: "Reinforced industrial hose",
      fr: "Tuyau renforcé industrie",
    },
    detail: {
      en: "Industrial use",
      fr: "Usage industriel",
    },
    description: {
      en: "Reinforced flexible hose for industrial use.",
      fr: "Tuyau flexible renforcé pour usage industriel.",
    },
    specs: {},
    missing: ["material", "temperature", "pressure", "sizes"],
  },
  {
    n: "24",
    family: "fittings",
    drawing: "elbow",
    photo: "",
    name: {
      en: "BSPT ferrule fitting",
      fr: "Raccord à coiffe BSPT",
    },
    detail: {
      en: "BSPT thread",
      fr: "Filetage BSPT",
    },
    description: {
      en: "Fast to fit and remove by hand thanks to the knurled nut.",
      fr: "Montage et démontage rapides à la main grâce à l’écrou moleté.",
    },
    specs: {
      material: {
        en: "Nickel-plated brass",
        fr: "Laiton nickelé",
      },
      fluids: {
        en: "Compressed air",
        fr: "Air comprimé",
      },
      pressure: {
        en: "Vacuum to 18 bar",
        fr: "Vide à 18 bar",
      },
      temperature: {
        en: "−40 to 100 °C",
        fr: "−40 à 100 °C",
      },
      thread: "1/8″, 1/4″ BSPT",
      sizes: {
        en: "For tubes 4, 6, 8, 10 mm",
        fr: "Pour tubes 4, 6, 8, 10 mm",
      },
    },
    missing: [],
  },
  {
    n: "25",
    family: "fittings",
    drawing: "elbow",
    photo: "",
    name: {
      en: "Piping accessories",
      fr: "Accessoires de tuyauterie",
    },
    detail: {
      en: "Connection",
      fr: "Raccordement",
    },
    description: {
      en: "Couplings, adapters, reducers and nipples for food, steam and industrial applications.",
      fr: "Raccords, adaptateurs, réductions et mamelons pour l’alimentaire, la vapeur et l’industrie.",
    },
    specs: {
      sizes: "1/8″, 1/4″, 3/8″, 1/2″",
    },
    missing: ["material", "temperature", "pressure"],
  },
  {
    n: "26",
    family: "fittings",
    drawing: "fit",
    photo: "",
    name: {
      en: "Connectors for rotary tools",
      fr: "Connecteurs pour outils rotatifs",
    },
    detail: {
      en: "Air hose",
      fr: "Tuyau d’air",
    },
    description: {
      en: "Air hose connectors for rotary tools, with 2-way and 3-way distributors.",
      fr: "Connecteurs de tuyau d’air pour outils rotatifs, avec distributeurs 2 et 3 voies.",
    },
    specs: {
      material: {
        en: "Brass",
        fr: "Laiton",
      },
      thread: "NPT",
    },
    missing: ["temperature", "pressure"],
  },
  {
    n: "27",
    family: "suction",
    drawing: "duct",
    photo: "",
    name: {
      en: "Polyurethane suction hose",
      fr: "Tuyau d’aspiration polyuréthane",
    },
    detail: {
      en: "Polyurethane",
      fr: "Polyuréthane",
    },
    description: {
      en: "Elastic hose with high resistance to abrasion and chemicals.",
      fr: "Tuyau élastique très résistant à l’abrasion et aux produits chimiques.",
    },
    specs: {
      material: {
        en: "Polyurethane",
        fr: "Polyuréthane",
      },
      temperature: {
        en: "−40 to 90 °C",
        fr: "−40 à 90 °C",
      },
    },
    missing: ["pressure", "sizes"],
  },
  {
    n: "28",
    family: "suction",
    drawing: "duct",
    photo: "",
    name: {
      en: "Flexible ventilation hose",
      fr: "Tuyau de ventilation flexible",
    },
    detail: {
      en: "Ventilation and suction",
      fr: "Ventilation et aspiration",
    },
    description: {
      en: "For dust and air extraction in industrial ventilation and shipyards. Withstands crushing, abrasion and weather.",
      fr: "Pour l’aspiration de poussière et d’air en ventilation industrielle et chantiers navals. Résiste à l’écrasement, à l’abrasion et aux intempéries.",
    },
    specs: {
      construction: {
        en: "Outer helix",
        fr: "Hélice extérieure",
      },
      sizes: "40 mm, 100 mm",
    },
    missing: ["material", "temperature", "pressure"],
  },
  {
    n: "29",
    family: "air",
    drawing: "mute",
    photo: "",
    name: {
      en: "Pneumatic exhaust silencer",
      fr: "Silencieux d’échappement pneumatique",
    },
    detail: {
      en: "Air exhaust",
      fr: "Échappement d’air",
    },
    description: {
      en: "Reduces the noise of compressed air at the exhaust.",
      fr: "Réduit le bruit de l’air comprimé à l’échappement.",
    },
    specs: {
      sizes: "1/8″, 1/4″, 3/8″, 1/2″",
      fluids: {
        en: "Compressed air",
        fr: "Air comprimé",
      },
    },
    missing: ["material", "temperature", "pressure"],
  },
];
