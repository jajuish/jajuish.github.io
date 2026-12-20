import { iconPaths, type IconName } from "./iconPaths";

type IconProps = {
    name: IconName;
    className?: string;
};

export function Icon({ name, className = "size-5" }: IconProps) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {iconPaths[name]}
        </svg>
    );
}
