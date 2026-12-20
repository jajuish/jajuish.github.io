import { useRef, useState } from "react";
import { catalogue, products } from "../constants";
import { GrainMark, Icon } from "../icons";

type ProductPortfolioProps = {
    onInquiry: (product: string) => void;
};

export function ProductPortfolio({ onInquiry }: ProductPortfolioProps) {
    const [active, setActive] = useState(0);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const track = useRef<HTMLDivElement>(null);

    function goToRange(index: number) {
        const viewport = track.current;
        if (!viewport || index < 0 || index >= products.length) return;

        const panel = viewport.children[index] as HTMLElement;
        viewport.scrollTo({
            top: panel.offsetTop,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
        });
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
                    data-reveal-children
                    className="grid items-start gap-7 md:grid-cols-[minmax(210px,1fr)_minmax(0,2.65fr)] lg:grid-cols-[minmax(250px,1fr)_minmax(0,3fr)] lg:gap-10"
                >
                    <div
                        role="tablist"
                        aria-label="Product ranges"
                        aria-orientation="vertical"
                        className="pt-1"
                    >
                        {products.map((item, index) => {
                            const isActive = active === index;
                            return (
                                <div
                                    key={item.visual}
                                    role="presentation"
                                    className="relative pb-4 pl-8 last:pb-0"
                                >
                                    {index < products.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-9 bottom-[-11px] left-[7px] w-px bg-[#cb9281]"
                                        />
                                    )}
                                    <button
                                        ref={(element) => {
                                            tabs.current[index] = element;
                                        }}
                                        type="button"
                                        role="tab"
                                        id={`range-tab-${index}`}
                                        aria-controls={`range-panel-${index}`}
                                        aria-selected={isActive}
                                        tabIndex={isActive ? 0 : -1}
                                        onClick={() => goToRange(index)}
                                        onKeyDown={(event) => {
                                            let next: number;
                                            if (event.key === "ArrowDown") {
                                                next = (index + 1) % products.length;
                                            } else if (event.key === "ArrowUp") {
                                                next =
                                                    (index + products.length - 1) % products.length;
                                            } else if (event.key === "Home") {
                                                next = 0;
                                            } else if (event.key === "End") {
                                                next = products.length - 1;
                                            } else {
                                                return;
                                            }
                                            event.preventDefault();
                                            goToRange(next);
                                            tabs.current[next]?.focus({ preventScroll: true });
                                        }}
                                        className={`group flex min-h-12 w-full items-center justify-between gap-2 rounded-sm py-2 text-left text-lg leading-tight font-bold hover:text-ochre focus-visible:outline-ochre lg:text-xl ${isActive ? "text-ochre" : "text-paper"}`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`absolute top-[17px] left-0 size-[15px] rounded-full border ${isActive ? "border-ochre bg-ochre" : "border-[#e7ae9e] bg-[#a75449] group-hover:border-ochre"}`}
                                        />
                                        {item.name}
                                        {isActive && (
                                            <Icon name="arrow" className="size-5 shrink-0" />
                                        )}
                                    </button>
                                    {isActive && (
                                        <p className="max-w-[31ch] pb-2 text-sm leading-relaxed text-[#f5e5d8]">
                                            {item.detail}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="min-w-0">
                        <div
                            ref={track}
                            onScroll={(event) => {
                                const viewport = event.currentTarget;
                                const center = viewport.scrollTop + viewport.clientHeight / 2;
                                let index = 0;
                                while (
                                    index + 1 < viewport.children.length &&
                                    (viewport.children[index + 1] as HTMLElement).offsetTop <=
                                        center
                                ) {
                                    index++;
                                }
                                setActive(index);
                            }}
                            className="relative h-[600px] snap-y snap-mandatory overflow-x-hidden overflow-y-auto [scrollbar-color:#cb9281_transparent] [scrollbar-width:thin] sm:h-[675px] lg:h-[730px]"
                        >
                            {products.map((item, index) => (
                                <div
                                    key={item.visual}
                                    role="tabpanel"
                                    id={`range-panel-${index}`}
                                    aria-labelledby={`range-tab-${index}`}
                                    inert={active !== index}
                                    tabIndex={0}
                                    className="min-h-full snap-start snap-always overflow-hidden focus-visible:outline-ochre focus-visible:-outline-offset-4"
                                >
                                    <div className="image-zoom relative isolate flex min-h-[300px] items-end overflow-hidden px-2 pt-5 sm:min-h-[425px] sm:px-4 lg:min-h-[500px]">
                                        <GrainMark className="absolute top-8 right-8 -z-20 h-24 w-20 text-ochre" />
                                        <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_4%,black_78%,transparent_98%),linear-gradient(to_right,transparent,black_2%,black_98%,transparent)] [mask-composite:intersect]">
                                            <img
                                                src={
                                                    item.visual === "rice"
                                                        ? "/images/portfolio-rice-and-super-grains.jpg"
                                                        : `/images/portfolio-${item.visual}.webp`
                                                }
                                                alt={item.alt}
                                                onError={(event) => {
                                                    event.currentTarget.hidden = true;
                                                }}
                                                className="size-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <span className="inline-flex rounded-full bg-ochre px-3 py-1 text-xs font-bold tracking-wide text-[#4c1211]">
                                                {item.type}
                                            </span>
                                            <h3 className="mt-2 font-display text-3xl leading-tight [text-shadow:0_1px_10px_#35100d,0_2px_4px_#35100d] sm:text-4xl">
                                                {item.name}
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="px-2 pt-5 pb-6 sm:px-4">
                                        <p className="eyebrow mb-3 text-ochre">Selected products</p>
                                        <ul className="grid gap-x-6 gap-y-2 text-sm text-[#f0f0e7] sm:grid-cols-2">
                                            {item.examples.map((example) => (
                                                <li
                                                    key={example}
                                                    className="flex items-baseline gap-2.5"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="size-1.5 shrink-0 rounded-full bg-ochre"
                                                    />
                                                    {example}
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            type="button"
                                            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-ochre hover:underline hover:underline-offset-4 focus-visible:outline-ochre"
                                            onClick={() => onInquiry(item.name)}
                                        >
                                            Ask about this range <Icon name="arrow" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 flex items-center justify-end gap-3">
                            <button
                                type="button"
                                aria-label="Previous range"
                                aria-disabled={active === 0}
                                onClick={() => goToRange(active - 1)}
                                className="grid size-11 place-items-center rounded-full border border-[#cb9281] hover:bg-[#82302a] focus-visible:outline-ochre aria-disabled:text-[#e3ada1] aria-disabled:hover:bg-transparent"
                            >
                                <Icon name="arrow" className="size-5 -rotate-90" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next range"
                                aria-disabled={active === products.length - 1}
                                onClick={() => goToRange(active + 1)}
                                className="grid size-11 place-items-center rounded-full border border-[#cb9281] hover:bg-[#82302a] focus-visible:outline-ochre aria-disabled:text-[#e3ada1] aria-disabled:hover:bg-transparent"
                            >
                                <Icon name="arrow" className="size-5 rotate-90" />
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
