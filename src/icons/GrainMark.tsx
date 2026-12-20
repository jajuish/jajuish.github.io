type GrainMarkProps = {
    className?: string;
};

export function GrainMark({ className = "size-10" }: GrainMarkProps) {
    return (
        <svg
            viewBox="0 0 44 48"
            className={className}
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 45V12m0 30C12 37 6 30 4 20c8 2 15 8 18 18m0 4c10-5 16-12 18-22-8 2-15 8-18 18" />
            <path d="M22 15c-4-4-4-8 0-13 4 5 4 9 0 13Zm0 9c-7-1-10-5-10-11 6 2 10 5 10 11Zm0 0c7-1 10-5 10-11-6 2-10 5-10 11ZM22 32c-6-1-11-6-11-11m11 11c6-1 11-6 11-11" />
        </svg>
    );
}
