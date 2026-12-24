import { useEffect, useRef, useState } from "react";
import { Footer, Header, Inquiry, Modal } from "./components";
import { brand } from "./constants";
import { HeroSection, ProductPortfolio, ProductsPage, StorySection, WholesaleSection } from "./sections";

export default function App() {
    const [inquiry, setInquiry] = useState<string | null>(null);
    const isProductsPage = window.location.pathname.replace(/\/$/, "") === "/products";
    const pageRef = useRef<HTMLDivElement>(null);
    const showInquiry = (product = "") => setInquiry(product);

    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;

        const elements = pageRef.current?.querySelectorAll(
            "[data-reveal], [data-reveal-children] > *",
        );
        const observer = new IntersectionObserver((entries) => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                target.classList.add("slide-up-in-view");
                observer.unobserve(target);
            }
        });

        elements?.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, []);

    return (
        <div id="top" ref={pageRef} className="app-shell">
            <title>{isProductsPage ? `${brand} | Products` : `${brand} | Authentic Indian Food for Global Markets`}</title>
            <Header onInquiry={() => showInquiry()} homePath={isProductsPage ? "/" : ""} />
            {isProductsPage ? (
                <ProductsPage />
            ) : (
                <main>
                    <HeroSection />
                    <ProductPortfolio onInquiry={showInquiry} />
                    <StorySection />
                    <WholesaleSection onInquiry={() => showInquiry()} />
                </main>
            )}
            <Footer />
            {inquiry !== null && (
                <Modal onClose={() => setInquiry(null)}>
                    <Inquiry product={inquiry} />
                </Modal>
            )}
        </div>
    );
}
