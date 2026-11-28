// theme.js
export const blueTheme = {
  body: "#EDF9FE",
  text: "#001C55",
  expTxtColor: "#000a12",
  highlight: "#A6E1FA",
  dark: "#00072D",
  secondaryText: "#7F8DAA",
  imageHighlight: "#0E6BA8",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#0A2472",
  headerColor: "#0E6BA877",
  splashBg: "#001C55",
};

export const brownTheme = {
  body: "#FFFEFD",
  text: "#5D2A42",
  expTxtColor: "#000a12",
  highlight: "#FFF9EC",
  dark: "#00072D",
  secondaryText: "#8D697A",
  imageHighlight: "#E29F95",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#FB6376",
  headerColor: "#E29F9577",
  splashBg: "#5D2A42",
};

export const purpleTheme = {
  body: "#F8EFF4",
  text: "#231942",
  expTxtColor: "#000a12",
  highlight: "#E0B1CB",
  dark: "#00072D",
  secondaryText: "#655E7A",
  imageHighlight: "#BE95C4",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#5E548E",
  headerColor: "#BE95C477",
  splashBg: "#231942",
};

export const greenTheme = {
  body: "#FFFFEB",
  text: "#003F2F",
  expTxtColor: "#000a12",
  highlight: "#dddf00",
  dark: "#00072D",
  secondaryText: "#4CA58F",
  imageHighlight: "#55a630",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#007f5f",
  headerColor: "#55a63077",
  splashBg: "#003F2F",
};

export const redTheme = {
  body: "#FFF8E6",
  text: "#6a040f",
  expTxtColor: "#000a12",
  highlight: "#ffba08",
  dark: "#03071e",
  secondaryText: "#964F56",
  imageHighlight: "#dc2f02",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#9d0208",
  headerColor: "#dc2f0277",
  splashBg: "#6a040f",
};

export const blackTheme = {
  body: "#E5E5E5",
  text: "#14213d",
  expTxtColor: "#000a12",
  highlight: "#ffffff",
  dark: "#000000",
  secondaryText: "#5A6377",
  imageHighlight: "#fca311",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#8d99ae",
  headerColor: "#fca31177",
  splashBg: "#14213d",
};

export const pinkTheme = {
  body: "#FEE9F2",
  text: "#620E34",
  expTxtColor: "#000a12",
  highlight: "#FBA7CD",
  dark: "#31071A",
  secondaryText: "#ef476f",
  imageHighlight: "#ef476f",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#8d99ae",
  headerColor: "#ef476f77",
  splashBg: "#620E34",
};

export const violetTheme = {
  body: "#F4EEFC",
  text: "#430A58",
  expTxtColor: "#000a12",
  highlight: "#D6BEF4",
  dark: "#21052C",
  secondaryText: "#875599",
  imageHighlight: "#9b5de5",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#763D8B",
  headerColor: "#9b5de577",
  splashBg: "#430A58",
};

export const tealTheme = {
  body: "#E6FAF5",
  text: "#084c61",
  expTxtColor: "#000a12",
  highlight: "#9BEED8",
  dark: "#031E26",
  secondaryText: "#528190",
  imageHighlight: "#07beb8",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#56a3a6",
  headerColor: "#07beb877",
  splashBg: "#084c61",
};

export const orangeTheme = {
  body: "#FFF0EA",
  text: "#99401F",
  expTxtColor: "#000a12",
  highlight: "#FFB59A",
  dark: "#33150A",
  secondaryText: "#CC552A",
  imageHighlight: "#FF6B35",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#d7263d",
  headerColor: "#FF6B3577",
  splashBg: "#99401F",
};

export const yellowTheme = {
  body: "#FFD95D",
  text: "#5f4339",
  expTxtColor: "#000a12",
  highlight: "#ffff73",
  dark: "#8d6e63",
  secondaryText: "#5f4339",
  imageHighlight: "#ffea3d",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#4e342e",
  headerColor: "#FFEA3D",
  splashBg: "#5f4339",
};

export const materialDarkTheme = {
  body: "#263238",
  text: "#aeaeae",
  expTxtColor: "#000a12",
  highlight: "#4f5b62",
  dark: "#000a12",
  secondaryText: "#aeaeae",
  imageHighlight: "#607d8b",
  compImgHighlight: "#E6E6E6",
  jacketColor: "#8eacbb",
  headerColor: "#34515e",
  splashBg: "#4f5b62",
};

export const materialLightTheme = {
  body: "#ffffff",
  text: "#4c2b91",
  expTxtColor: "#000000",
  highlight: "#E9E3F5",
  dark: "#1d0c41",
  secondaryText: "#7d56c2",
  imageHighlight: "#2b1958",
  compImgHighlight: "#E1E2E1",
  jacketColor: "#E1E2E1",
  headerColor: "#E1E2E1",
  splashBg: "#7d56c2",
};

export const materialTealTheme = {
  body: "#ffffff",
  text: "#05505E",
  expTxtColor: "#000000",
  highlight: "#a1dded",
  dark: "#07292c",
  secondaryText: "#05505E",
  imageHighlight: "#0a343c",
  compImgHighlight: "#E1E2E1",
  jacketColor: "#E1E2E1",
  headerColor: "#E1E2E1",
  splashBg: "#05505E",
};

// ---- Portfolio palettes (preview any with ?palette=<name> in the URL) ----
const base = {
  expTxtColor: "#000a12",
  dark: "#05070F",
};

export const palettes = {
  aurora: {
    ...base,
    label: "Aurora (violet + cyan)",
    body: "#0A0F1F",
    surface: "#151C36",
    text: "#EEF1FB",
    cardText: "#C9D1EA",
    secondaryText: "#A7B1CF",
    highlight: "#151C36",
    imageHighlight: "#8B5CF6",
    compImgHighlight: "#28315A",
    jacketColor: "#22D3EE",
    headerColor: "#8B5CF677",
    splashBg: "#0A0F1F",
    accent: "#8B5CF6",
    accent2: "#22D3EE",
    accent3: "#F472B6",
    accentSoft: "#DDD6FE",
    onAccent: "#0A0F1F",
  },
  ember: {
    ...base,
    label: "Ember (orange + amber)",
    body: "#120C0A",
    surface: "#231713",
    text: "#FBF1EA",
    cardText: "#E8D6CB",
    secondaryText: "#C2A899",
    highlight: "#231713",
    imageHighlight: "#F97316",
    compImgHighlight: "#3A2A23",
    jacketColor: "#FBBF24",
    headerColor: "#F9731677",
    splashBg: "#120C0A",
    accent: "#F97316",
    accent2: "#FBBF24",
    accent3: "#FB7185",
    accentSoft: "#FED7AA",
    onAccent: "#120C0A",
  },
  emerald: {
    ...base,
    label: "Emerald (green + lime)",
    body: "#05130F",
    surface: "#0E241D",
    text: "#ECFDF5",
    cardText: "#C8E6DA",
    secondaryText: "#9CC2B4",
    highlight: "#0E241D",
    imageHighlight: "#10B981",
    compImgHighlight: "#1C3A30",
    jacketColor: "#A3E635",
    headerColor: "#10B98177",
    splashBg: "#05130F",
    accent: "#10B981",
    accent2: "#A3E635",
    accent3: "#2DD4BF",
    accentSoft: "#BBF7D0",
    onAccent: "#05130F",
  },
  gold: {
    ...base,
    label: "Midnight Gold (black + gold)",
    body: "#0B0B0E",
    surface: "#18171C",
    text: "#F7F3E8",
    cardText: "#DCD5C3",
    secondaryText: "#ABA48F",
    highlight: "#18171C",
    imageHighlight: "#D4AF37",
    compImgHighlight: "#2B2A30",
    jacketColor: "#F1D58A",
    headerColor: "#D4AF3777",
    splashBg: "#0B0B0E",
    accent: "#D4AF37",
    accent2: "#F1D58A",
    accent3: "#E8B4A0",
    accentSoft: "#F5E6B8",
    onAccent: "#0B0B0E",
  },
  ocean: {
    ...base,
    label: "Ocean (blue + sky)",
    body: "#06121F",
    surface: "#0F2236",
    text: "#EAF4FF",
    cardText: "#C9DCF0",
    secondaryText: "#9DB4CC",
    highlight: "#0F2236",
    imageHighlight: "#3B82F6",
    compImgHighlight: "#1D3550",
    jacketColor: "#38BDF8",
    headerColor: "#3B82F677",
    splashBg: "#06121F",
    accent: "#3B82F6",
    accent2: "#38BDF8",
    accent3: "#818CF8",
    accentSoft: "#BFDBFE",
    onAccent: "#06121F",
  },
  porcelain: {
    ...base,
    label: "Porcelain (light + indigo)",
    body: "#F6F7FB",
    surface: "#FFFFFF",
    text: "#0F172A",
    cardText: "#334155",
    secondaryText: "#5B6478",
    highlight: "#FFFFFF",
    imageHighlight: "#6366F1",
    compImgHighlight: "#E2E5EE",
    jacketColor: "#EC4899",
    headerColor: "#6366F155",
    splashBg: "#F6F7FB",
    accent: "#6366F1",
    accent2: "#EC4899",
    accent3: "#14B8A6",
    accentSoft: "#4338CA",
    onAccent: "#FFFFFF",
  },
};

export const auroraTheme = palettes.aurora;

function pickTheme() {
  try {
    const q = new URLSearchParams(window.location.search).get("palette");
    if (q && palettes[q]) return palettes[q];
  } catch (e) {}
  return palettes.aurora;
}

export const chosenTheme = pickTheme();

if (typeof document !== "undefined") {
  const r = document.documentElement.style;
  const t = chosenTheme;
  r.setProperty("--bg", t.body);
  r.setProperty("--surface", t.surface);
  r.setProperty("--text", t.text);
  r.setProperty("--card-text", t.cardText);
  r.setProperty("--secondary", t.secondaryText);
  r.setProperty("--accent", t.accent);
  r.setProperty("--accent2", t.accent2);
  r.setProperty("--accent3", t.accent3);
  r.setProperty("--accent-soft", t.accentSoft);
  r.setProperty("--on-accent", t.onAccent);
}
