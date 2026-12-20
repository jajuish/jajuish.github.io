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
        <section id="products" aria-labelledby="portfolio-heading" className="portfolio-section">
            <div className="container portfolio-section__content">
                <div data-reveal-children className="portfolio-section__intro">
                    <p className="eyebrow portfolio-section__eyebrow">What we make</p>
                    <h2 id="portfolio-heading" className="display-heading portfolio-section__title">
                        Our Product Portfolio
                    </h2>
                    <div aria-hidden="true" className="portfolio-section__divider" />
                    <p className="portfolio-section__description">
                        From individually quick-frozen (IQF) rice and vegetables to shelf-stable
                        retort meals and sauces, in retail and bulk packs.
                    </p>
                </div>

                <div
                    aria-roledescription="carousel"
                    aria-label="Product ranges"
                    className="product-carousel"
                >
                    <article
                        key={active}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${active + 1} of ${products.length}: ${product.name}`}
                        className="product-carousel__slide portfolio-slide-enter"
                        style={{ "--slide-direction": direction } as CSSProperties}
                    >
                        <div className="product-carousel__image image-zoom">
                            <div className="product-carousel__image-mask">
                                <img
                                    src={`/images/portfolio-${product.visual}.webp`}
                                    alt={product.alt}
                                    onError={(event) => {
                                        event.currentTarget.hidden = true;
                                    }}
                                    className="product-carousel__photo"
                                />
                            </div>
                            <div className="product-carousel__image-caption">
                                <span className="product-carousel__badge">{product.type}</span>
                                <h3 className="product-carousel__slide-title">{product.name}</h3>
                            </div>
                        </div>

                        <div className="product-carousel__details">
                            <div className="product-carousel__summary">
                                <p className="product-carousel__detail">{product.detail}</p>
                                <button
                                    type="button"
                                    className="product-carousel__inquiry-link"
                                    onClick={() => onInquiry(product.name)}
                                >
                                    Ask about this range <Icon name="arrow" />
                                </button>
                            </div>
                            <div className="product-carousel__examples-wrap">
                                <p className="eyebrow product-carousel__examples-heading">
                                    Selected products
                                </p>
                                <ul className="product-carousel__examples">
                                    {product.examples.map((example) => (
                                        <li key={example} className="product-carousel__example">
                                            <span
                                                aria-hidden="true"
                                                className="product-carousel__example-bullet"
                                            />
                                            {example}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </article>

                    <div className="product-carousel__controls">
                        <p className="product-carousel__counter" aria-live="polite">
                            {String(active + 1).padStart(2, "0")} /{" "}
                            {String(products.length).padStart(2, "0")}
                            <span className="visually-hidden"> — {product.name}</span>
                        </p>
                        <div className="product-carousel__arrows">
                            <button
                                type="button"
                                aria-label="Previous product range"
                                onClick={() => move(-1)}
                                className="product-carousel__arrow"
                            >
                                <Icon name="arrow" className="icon icon--previous" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next product range"
                                onClick={() => move(1)}
                                className="product-carousel__arrow"
                            >
                                <Icon name="arrow" className="icon" />
                            </button>
                        </div>
                    </div>
                </div>

                <div data-reveal className="portfolio-section__catalogue">
                    <a
                        href={catalogue}
                        download
                        className="button portfolio-section__catalogue-button"
                    >
                        Download Full Catalogue (PDF) <Icon name="arrow" />
                    </a>
                </div>
            </div>
        </section>
    );
}
