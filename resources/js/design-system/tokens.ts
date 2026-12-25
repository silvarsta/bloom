export const palette = {
  porcelainIvory: "#FFFCF6",
  warmAlabaster: "#F7F1E7",
  softLinen: "#EFE6D8",
  petalPink: "#F5DCE5",
  vintageRose: "#BD8499",
  vintageRoseDeep: "#9C657A",
  pistachioGreen: "#CED9B7",
  pistachioDeep: "#8E9D73",
  butterYellow: "#F7E6A9",
  ribbonBlue: "#C5D6E4",
  ribbonBlueDeep: "#8FAAC0",
  warmMocha: "#A18A76",
  deepBlackberry: "#40343F",
  blackberryMuted: "#6B5B69",
  blackberryHairline: "rgba(64, 52, 63, 0.14)",
} as const;

export const motionTokens = {
  editorialEase: "cubic-bezier(0.22, 1, 0.36, 1)",
  silkEase: "cubic-bezier(0.16, 1, 0.3, 1)",
  durationFast: 0.35,
  durationMedium: 0.75,
  durationSlow: 1.15,
} as const;

export const zLayers = {
  background: 0,
  canvas: 10,
  content: 20,
  floatingFloral: 25,
  stickyOverlay: 30,
  navigation: 50,
  modal: 70,
} as const;
