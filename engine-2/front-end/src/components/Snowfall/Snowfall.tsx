import React from 'react';
import SnowflakeIcon from '../icons/SnowflakeIcon';
import { useStyles } from './Snowfall.styles';

interface Flake {
    /** where it falls, in percent of the width */
    left: number;
    /** a soft dot of this many pixels, or a crystal of this many */
    size: number;
    crystal: boolean;
    opacity: number;
    /** seconds for the whole way down */
    duration: number;
    /** negative: the flake starts somewhere on its way, so the banner is snowy from the first frame */
    delay: number;
    /** pixels to either side, and the seconds for one swing */
    sway: number;
    swayDuration: number;
}

const FLAKE_COUNT = 44;

/**
 * The same snow on every visit: a small seeded generator instead of `Math.random`, so the flakes do
 * not jump when the component draws again, and a snapshot for a crawler shows what a reader sees.
 */
function makeFlakes(count: number): Flake[] {
    let seed = 20261224;
    const random = (): number => {
        // mulberry32
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    return Array.from({ length: count }, (_, i) => {
        // every seventh flake is a crystal, the rest are dots
        const crystal = i % 7 === 3;
        // near and far: a near flake is bigger, brighter and falls faster
        const depth = random();
        const duration = 22 - depth * 11;
        return {
            left: random() * 100,
            size: crystal ? 9 + depth * 7 : 2 + depth * 3.5,
            crystal,
            opacity: crystal ? 0.45 + depth * 0.35 : 0.35 + depth * 0.55,
            duration,
            delay: -random() * duration,
            sway: 8 + random() * 22,
            swayDuration: 3 + random() * 3,
        };
    });
}

const FLAKES = makeFlakes(FLAKE_COUNT);

/**
 * Snow falling over the home page banner at Christmas (see `utils/season.ts`). Pure decoration: it
 * takes no clicks, a screen reader does not see it, and with reduced motion it is not there.
 */
export const Snowfall: React.FC = () => {
    const { classes } = useStyles();

    return (
        <div
            className={classes.snow}
            aria-hidden="true"
        >
            {FLAKES.map((flake, i) => (
                <span
                    key={i}
                    className={classes.fall}
                    style={{
                        left: `${flake.left}%`,
                        animationDuration: `${flake.duration}s`,
                        animationDelay: `${flake.delay}s`,
                    }}
                >
                    <span
                        className={classes.sway}
                        style={
                            {
                                '--sway': `${flake.sway}px`,
                                animationDuration: `${flake.swayDuration}s`,
                                animationDelay: `${flake.delay}s`,
                            } as React.CSSProperties
                        }
                    >
                        {flake.crystal ? (
                            <SnowflakeIcon
                                className={classes.crystal}
                                style={{
                                    width: flake.size,
                                    height: flake.size,
                                    opacity: flake.opacity,
                                    animationDuration: `${flake.duration * 0.8}s`,
                                }}
                            />
                        ) : (
                            <span
                                className={classes.dot}
                                style={{ width: flake.size, height: flake.size, opacity: flake.opacity }}
                            />
                        )}
                    </span>
                </span>
            ))}
        </div>
    );
};

export default Snowfall;
