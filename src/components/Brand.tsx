import { brand } from "../constants";

export function Brand() {
    return (
        <a
            href="#top"
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5"
            aria-label={`${brand} home`}
        >
            <span className="grid">
                <span className="font-display text-[27px] leading-none font-bold tracking-tight">
                    O'Pure
                </span>
                <span className="mt-1.5 text-xs leading-none font-bold tracking-[.34em] text-moss">
                    ORIGINS
                </span>
            </span>
        </a>
    );
}
