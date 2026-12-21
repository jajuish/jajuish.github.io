export const products = [
    {
        name: "Frozen Indian Specialties",
        type: "FROZEN · IQF",
        visual: "specialties",
        alt: "Golden samosas and flaky paratha with green chutney",
        detail: "A vegetarian range of cut vegetables, flatbreads, entrées, appetisers, breaded and battered foods, and traditional sweets.",
    },
    {
        name: "Shelf-Stable Foods",
        type: "SHELF STABLE · RETORT",
        visual: "shelf-stable",
        alt: "Dal makhani served with basmati rice and mango chutney",
        detail: "Rice-based meals, prepared entrées, cooking sauces, chutneys, desserts, dry mixes, marinades and rubs.",
    },
] as const;

export type Product = (typeof products)[number];
