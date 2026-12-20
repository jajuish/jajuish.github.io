import { capabilities, processIcons } from "../constants";
import { Icon } from "../icons";

type WholesaleSectionProps = {
    onInquiry: () => void;
};

export function WholesaleSection({ onInquiry }: WholesaleSectionProps) {
    return (
        <>
            <section id="wholesale" className="bg-[#f7efe2]">
                <div className="wrap py-16 lg:py-24">
                    <div data-reveal-children className="text-center">
                        <p className="eyebrow mb-4 text-[#795521]">Strategic alliance</p>
                        <h2 className="font-display text-4xl leading-tight tracking-tight text-[#661917] sm:text-6xl">
                            From farm to shelf,
                            <br className="hidden sm:block" />{" "}
                            <em className="font-normal">under your brand.</em>
                        </h2>
                        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-moss">
                            O'Pure Origins partners with Indus MFP (Indus Foods), combining its
                            manufacturing and processing capabilities with our product development,
                            market expertise and compliance support.
                        </p>
                    </div>
                    <ol
                        data-reveal-children
                        className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
                    >
                        {capabilities.map((item, index) => (
                            <li
                                key={item.title}
                                className="rounded-xl border border-[#dfcdb7] border-t-[3px] border-t-[#661917] bg-[#fffaf0] p-6 shadow-[0_8px_24px_#6619170c]"
                            >
                                <div className="mb-7 flex items-start justify-between gap-3">
                                    <span className="grid size-14 place-items-center rounded-full bg-[#661917] text-ochre">
                                        <Icon name={processIcons[index]} className="size-7" />
                                    </span>
                                    <span className="font-display text-3xl text-[#795521]">
                                        0{index + 1}
                                    </span>
                                </div>
                                <h3 className="font-display text-3xl text-[#661917]">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-moss">
                                    {item.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                    <p
                        data-reveal
                        className="mt-8 border-l-2 border-[#a47127] pl-4 text-sm leading-relaxed text-moss"
                    >
                        The company profile lists Indian Organic, USDA, Halal, GMP, APEDA,
                        BRC/HACCP, FSSAI and FDA under certifications. Confirm the applicable
                        documentation for your product and market.
                    </p>
                </div>
            </section>
            <section className="bg-forest text-paper">
                <div className="wrap flex flex-wrap items-center justify-between gap-7 py-14 lg:py-16">
                    <div data-reveal-children>
                        <p className="eyebrow mb-3 text-ochre">For trade buyers</p>
                        <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
                            Let's talk private label.
                        </h2>
                        <p className="mt-4 max-w-xl leading-relaxed">
                            Tell us which products you're sourcing, your target market and your
                            preferred retail or bulk pack formats.
                        </p>
                    </div>
                    <button
                        data-reveal
                        className="button bg-ochre text-forest hover:bg-[#f1cb88]"
                        onClick={onInquiry}
                    >
                        Prepare a Trade Inquiry <Icon name="arrow" />
                    </button>
                </div>
            </section>
        </>
    );
}
