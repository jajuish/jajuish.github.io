export const products = [
    {
        name: "Rice & Super Grains",
        type: "FROZEN · IQF",
        visual: "rice",
        alt: "A dark ceramic platter of cooked rice and mixed grains",
        detail: "Organic and natural frozen rice options, alongside quinoa blends and whole-grain medleys.",
        examples: [
            "Basmati and Jasmine Rice",
            "Vegetable Biryani and Peas Pulao",
            "Jeera Rice and Turmeric Basmati Rice",
            "Quinoa & Brown Rice Blend",
            "Seven Grain Whole Rice Medley",
        ],
    },
    {
        name: "Frozen Indian Specialties",
        type: "FROZEN · IQF",
        visual: "specialties",
        alt: "Golden samosas and flaky paratha with green chutney",
        detail: "A vegetarian range of cut vegetables, flatbreads, entrées, appetisers, breaded and battered foods, and traditional sweets.",
        examples: [
            "Sambar Mix Vegetables and sliced Lotus Root",
            "Malabar Paratha, Methi Thepla and Roti",
            "Punjabi Samosas and Vegetable Momos",
            "Masala Aloo Tikki and Crispy Paneer Bites",
            "Gulab Jamun and Kaju Katli",
        ],
    },
    {
        name: "Shelf-Stable Foods",
        type: "SHELF STABLE · RETORT",
        visual: "shelf-stable",
        alt: "Dal makhani served with basmati rice and mango chutney",
        detail: "Rice-based meals, prepared entrées, cooking sauces, chutneys, desserts, dry mixes, marinades and rubs.",
        examples: [
            "Steamed Basmati Rice and Tikka Masala Pilaf",
            "Dal Makhani and Palak Paneer",
            "Korma Base and Vindaloo Sauce Base",
            "Mango Chutney and Tamarind Chutney",
            "Dosa Mix and Tandoori Marinade",
        ],
    },
] as const;

export type Product = (typeof products)[number];
