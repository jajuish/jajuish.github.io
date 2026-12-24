import { useState } from "react";
import { FlipCard } from "../components";
import { products } from "../constants";
import { Icon } from "../icons";
import "../styles/products-page.css";

export function ProductsPage() {
    const query = new URLSearchParams(window.location.search);
    const requestedRange = Number(query.get("range"));
    const initialRange = requestedRange >= 0 && requestedRange < products.length ? requestedRange : 0;
    const requestedCategory = query.get("category");
    const [activeRange, setActiveRange] = useState(initialRange);
    const [activeCategory, setActiveCategory] = useState(() => {
        const requestedIndex = products[initialRange].cards.findIndex((card) => card.title === requestedCategory);
        return requestedIndex >= 0 ? requestedIndex : 0;
    });
    const range = products[activeRange];
    const category = range.cards[activeCategory];

    return (
        <main className="products-page">
            <section className="products-page__banner" aria-label="Explore our products">
                <div className="products-page__banner-shade">
                    <a className="products-page__back-link" href="/#products">
                        <Icon name="arrow" /> Back to portfolio
                    </a>
                    <h1 className="display-heading">Explore our Products</h1>
                </div>
            </section>

            <div className="container products-page__content">
                <div className="products-page__range-tabs" role="tablist" aria-label="Product technology">
                    {products.map((item, index) => (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeRange === index}
                            className={`products-page__tab${activeRange === index ? " is-active" : ""}`}
                            key={item.name}
                            onClick={() => {
                                setActiveRange(index);
                                setActiveCategory(0);
                            }}
                        >
                            {index === 0 ? "Frozen (IQF)" : "Shelf Stable (Retort)"}
                        </button>
                    ))}
                </div>

                <div className="products-page__category-tabs" role="tablist" aria-label={`${range.name} categories`}>
                    {range.cards.map((card, index) => (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === index}
                            className={`products-page__tab${activeCategory === index ? " is-active" : ""}`}
                            key={card.title}
                            onClick={() => setActiveCategory(index)}
                        >
                            {card.title}
                        </button>
                    ))}
                </div>

                <section className="products-page__products" aria-label={`${category.title} products`}>
                    {category.items.map((item, index) => (
                        <FlipCard
                            key={item}
                            className="products-page__flip-card"
                            ariaLabel={`${item}: flip for product details`}
                            flipOnHover
                            flipOnClick
                            tilt={false}
                            draggable={false}
                            hoverScale={1.035}
                            width={260}
                            height={330}
                            radius={10}
                            background="#a90016"
                            color="#fff8e9"
                            front={
                                <div
                                    className="products-page__product-front"
                                    style={{ backgroundImage: `linear-gradient(180deg, rgb(60 0 0 / 0%) 40%, rgb(60 0 0 / 78%)), url("${category.image}")` }}
                                >
                                    <span className="products-page__product-image-wrap">
                                        <img src={category.image} alt={item} />
                                    </span>
                                    <span className="products-page__product-category">{category.title}</span>
                                    <h2>{item}</h2>
                                </div>
                            }
                            back={
                                <div className="products-page__product-back">
                                    <p className="eyebrow">Product details</p>
                                    <h2>{item}</h2>
                                    <dl>
                                        <div><dt>Length</dt><dd>{index % 2 === 0 ? "5 cm" : "8 cm"}</dd></div>
                                        <div><dt>Weight</dt><dd>{index % 2 === 0 ? "2 gm" : "4 gm"}</dd></div>
                                    </dl>
                                </div>
                            }
                        />
                    ))}
                </section>
            </div>
        </main>
    );
}
