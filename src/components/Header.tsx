import { useState } from "react";
import { links } from "../constants";
import { Icon } from "../icons";
import { Brand } from "./Brand";

type HeaderProps = {
    onInquiry: () => void;
};

export function Header({ onInquiry }: HeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const openInquiry = () => {
        setMenuOpen(false);
        onInquiry();
    };

    return (
        <header className="relative z-10 border-b border-[#e8e1d3] bg-paper">
            <div className="wrap flex min-h-[78px] items-center justify-between gap-4">
                <Brand />
                <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline hover:underline-offset-4"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <button
                    onClick={openInquiry}
                    className="button hidden bg-forest text-white hover:bg-[#364b33] md:inline-flex"
                >
                    Trade Inquiry <Icon name="arrow" />
                </button>
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-nav"
                    className="grid size-11 place-items-center md:hidden"
                >
                    <Icon name={menuOpen ? "close" : "menu"} />
                </button>
            </div>
            {menuOpen && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile navigation"
                    className="wrap grid gap-1 border-t border-[#e8e1d3] pb-5 md:hidden"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex min-h-11 items-center font-semibold"
                        >
                            {link.label}
                        </a>
                    ))}
                    <button
                        onClick={openInquiry}
                        className="button justify-self-start bg-forest text-white"
                    >
                        Trade Inquiry <Icon name="arrow" />
                    </button>
                </nav>
            )}
        </header>
    );
}
