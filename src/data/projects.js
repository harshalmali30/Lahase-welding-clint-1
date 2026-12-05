import { publicAsset } from "../lib/public-asset.js";

export const projects = [
  {
    title: "Workshop entry gate",
    category: "Custom fabrication",
    location: "Residential",
    image: publicAsset("images/project-gate.svg"),
    imageAlt: "Illustrated steel entry gate with orange crossbars",
  },
  {
    title: "Floating steel staircase",
    category: "Structural welding",
    location: "Commercial",
    image: publicAsset("images/project-staircase.svg"),
    imageAlt: "Illustrated modern steel staircase with orange stringer",
  },
  {
    title: "Courtyard canopy",
    category: "Bespoke metalwork",
    location: "Residential",
    image: publicAsset("images/project-canopy.svg"),
    imageAlt: "Illustrated metal canopy frame against a dusky sky",
  },
];
