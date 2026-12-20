import { capabilities, processIcons } from "../constants";
import { Icon } from "../icons";

type WholesaleSectionProps = {
    onInquiry: () => void;
};

export function WholesaleSection({ onInquiry }: WholesaleSectionProps) {
    return (
        <>
            <section id="wholesale" className="wholesale-section">
                <div className="container wholesale-section__content">
                    <div data-reveal-children className="wholesale-section__intro">
                        <p className="eyebrow wholesale-section__eyebrow">Strategic alliance</p>
                        <h2 className="display-heading wholesale-section__title">
                            From farm to shelf,
                            <br className="wholesale-section__desktop-break" />{" "}
                            <em>under your brand.</em>
                        </h2>
                        <p className="wholesale-section__description">
                            O'Pure Origins partners with Indus MFP (Indus Foods), combining its
                            manufacturing and processing capabilities with our product development,
                            market expertise and compliance support.
                        </p>
                    </div>
                    <ol data-reveal-children className="capability-list">
                        {capabilities.map((item, index) => (
                            <li key={item.title} className="capability-card">
                                <div className="capability-card__top">
                                    <span className="capability-card__icon">
                                        <Icon
                                            name={processIcons[index]}
                                            className="icon icon--large"
                                        />
                                    </span>
                                    <span className="capability-card__number">0{index + 1}</span>
                                </div>
                                <h3 className="capability-card__title">{item.title}</h3>
                                <p className="capability-card__description">{item.text}</p>
                            </li>
                        ))}
                    </ol>
                    <p data-reveal className="wholesale-section__certifications">
                        The company profile lists Indian Organic, USDA, Halal, GMP, APEDA,
                        BRC/HACCP, FSSAI and FDA under certifications. Confirm the applicable
                        documentation for your product and market.
                    </p>
                </div>
            </section>
            <section className="trade-cta">
                <div className="container trade-cta__inner">
                    <div data-reveal-children>
                        <p className="eyebrow trade-cta__eyebrow">For trade buyers</p>
                        <h2 className="display-heading trade-cta__title">
                            Let's talk private label.
                        </h2>
                        <p className="trade-cta__description">
                            Tell us which products you're sourcing, your target market and your
                            preferred retail or bulk pack formats.
                        </p>
                    </div>
                    <button data-reveal className="button button--ochre" onClick={onInquiry}>
                        Prepare a Trade Inquiry <Icon name="arrow" />
                    </button>
                </div>
            </section>
        </>
    );
}
