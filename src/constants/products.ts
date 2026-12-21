export const products = [
    {
        name: "Frozen Indian Specialties",
        type: "FROZEN - IQF",
        visual: "specialties",
        alt: "Golden samosas and flaky paratha with green chutney",
        detail: "A vegetarian range of cut vegetables, flatbreads, entrees, appetisers, breaded and battered foods, and traditional sweets.",
        cards: [
            {
                title: "Cut vegetables",
                detail: "A selection of cut vegetables in the frozen range.",
            },
            { title: "Flatbreads", detail: "Flatbreads from our Indian specialties range." },
            { title: "Entrees", detail: "Vegetarian entrees for the table." },
            { title: "Appetisers", detail: "Appetisers from the frozen range." },
            { title: "Breaded & battered", detail: "Breaded and battered food options." },
            { title: "Traditional sweets", detail: "Traditional sweets to round off a meal." },
            { title: "IQF vegetables", detail: "Individually quick-frozen vegetable options." },
        ],
    },
    {
        name: "Shelf-Stable Foods",
        type: "SHELF STABLE - RETORT",
        visual: "shelf-stable",
        alt: "Dal makhani served with basmati rice and mango chutney",
        detail: "Rice-based meals, prepared entrees, cooking sauces, chutneys, desserts, dry mixes, marinades and rubs.",
        cards: [
            { title: "Rice-based meals", detail: "Shelf-stable meals built around rice." },
            { title: "Prepared entrees", detail: "Prepared entrees in the shelf-stable range." },
            { title: "Cooking sauces", detail: "Cooking sauces for a variety of meals." },
            { title: "Chutneys", detail: "Chutneys to serve alongside meals and snacks." },
            { title: "Desserts", detail: "Desserts from the shelf-stable range." },
            { title: "Dry mixes", detail: "Dry mixes for convenient preparation." },
            { title: "Marinades & rubs", detail: "Marinades and rubs for added flavour." },
        ],
    },
] as const;

export type Product = (typeof products)[number];
