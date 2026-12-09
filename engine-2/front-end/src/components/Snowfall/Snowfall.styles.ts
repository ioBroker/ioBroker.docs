import { keyframes } from 'tss-react';
import { darkTheme, makeStyles } from '../../theme';

/*
 * The flake falls through the whole layer: `cqh` is a hundredth of the layer's height (the layer is
 * a size container), so the same animation fits the banner on a desktop and on a phone. A transform
 * and not `top`, so the browser moves the flakes without laying the page out again.
 */
const fall = keyframes({
    from: { transform: 'translate3d(0, -24px, 0)' },
    to: { transform: 'translate3d(0, calc(100cqh + 24px), 0)' },
});

/** side to side while falling - how far is each flake's own `--sway` */
const sway = keyframes({
    from: { transform: 'translateX(calc(var(--sway) * -1))' },
    to: { transform: 'translateX(var(--sway))' },
});

const spin = keyframes({
    from: { transform: 'rotate(0deg)' },
    to: { transform: 'rotate(360deg)' },
});

/**
 * The snow lies over the background picture and under the content: it is drawn before the content
 * in the same stacking level, so text and buttons always stand in front of it. It only ever falls on
 * the banner, which is dark in both themes - hence `darkTheme` for its colours.
 */
export const useStyles = makeStyles()(theme => ({
    snow: {
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
        containerType: 'size',
        // whoever asked the system for less motion gets none here - snow that stands still is no snow
        '@media (prefers-reduced-motion: reduce)': {
            display: 'none',
        },
    },
    fall: {
        position: 'absolute',
        top: 0,
        animationName: fall,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        willChange: 'transform',
        // half the flakes on a phone: the banner is a third as wide, the same number reads as a storm
        [theme.breakpoints.down('sm')]: {
            '&:nth-of-type(2n)': {
                display: 'none',
            },
        },
    },
    sway: {
        display: 'block',
        animationName: sway,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
        animationDirection: 'alternate',
    },
    dot: {
        display: 'block',
        borderRadius: '50%',
        backgroundColor: darkTheme.palette.text.primary,
        boxShadow: `0 0 6px ${darkTheme.custom.textMuted}`,
    },
    crystal: {
        display: 'block',
        color: darkTheme.palette.primary.light,
        animationName: spin,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
    },
}));
