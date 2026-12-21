import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, motionValue, useReducedMotion, useTransform } from "motion/react";

import "./JellyRadio.css";

const SIZES = { sm: [28, 12, 12], md: [36, 13, 15], lg: [44, 14, 20] };
const spring = (k, m, bounce) => ({
    type: "spring",
    stiffness: k,
    damping: 2 * Math.sqrt(k * m) * (1 - bounce),
    mass: m,
});

const Chip = forwardRef(function Chip({ mv, children, ...rest }, ref) {
    const transform = useTransform(() => `translateX(${mv.x.get()}px) scale(${mv.sx.get()}, ${mv.sy.get()})`);
    return <motion.button ref={ref} style={{ transform }} {...rest} />;
});

export default function JellyRadio({
    items = ["Off", "Low", "Medium", "High", "Max"],
    value,
    defaultValue,
    onChange,
    chipColor = "#1c1c1e",
    activeColor = "#f5f5f5",
    textColor = "#f5f5f5",
    activeTextColor = "#18181b",
    size = "md",
    gap = 8,
    radius = 18,
    swell = 0.2,
    barge = 6,
    shrink = 0.05,
    jelly = 1,
    bounce = 0.25,
    stagger = 22,
    stiffness = 580,
    disabled = false,
    ariaLabel = "Options",
    className = "",
}) {
    const list = items.map((item) => (typeof item === "string" ? { value: item, label: item } : item));
    const [inner, setInner] = useState(() => defaultValue ?? list[0]?.value);
    const current = value ?? inner;
    const at = Math.max(0, list.findIndex((item) => item.value === current));
    const enabledIndex = list.findIndex((item) => !item.disabled);
    const tabStop = list[at]?.disabled ? enabledIndex : at;
    const reduce = useReducedMotion();
    const groupRef = useRef(null);
    const chipRefs = useRef([]);
    const widths = useRef([]);
    const mvs = useRef([]);
    const applied = useRef(at);
    const cfg = useRef({});
    cfg.current = { swell, barge, shrink, jelly, bounce, stagger, stiffness, reduce, count: list.length };
    const [h, font, px] = SIZES[size] ?? SIZES.md;
    const itemsKey = list.map((item) => item.value).join("|");

    const mvFor = (index) => {
        let mv = mvs.current[index];
        if (!mv) {
            mv = { x: motionValue(0), sx: motionValue(1), sy: motionValue(1) };
            mvs.current[index] = mv;
        }
        return mv;
    };

    const apply = (selected, instant) => {
        const config = cfg.current;
        const group = groupRef.current;
        const rtl = group ? getComputedStyle(group).direction === "rtl" : false;
        const push = ((widths.current[selected] ?? 0) * config.swell) / 2 + config.barge;
        for (let index = 0; index < config.count; index++) {
            const mv = mvFor(index);
            const active = index === selected;
            const distance = Math.abs(index - selected);
            const direction = Math.sign(index - selected) * (rtl ? -1 : 1);
            const x = direction * push * (distance < 2 ? 1 : 0.72);
            const scale = active ? 1 + config.swell : 1 - config.shrink / distance;
            if (instant || config.reduce) {
                mv.x.jump(x);
                mv.sx.jump(scale);
                mv.sy.jump(scale);
                continue;
            }
            const k = config.stiffness * (1 - 0.12 * Math.min(distance, 3));
            const inFlight = mv.x.isAnimating() || mv.sx.isAnimating() || mv.sy.isAnimating();
            const delay = inFlight ? 0 : (distance * config.stagger) / 1000;
            animate(mv.x, x, { ...spring(k, 0.9, config.bounce), delay });
            animate(mv.sx, scale, {
                ...spring(k * (1 + 0.24 * config.jelly), 0.9 - 0.1 * config.jelly, Math.min(0.85, config.bounce + 0.3 * config.jelly)),
                delay,
            });
            animate(mv.sy, scale, {
                ...spring(k * (1 - 0.14 * config.jelly), 0.9 + 0.05 * config.jelly, config.bounce),
                delay: delay + 0.032 * config.jelly,
            });
        }
    };

    const measure = () => {
        const group = groupRef.current;
        if (!group) return;
        widths.current = chipRefs.current.map((element) => element?.offsetWidth ?? 0);
        const chipHeight = chipRefs.current[0]?.offsetHeight ?? 0;
        const maxWidth = Math.max(0, ...widths.current);
        group.style.setProperty("--jr-pad-x", `${Math.ceil((maxWidth * swell * 1.3) / 2 + barge) + 2}px`);
        group.style.setProperty("--jr-pad-y", `${Math.ceil((chipHeight * swell) / 2) + 2}px`);
    };

    useLayoutEffect(() => {
        const settle = () => {
            measure();
            apply(applied.current, true);
        };
        settle();
        const observer = new ResizeObserver(settle);
        if (groupRef.current) observer.observe(groupRef.current);
        document.fonts?.ready.then(settle);
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [itemsKey, size, gap, swell, barge, shrink]);

    useEffect(() => {
        if (applied.current === at) return;
        applied.current = at;
        apply(at, true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [at]);
    useEffect(
        () => () => mvs.current.forEach((mv) => {
            mv.x.destroy();
            mv.sx.destroy();
            mv.sy.destroy();
        }),
        [],
    );

    const commit = (index, instant) => {
        if (disabled || index === at || !list[index] || list[index].disabled) return;
        applied.current = index;
        apply(index, instant);
        if (value === undefined) setInner(list[index].value);
        onChange?.(list[index].value, index);
    };
    const stepFrom = (index, direction) => {
        let next = index;
        for (let tries = 0; tries < list.length; tries++) {
            next = (next + direction + list.length) % list.length;
            if (!list[next].disabled) return next;
        }
        return index;
    };
    const onKeyDown = (event, index) => {
        let next = null;
        const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = stepFrom(index, rtl && event.key === "ArrowRight" ? -1 : 1);
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = stepFrom(index, rtl && event.key === "ArrowLeft" ? 1 : -1);
        else if (event.key === "Home") next = stepFrom(-1, 1);
        else if (event.key === "End") next = stepFrom(list.length, -1);
        else if (event.key === " " || event.key === "Enter") next = index;
        if (next === null) return;
        event.preventDefault();
        commit(next, false);
        chipRefs.current[next]?.focus();
    };

    return (
        <div
            ref={groupRef}
            role="radiogroup"
            aria-label={ariaLabel}
            data-disabled={disabled ? "" : undefined}
            className={`jelly-radio${className ? ` ${className}` : ""}`}
            style={{
                "--jr-chip": chipColor,
                "--jr-active": activeColor,
                "--jr-text": textColor,
                "--jr-active-text": activeTextColor,
                "--jr-gap": `${gap}px`,
                "--jr-radius": `${radius}px`,
                "--jr-h": `${h}px`,
                "--jr-font": `${font}px`,
                "--jr-px": `${px}px`,
            }}
        >
            {list.map((item, index) => (
                <Chip
                    key={item.value}
                    mv={mvFor(index)}
                    ref={(element) => { chipRefs.current[index] = element; }}
                    type="button"
                    role="radio"
                    aria-checked={index === at}
                    tabIndex={index === tabStop ? 0 : -1}
                    disabled={disabled || !!item.disabled}
                    className="jelly-radio__chip"
                    data-on={index === at ? "true" : "false"}
                    onClick={(event) => commit(index, event.detail === 0)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                >
                    <span className="jelly-radio__skin">
                        {item.icon ? <span className="jelly-radio__icon">{item.icon}</span> : null}
                        <span className="jelly-radio__label">{item.label}</span>
                    </span>
                </Chip>
            ))}
        </div>
    );
}
