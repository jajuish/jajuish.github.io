import type { ReactNode } from "react";

export const iconPaths = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    sprout: (
        <path d="M12 21v-9m0 4c-6 0-9-3-9-8 5 0 9 3 9 8Zm0-3c0-6 3-9 9-10 0 6-3 10-9 10ZM7 21h10" />
    ),
    box: <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10M7.5 5 17 9" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    factory: <path d="M3 21V10l6 4V9l6 4V4h4l2 17H3Zm4-3h2m3 0h2m3 0h1" />,
    truck: (
        <>
            <path d="M2 5h13v12H2V5Zm13 4h4l3 4v4h-7" />
            <circle cx="6" cy="18" r="2" fill="currentColor" />
            <circle cx="18" cy="18" r="2" fill="currentColor" />
        </>
    ),
    play: <path d="m8 5 12 7-12 7V5Z" />,
    pause: <path d="M9 5v14m6-14v14" />,
    pointer: (
        <path d="M8 12V5a2 2 0 0 1 4 0v5-1a2 2 0 0 1 4 0v1-1a2 2 0 0 1 4 0v2-1a2 2 0 0 1 4 0v5a6 6 0 0 1-6 6h-2a6 6 0 0 1-4.8-2.4L6.2 15a2 2 0 0 1 3-2.6L11 14" />
    ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof iconPaths;
