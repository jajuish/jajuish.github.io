import { useState, type CSSProperties } from "react";
import { catalogue, products } from "../constants";
import { FlipCard } from "../components";
import JellyRadio from "../components/JellyRadio";
import { Icon } from "../icons";

type ProductCard = (typeof products)[number]["cards"][number];

function PortfolioFlipCard({ card, index }: { card: ProductCard; index: number }) {
    const number = String(index + 1).padStart(2, "0");

    return (
        <FlipCard
            className="product-carousel__flip-card"
            ariaLabel={`Flip card: ${card.title}`}
            flipOnClick={false}
            flipOnHover
            tilt={false}
            hoverScale={1.05}
            draggable={false}
            width={index < 3 ? 420 : 320}
            height={index < 3 ? 220 : 180}
            radius={12}
            background="#faf7ef"
            color="#661917"
            front={
                <div
                    className="product-carousel__card-face product-carousel__card-face--front"
                    style={{
                        backgroundImage: `linear-gradient(180deg, rgb(40 17 12 / 4%), rgb(40 17 12 / 12%) 45%, rgb(40 17 12 / 82%)), url("${card.image}")`,
                    }}
                >
                    <span className="product-carousel__card-index">{number}</span>
                    <Icon name="pointer" className="product-carousel__card-pointer" />
                    <h3>{card.title}</h3>
                </div>
            }
            back={
                <div className="product-carousel__card-face product-carousel__card-face--back">
                    <h3>{card.title}</h3>
                    <ul
                        className="product-carousel__card-items"
                        style={{
                            "--item-rows": Math.ceil(card.items.length / 2),
                        } as CSSProperties}
                    >
                        {card.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            }
        />
    );
}

type ProductPortfolioProps = {
    onInquiry: (product: string) => void;
};

export function ProductPortfolio({ onInquiry }: ProductPortfolioProps) {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const product = products[active];
    const canGoPrevious = active > 0;
    const canGoNext = active < products.length - 1;

    function move(nextDirection: 1 | -1) {
        const nextIndex = active + nextDirection;
        if (nextIndex < 0 || nextIndex >= products.length) return;
        setDirection(nextDirection);
        setActive(nextIndex);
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

                <JellyRadio
                    className="product-carousel__range-selector"
                    items={[
                        {
                            value: "frozen",
                            label: "Frozen (IQF technology)",
                            icon: <Icon name="snowflake" />,
                        },
                        {
                            value: "shelf-stable",
                            label: "Shelf Stable (Retort technology)",
                            icon: <Icon name="coffee" />,
                        },
                    ]}
                    value={active === 0 ? "frozen" : "shelf-stable"}
                    onChange={(_, index) => {
                        setDirection(index > active ? 1 : -1);
                        setActive(index);
                    }}
                    ariaLabel="Product range"
                    chipColor="transparent"
                    activeColor="transparent"
                    textColor="var(--color-moss)"
                    activeTextColor="var(--color-paper)"
                    size="lg"
                    gap={8}
                    radius={18}
                />

                <div
                    aria-roledescription="carousel"
                    aria-label="Product ranges"
                    className="product-carousel"
                >
                    <button
                        type="button"
                        aria-label="Previous product range"
                        onClick={() => move(-1)}
                        className="product-carousel__arrow"
                        aria-hidden={!canGoPrevious}
                        tabIndex={canGoPrevious ? 0 : -1}
                        disabled={!canGoPrevious}
                    >
                        <Icon name="arrow" className="icon icon--previous" />
                    </button>
                    <article
                        key={active}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${active + 1} of ${products.length}: ${product.name}`}
                        data-slide-direction={direction === 1 ? "next" : "previous"}
                        className="product-carousel__slide portfolio-slide-enter"
                        style={{ "--slide-direction": direction } as CSSProperties}
                    >
                        <div className="product-carousel__details">
                            <div className="product-carousel__card-grid">
                                <div className="product-carousel__card-row product-carousel__card-row--three">
                                    {product.cards.slice(0, 3).map((card, index) => (
                                        <PortfolioFlipCard
                                            key={card.title}
                                            card={card}
                                            index={index}
                                        />
                                    ))}
                                </div>
                                <div className="product-carousel__card-row product-carousel__card-row--four">
                                    {product.cards.slice(3).map((card, index) => (
                                        <PortfolioFlipCard
                                            key={card.title}
                                            card={card}
                                            index={index + 3}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="product-carousel__summary">
                                <button
                                    type="button"
                                    className="product-carousel__inquiry-link"
                                    onClick={() => onInquiry(product.name)}
                                >
                                    Ask about this range <Icon name="arrow" />
                                </button>
                            </div>
                        </div>
                    </article>
                    <button
                        type="button"
                        aria-label="Next product range"
                        onClick={() => move(1)}
                        className="product-carousel__arrow"
                        aria-hidden={!canGoNext}
                        tabIndex={canGoNext ? 0 : -1}
                        disabled={!canGoNext}
                    >
                        <Icon name="arrow" className="icon" />
                    </button>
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
