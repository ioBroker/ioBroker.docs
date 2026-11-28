import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { useStyles } from './TemplatesSection.styles';
import { I18n } from '../../../../utils/i18n';
import { CustomButton } from '../../../../components/Button/Button';
import ArrowIcon from '../../../../components/icons/ArrowIcon';
import { useClickTemplates } from '../../../../api/hooks/useClickTemplates';
import { CLICK_TEMPLATES_LINK } from '../../../../config/api';

/** how long a visualisation stands in the middle before the next one comes */
const AUTOPLAY_MS = 5000;
/** a drag shorter than this is a click, not a swipe */
const SWIPE_PX = 50;

const reducedMotion = (): boolean => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * The visualisations of iobroker.click, right after "What is ioBroker?": the section above says
 * that ioBroker builds dashboards, this one shows what they look like.
 *
 * One visualisation stands large in the middle, so that it can actually be read; its two
 * neighbours lean in from the edges, tilted and smaller, and say that there is more. The stage
 * turns on by itself, stops while the pointer or the focus is on it, and has a pause button. Below
 * it the groups of the demo page (vis-2, Aura, ...) stand as a segmented control: it shows where
 * the stage is and jumps to the first visualisation of a group (after the rotating showcase on
 * GoDaddy's website builder page).
 *
 * The middle card opens its visualisation live on iobroker.click; a click on a neighbour brings it
 * to the middle.
 */
export const TemplatesSection: React.FC = () => {
    const { classes, cx } = useStyles();
    const { data: templates } = useClickTemplates();
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(reducedMotion);
    const [holding, setHolding] = useState(false);
    const [visible, setVisible] = useState(false);
    const stageRef = useRef<HTMLDivElement>(null);
    const dragStart = useRef<number | null>(null);

    const count = templates?.length || 0;

    // it only turns while somebody can see it
    useEffect(() => {
        const stage = stageRef.current;
        if (!stage || typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
            threshold: 0.3,
        });
        observer.observe(stage);
        return () => observer.disconnect();
    }, [count]);

    useEffect(() => {
        if (paused || holding || !visible || count < 2) {
            return;
        }
        const timer = window.setTimeout(() => setActive(index => (index + 1) % count), AUTOPLAY_MS);
        return () => window.clearTimeout(timer);
    }, [active, paused, holding, visible, count]);

    // without the list there is nothing to show, and an empty frame would only look broken
    if (!templates?.length) {
        return null;
    }

    const language = I18n.getLanguage();
    const tr = (text: Record<string, string | undefined>): string => text[language] || text.en || text.de || '';

    const go = (index: number): void => setActive(((index % count) + count) % count);

    /** the place of a card relative to the middle, the shortest way round the ring */
    const offsetOf = (index: number): number => {
        let offset = index - active;
        if (offset > count / 2) {
            offset -= count;
        } else if (offset < -count / 2) {
            offset += count;
        }
        return offset;
    };

    // the groups in the order the demo page has them, each with its first visualisation
    const groups: { name: string; first: number }[] = [];
    templates.forEach((template, index) => {
        const name = tr(template.group);
        if (name && !groups.some(group => group.name === name)) {
            groups.push({ name, first: index });
        }
    });
    const current = templates[active];
    const currentGroup = tr(current.group);

    return (
        <Box
            component="section"
            className={classes.templatesSection}
        >
            <Box className={classes.container}>
                <Typography
                    component="p"
                    className={classes.label}
                >
                    <span className={classes.labelSlashes}>{'//'}</span>
                    {I18n.t('home.templates.label')}
                </Typography>
                <Box className={classes.copy}>
                    <Typography
                        component="h2"
                        className={classes.title}
                    >
                        {I18n.t('home.templates.title1')}
                        <br />
                        <span className={classes.titleAccent}>{I18n.t('home.templates.title2')}</span>
                    </Typography>
                    <Typography className={classes.lead}>{I18n.t('home.templates.lead')}</Typography>
                </Box>
            </Box>

            <Box
                ref={stageRef}
                className={classes.stage}
                role="region"
                aria-roledescription="carousel"
                aria-label={I18n.t('home.templates.label')}
                onMouseEnter={() => setHolding(true)}
                onMouseLeave={() => setHolding(false)}
                onFocus={() => setHolding(true)}
                onBlur={() => setHolding(false)}
                onPointerDown={e => {
                    dragStart.current = e.clientX;
                }}
                onPointerUp={e => {
                    if (dragStart.current === null) {
                        return;
                    }
                    const distance = e.clientX - dragStart.current;
                    dragStart.current = null;
                    if (Math.abs(distance) > SWIPE_PX) {
                        go(active + (distance < 0 ? 1 : -1));
                    }
                }}
            >
                {/* takes the size of the middle card, so the stage has a height of its own */}
                <Box
                    className={classes.sizer}
                    aria-hidden="true"
                />
                {templates.map((template, index) => {
                    const offset = offsetOf(index);
                    const distance = Math.abs(offset);
                    const isActive = offset === 0;
                    return (
                        <Box
                            key={template.id}
                            component="a"
                            href={template.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            draggable={false}
                            tabIndex={isActive ? 0 : -1}
                            aria-hidden={!isActive}
                            className={cx(classes.slide, isActive && classes.slideActive)}
                            style={
                                {
                                    '--offset': Math.max(-2, Math.min(2, offset)),
                                    '--side': Math.sign(offset),
                                    opacity: distance > 1 ? 0 : 1,
                                    zIndex: 10 - distance,
                                    pointerEvents: distance > 1 ? 'none' : undefined,
                                } as React.CSSProperties
                            }
                            onClick={e => {
                                // a neighbour comes to the middle instead of opening
                                if (!isActive) {
                                    e.preventDefault();
                                    go(index);
                                }
                            }}
                        >
                            {/* the images are large: only the middle and the next two are fetched */}
                            {distance <= 2 && (
                                <img
                                    src={template.image}
                                    alt={tr(template.title)}
                                    decoding="async"
                                    draggable={false}
                                    className={classes.image}
                                />
                            )}
                        </Box>
                    );
                })}
            </Box>

            <Box className={classes.container}>
                <Box className={classes.controls}>
                    <IconButton
                        className={classes.round}
                        aria-label={I18n.t('home.templates.back')}
                        onClick={() => go(active - 1)}
                    >
                        <Box
                            component="span"
                            className={classes.glyph}
                            sx={{ transform: 'rotate(-90deg)' }}
                        >
                            <ArrowIcon />
                        </Box>
                    </IconButton>

                    <Box
                        className={classes.groups}
                        role="tablist"
                    >
                        {groups.map(group => (
                            <Box
                                key={group.name}
                                component="button"
                                type="button"
                                role="tab"
                                aria-selected={group.name === currentGroup}
                                className={cx(classes.group, group.name === currentGroup && classes.groupActive)}
                                onClick={() => go(group.first)}
                            >
                                {group.name}
                            </Box>
                        ))}
                    </Box>

                    <IconButton
                        className={classes.round}
                        aria-label={I18n.t('home.templates.forward')}
                        onClick={() => go(active + 1)}
                    >
                        <Box
                            component="span"
                            className={classes.glyph}
                            sx={{ transform: 'rotate(90deg)' }}
                        >
                            <ArrowIcon />
                        </Box>
                    </IconButton>
                </Box>

                <Box
                    className={classes.caption}
                    aria-live="polite"
                >
                    <Typography
                        component="h3"
                        className={classes.captionTitle}
                    >
                        {tr(current.title)}
                    </Typography>
                    <Typography
                        component="span"
                        className={classes.captionCount}
                    >
                        {`${active + 1} / ${count}`}
                    </Typography>
                </Box>

                <Box className={classes.actions}>
                    <CustomButton
                        href={current.link}
                        target="_blank"
                    >
                        {I18n.t('home.templates.open')}
                    </CustomButton>
                    <CustomButton
                        variant="secondary"
                        href={CLICK_TEMPLATES_LINK}
                        target="_blank"
                    >
                        {I18n.t('home.templates.all')}
                    </CustomButton>
                    <IconButton
                        className={classes.round}
                        aria-label={I18n.t(paused ? 'home.templates.play' : 'home.templates.pause')}
                        aria-pressed={paused}
                        onClick={() => setPaused(!paused)}
                    >
                        {paused ? (
                            <svg
                                viewBox="0 0 16 16"
                                className={classes.pauseGlyph}
                            >
                                <path
                                    d="M5 3.5v9l7-4.5z"
                                    fill="currentColor"
                                />
                            </svg>
                        ) : (
                            <svg
                                viewBox="0 0 16 16"
                                className={classes.pauseGlyph}
                            >
                                <path
                                    d="M4.5 3.5h2.5v9H4.5zM9 3.5h2.5v9H9z"
                                    fill="currentColor"
                                />
                            </svg>
                        )}
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );
};
