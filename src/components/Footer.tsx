import { brand } from "../constants";
import { Brand } from "./Brand";

export function Footer() {
    return (
        <footer className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
            <Brand />
            <p className="text-sm text-moss">
                © {new Date().getFullYear()} {brand}
            </p>
        </footer>
    );
}
