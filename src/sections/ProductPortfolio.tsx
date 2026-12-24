import { useState, type CSSProperties } from "react";
import { catalogue, products } from "../constants";
import JellyRadio from "../components/JellyRadio";
import { Icon } from "../icons";

type ProductCard = (typeof products)[number]["cards"][number];

function PortfolioCard({ card, index, rangeIndex }: { card: ProductCard; index: number; rangeIndex: number }) {
    return (
        <a
            className="product-carousel__portfolio-card"
            href={`/products?range=${rangeIndex}&category=${encodeURIComponent(card.title)}`}
            aria-label={`View ${card.title} products`}
            style={{
                "--portfolio-card-image": `linear-gradient(180deg, rgb(40 17 12 / 4%), rgb(40 17 12 / 12%) 45%, rgb(40 17 12 / 82%)), url("${card.image}")`,
            } as CSSProperties}
        >
            <span className="product-carousel__card-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{card.title}</h3>
            <span className="product-carousel__portfolio-card-action">Explore products <Icon name="arrow" /></span>
        </a>
    );
}

type ProductPortfolioProps = {
    onInquiry: (product: string) => void;
};

export function ProductPortfolio({ onInquiry }: ProductPortfolioProps) {
    const [active, setActive] = useState(0);
    const product = products[active];

    return (
        <section id="products" aria-labelledby="portfolio-heading" className="portfolio-section">
            <div className="container portfolio-section__content">
                <div data-reveal-children className="portfolio-section__intro">
                    <p className="eyebrow portfolio-section__eyebrow">What we make</p>
                    <h2 id="portfolio-heading" className="display-heading portfolio-section__title">Our Product Portfolio</h2>
                    <div aria-hidden="true" className="portfolio-section__divider" />
                    <p className="portfolio-section__description">
                        From individually quick-frozen (IQF) rice and vegetables to shelf-stable
                        retort meals and sauces, in retail and bulk packs.
                    </p>
                </div>

                <JellyRadio
                    className="product-carousel__range-selector"
                    items={[
                        { value: "frozen", label: "Frozen (IQF technology)", icon: <Icon name="snowflake" /> },
                        { value: "shelf-stable", label: "Shelf Stable (Retort technology)", icon: <Icon name="coffee" /> },
                    ]}
                    value={active === 0 ? "frozen" : "shelf-stable"}
                    onChange={(_, index) => setActive(index)}
                    ariaLabel="Product range"
                    chipColor="transparent"
                    activeColor="transparent"
                    textColor="var(--color-moss)"
                    activeTextColor="var(--color-paper)"
                    size="lg"
                    gap={8}
                    radius={18}
                />

                <div className="product-carousel__scroll-shell">
                    <div className="product-carousel__scroll-row" aria-label={`${product.name} categories`}>
                        {product.cards.map((card, index) => (
                            <PortfolioCard key={card.title} card={card} index={index} rangeIndex={active} />
                        ))}
                    </div>
                </div>

                <div className="portfolio-section__catalogue">
                    <a className="product-carousel__view-all-link" href="/products">
                        View all products <Icon name="arrow" />
                    </a>
                </div>
                <div className="portfolio-section__catalogue-actions">
                    <button type="button" className="button portfolio-section__catalogue-button"
                        onClick={() => onInquiry(product.name)}>
                        Ask about this range <Icon name="arrow" />
                    </button>
                    <a href={catalogue} download className="button portfolio-section__catalogue-button">
                        Download Full Catalogue (PDF) <Icon name="arrow" />
                    </a>
                </div>
            </div>
        </section>
    );
}
