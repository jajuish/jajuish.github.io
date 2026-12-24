import { useState } from "react";
import { links } from "../constants";
import { Icon } from "../icons";
import { Brand } from "./Brand";

type HeaderProps = {
    onInquiry: () => void;
    homePath?: string;
};

export function Header({ onInquiry, homePath = "" }: HeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const openInquiry = () => {
        setMenuOpen(false);
        onInquiry();
    };

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <Brand href={homePath ? `${homePath}#top` : "#top"} />
                <nav aria-label="Main navigation" className="site-header__desktop-nav">
                    {links.map((link) => (
                        <a key={link.href} href={`${homePath}${link.href}`} className="site-header__link">
                            {link.label}
                        </a>
                    ))}
                </nav>
                <button onClick={openInquiry} className="button site-header__trade-button">
                    Trade Inquiry <Icon name="arrow" />
                </button>
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-nav"
                    className="site-header__menu-toggle"
                >
                    <Icon name={menuOpen ? "close" : "menu"} />
                </button>
            </div>
            {menuOpen && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile navigation"
                    className="container site-header__mobile-nav"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={`${homePath}${link.href}`}
                            onClick={() => setMenuOpen(false)}
                            className="site-header__mobile-link"
                        >
                            {link.label}
                        </a>
                    ))}
                    <button
                        onClick={openInquiry}
                        className="button site-header__mobile-trade-button"
                    >
                        Trade Inquiry <Icon name="arrow" />
                    </button>
                </nav>
            )}
        </header>
    );
}
