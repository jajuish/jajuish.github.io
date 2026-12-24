import type { CSSProperties, ReactNode } from "react";

export type FlipCardProps = {
    front?: ReactNode;
    back?: ReactNode;
    flipped?: boolean;
    defaultFlipped?: boolean;
    onFlipChange?: (flipped: boolean) => void;
    axis?: "x" | "y";
    flipOnClick?: boolean;
    flipOnHover?: boolean;
    draggable?: boolean;
    dragDistance?: number;
    tilt?: boolean;
    tiltMax?: number;
    glare?: boolean;
    glareOpacity?: number;
    hoverScale?: number;
    perspective?: number;
    stiffness?: number;
    damping?: number;
    width?: number;
    height?: number;
    radius?: number;
    background?: string;
    color?: string;
    shadow?: boolean;
    shadowColor?: string;
    shadowOpacity?: number;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
};

export default function FlipCard(props: FlipCardProps): ReactNode;
