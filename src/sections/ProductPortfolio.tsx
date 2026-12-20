import { useState, type CSSProperties } from "react";
import { catalogue, products } from "../constants";
import { Icon } from "../icons";

type ProductPortfolioProps = {
    onInquiry: (product: string) => void;
};

export function ProductPortfolio({ onInquiry }: ProductPortfolioProps) {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const product = products[active];

    function move(nextDirection: 1 | -1) {
        setDirection(nextDirection);
        setActive((current) => (current + nextDirection + products.length) % products.length);
    }

    return (
        <section
            id="products"
            aria-labelledby="portfolio-heading"
            className="bg-[#661917] text-paper"
        >
            <div className="wrap py-14 sm:py-16 lg:px-12 lg:py-[76px]">
                <div data-reveal-children className="mb-9 text-center sm:mb-12">
                    <p className="eyebrow mb-3 text-ochre">What we make</p>
                    <h2
                        id="portfolio-heading"
                        className="font-display text-4xl leading-tight tracking-tight sm:text-[52px]"
                    >
                        Our Product Portfolio
                    </h2>
                    <div
                        aria-hidden="true"
                        className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-ochre"
                    />
                    <p className="mx-auto mt-4 max-w-xl text-base text-[#f5e5d8]">
                        From individually quick-frozen (IQF) rice and vegetables to shelf-stable
                        retort meals and sauces, in retail and bulk packs.
                    </p>
                </div>

                <div
                    aria-roledescription="carousel"
                    aria-label="Product ranges"
                    className="mx-auto max-w-[1240px]"
                >
                    <article
                        key={active}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${active + 1} of ${products.length}: ${product.name}`}
                        className="portfolio-slide-enter overflow-hidden"
                        style={{ "--slide-direction": direction } as CSSProperties}
                    >
                        <div className="image-zoom relative isolate flex min-h-[300px] items-end overflow-hidden px-4 py-6 sm:min-h-[425px] sm:px-8 lg:min-h-[500px]">
                            <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_4%,black_78%,transparent_98%),linear-gradient(to_right,transparent,black_2%,black_98%,transparent)] [mask-composite:intersect]">
                                <img
                                    src={`/images/portfolio-${product.visual}.webp`}
                                    alt={product.alt}
                                    onError={(event) => {
                                        event.currentTarget.hidden = true;
                                    }}
                                    className="size-full object-cover"
                                />
                            </div>
                            <div>
                                <span className="inline-flex rounded-full bg-ochre px-3 py-1 text-xs font-bold tracking-wide text-[#4c1211]">
                                    {product.type}
                                </span>
                                <h3 className="mt-2 font-display text-3xl leading-tight [text-shadow:0_1px_10px_#35100d,0_2px_4px_#35100d] sm:text-4xl">
                                    {product.name}
                                </h3>
                            </div>
                        </div>

                        <div className="grid gap-6 px-2 py-6 sm:px-8 lg:grid-cols-[.9fr_1.5fr] lg:gap-12">
                            <div>
                                <p className="text-base leading-relaxed text-[#f5e5d8]">
                                    {product.detail}
                                </p>
                                <button
                                    type="button"
                                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-ochre hover:underline hover:underline-offset-4 focus-visible:outline-ochre"
                                    onClick={() => onInquiry(product.name)}
                                >
                                    Ask about this range <Icon name="arrow" />
                                </button>
                            </div>
                            <div>
                                <p className="eyebrow mb-3 text-ochre">Selected products</p>
                                <ul className="grid gap-x-6 gap-y-2 text-sm text-[#f0f0e7] sm:grid-cols-2">
                                    {product.examples.map((example) => (
                                        <li key={example} className="flex items-baseline gap-2.5">
                                            <span
                                                aria-hidden="true"
                                                className="size-1.5 shrink-0 rounded-full bg-ochre"
                                            />
                                            {example}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </article>

                    <div className="mt-4 flex items-center justify-between gap-4">
                        <p className="text-sm text-[#f5e5d8]" aria-live="polite">
                            {String(active + 1).padStart(2, "0")} /{" "}
                            {String(products.length).padStart(2, "0")}
                            <span className="sr-only"> — {product.name}</span>
                        </p>
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                aria-label="Previous product range"
                                onClick={() => move(-1)}
                                className="grid size-11 place-items-center rounded-full border border-[#cb9281] hover:border-ochre hover:bg-[#82302a] focus-visible:outline-ochre"
                            >
                                <Icon name="arrow" className="size-5 rotate-180" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next product range"
                                onClick={() => move(1)}
                                className="grid size-11 place-items-center rounded-full border border-[#cb9281] hover:border-ochre hover:bg-[#82302a] focus-visible:outline-ochre"
                            >
                                <Icon name="arrow" className="size-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div data-reveal className="mt-8 text-center">
                    <a
                        href={catalogue}
                        download
                        className="button border border-[#cb9281] text-paper hover:bg-[#82302a] focus-visible:outline-ochre"
                    >
                        Download Full Catalogue (PDF) <Icon name="arrow" />
                    </a>
                </div>
            </div>
        </section>
    );
}
