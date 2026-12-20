export function StorySection() {
    return (
        <section id="story" className="story-section">
            <div className="container story-section__layout">
                <figure data-reveal className="story-section__portrait">
                    <div className="story-section__image image-zoom">
                        <img
                            src="/images/ajay-katyal.jpg"
                            alt="Ajay Katyal"
                            onError={(event) => {
                                event.currentTarget.hidden = true;
                            }}
                            className="story-section__portrait-image"
                        />
                    </div>
                    <figcaption className="story-section__caption">
                        Ajay Katyal · Founder and Chief Enabler
                    </figcaption>
                </figure>
                <div data-reveal-children>
                    <p className="eyebrow story-section__eyebrow">Our founder</p>
                    <h2 className="display-heading story-section__title">
                        Connecting Indian farms to global shelves.
                    </h2>
                    <p className="story-section__paragraph">
                        Ajay Katyal brings more than three decades of experience in organic food and
                        agriculture. He co-founded Nature Pearls Private Limited in 2014 and led it
                        through the end of 2025.
                    </p>
                    <p className="story-section__paragraph">
                        Working alongside thousands of organic farmers inspired him to establish
                        O'Pure Foods Private Limited, with the aim of creating steadier demand for
                        their crops and improving farmer livelihoods.
                    </p>
                    <p className="story-section__paragraph">
                        Our mission is to make authentic Indian food easy to source, easy to trust
                        and ready for global shelves.
                    </p>
                </div>
            </div>
        </section>
    );
}
