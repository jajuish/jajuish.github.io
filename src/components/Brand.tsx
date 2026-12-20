import { brand } from "../constants";

export function Brand() {
    return (
        <a href="#top" className="brand" aria-label={`${brand} home`}>
            <span className="brand__copy">
                <span className="brand__name">O'Pure</span>
                <span className="brand__tagline">ORIGINS</span>
            </span>
        </a>
    );
}
