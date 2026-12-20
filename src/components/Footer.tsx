import { brand } from "../constants";
import { Brand } from "./Brand";

export function Footer() {
    return (
        <footer className="container site-footer">
            <Brand />
            <p className="site-footer__copyright">
                © {new Date().getFullYear()} {brand}
            </p>
        </footer>
    );
}
