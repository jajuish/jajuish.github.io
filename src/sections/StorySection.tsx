export function StorySection() {
    return (
        <section id="story" className="border-y border-[#e4d9c4] bg-[#f1ebde]">
            <div className="wrap grid items-center gap-8 py-14 md:grid-cols-[minmax(0,.6fr)_1fr] md:gap-16 lg:py-20">
                <figure data-reveal className="mx-auto w-full max-w-[300px]">
                    <div className="image-zoom grid aspect-[.7] place-items-center overflow-hidden rounded bg-forest text-ochre">
                        <img
                            src="/images/ajay-katyal.jpg"
                            alt="Ajay Katyal"
                            onError={(event) => {
                                event.currentTarget.hidden = true;
                            }}
                            className="z-10 col-start-1 row-start-1 size-full object-cover"
                        />
                    </div>
                    <figcaption className="mt-3 text-sm text-moss">
                        Ajay Katyal · Founder and Chief Enabler
                    </figcaption>
                </figure>
                <div data-reveal-children>
                    <p className="eyebrow mb-3 text-[#795521]">Our founder</p>
                    <h2 className="font-display text-4xl leading-tight tracking-tight lg:text-5xl">
                        Connecting Indian farms to global shelves.
                    </h2>
                    <p className="mt-4 max-w-xl leading-relaxed text-moss">
                        Ajay Katyal brings more than three decades of experience in organic food and
                        agriculture. He co-founded Nature Pearls Private Limited in 2014 and led it
                        through the end of 2025.
                    </p>
                    <p className="mt-3 max-w-xl leading-relaxed text-moss">
                        Working alongside thousands of organic farmers inspired him to establish
                        O'Pure Foods Private Limited, with the aim of creating steadier demand for
                        their crops and improving farmer livelihoods.
                    </p>
                    <p className="mt-3 max-w-xl leading-relaxed text-moss">
                        Our mission is to make authentic Indian food easy to source, easy to trust
                        and ready for global shelves.
                    </p>
                </div>
            </div>
        </section>
    );
}
