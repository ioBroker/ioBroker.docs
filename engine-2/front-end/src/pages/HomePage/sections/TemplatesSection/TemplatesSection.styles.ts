import { makeStyles } from '../../../../theme';

export const useStyles = makeStyles()(theme => {
    const { contentMaxWidth, gutter } = theme.custom.layout;

    return {
        templatesSection: {
            position: 'relative',
            backgroundColor: theme.custom.surfaces.canvas,
            borderTop: `1px solid ${theme.custom.hairline}`,
            // the tilted neighbours stand out over the edges of the page, the section cuts them off
            overflow: 'hidden',
            paddingTop: theme.custom.layout.section.lg,
            paddingBottom: theme.custom.layout.section.lg,
            /*
             * The size of the middle card, the step to a neighbour and its tilt. A neighbour stands
             * 86 percent of a card width beside the middle, at four fifths of the size - on a wide
             * screen that leaves a fifth of the page width of it in view at either edge.
             */
            // and never taller than the window leaves room for, with the controls below it in view
            '--card': 'min(1000px, 64vw, calc((100svh - 220px) * 1.5))',
            '--step': 'calc(var(--card) * 0.86)',
            '--tilt': '6deg',
            [theme.breakpoints.down('md')]: {
                paddingTop: theme.custom.layout.section.md,
                paddingBottom: theme.custom.layout.section.md,
                '--card': 'min(76vw, calc((100svh - 220px) * 1.5))',
                '--step': 'calc(var(--card) * 0.92)',
                '--tilt': '4deg',
            },
            [theme.breakpoints.down('sm')]: {
                paddingTop: theme.custom.layout.section.sm,
                paddingBottom: theme.custom.layout.section.sm,
                // on the phone the middle takes almost everything, the neighbours only show a sliver
                '--card': '86vw',
                '--step': 'calc(var(--card) * 0.98)',
                '--tilt': '3deg',
            },
        },
        container: {
            maxWidth: contentMaxWidth + 2 * gutter.lg,
            margin: '0 auto',
            padding: `0 ${gutter.lg}px`,
            textAlign: 'left',
            [theme.breakpoints.down('sm')]: {
                padding: `0 ${gutter.sm}px`,
            },
        },
        /** as in "Was ist ioBroker?" above */
        label: {
            ...theme.custom.reading.caption,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: theme.palette.primary.main,
            marginBottom: '20px',
            [theme.breakpoints.down('sm')]: {
                fontSize: '10px',
                letterSpacing: '0.06em',
            },
        },
        labelSlashes: {
            color: theme.palette.primary.main,
            marginRight: '8px',
        },
        copy: {
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxWidth: '660px',
        },
        title: {
            fontFamily: theme.typography.h1.fontFamily,
            fontSize: '44px',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            '&&': {
                lineHeight: 1.12,
            },
            color: theme.custom.textHeading,
            margin: 0,
            [theme.breakpoints.down('md')]: {
                fontSize: '34px',
            },
            [theme.breakpoints.down('sm')]: {
                fontSize: '26px',
            },
        },
        titleAccent: {
            color: theme.palette.primary.main,
        },
        lead: {
            ...theme.custom.reading.body,
            color: theme.custom.textMuted,
        },
        /** the ring of cards; it gets its height from the sizer, the cards lie on top of it */
        stage: {
            position: 'relative',
            marginTop: '48px',
            // air for the corners of the tilted neighbours
            paddingBlock: '24px',
            touchAction: 'pan-y',
            userSelect: 'none',
            [theme.breakpoints.down('sm')]: {
                marginTop: '32px',
                paddingBlock: '12px',
            },
        },
        sizer: {
            width: 'var(--card)',
            aspectRatio: '3 / 2',
            margin: '0 auto',
            visibility: 'hidden',
        },
        /*
         * Every card is placed by its offset from the middle (`--offset`, -2 to 2) and the side it
         * is on (`--side`, -1, 0 or 1); their product is the distance. The middle one stands upright
         * at full size, the neighbours move out, shrink and tilt away from it.
         */
        slide: {
            position: 'absolute',
            top: '24px',
            left: '50%',
            width: 'var(--card)',
            aspectRatio: '3 / 2',
            display: 'block',
            borderRadius: theme.custom.radius.card,
            overflow: 'hidden',
            backgroundColor: theme.custom.surfaces.raised,
            border: `1px solid ${theme.custom.hairlineStrong}`,
            boxShadow: theme.custom.elevation.raised,
            cursor: 'pointer',
            transform: `translateX(calc(-50% + var(--offset) * var(--step)))
                rotate(calc(var(--side) * var(--tilt)))
                scale(calc(1 - 0.2 * var(--offset) * var(--side)))`,
            transition: 'transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.4s ease',
            '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
            },
            [theme.breakpoints.down('sm')]: {
                top: '12px',
                borderRadius: theme.custom.radius.group,
            },
        },
        /** the middle card carries the brand colour on its edge and opens the visualisation */
        slideActive: {
            borderColor: theme.palette.primary.main,
            boxShadow: `${theme.custom.elevation.overlay}, 0 0 48px -8px ${theme.palette.primary.main}`,
            '&:focus-visible': {
                outline: 'none',
                boxShadow: `${theme.custom.focusRing}, ${theme.custom.elevation.overlay}`,
            },
        },
        image: {
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
        },
        /** arrows on the outside, the groups as one pill between them */
        controls: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '32px',
        },
        groups: {
            display: 'flex',
            gap: '4px',
            padding: '4px',
            borderRadius: theme.custom.radius.pill,
            backgroundColor: theme.custom.surfaces.surface,
            border: `1px solid ${theme.custom.hairline}`,
            overflowX: 'auto',
            scrollbarWidth: 'none',
            maxWidth: '100%',
            '&::-webkit-scrollbar': {
                display: 'none',
            },
        },
        group: {
            ...theme.custom.reading.small,
            fontFamily: 'inherit',
            whiteSpace: 'nowrap',
            padding: '8px 18px',
            border: 'none',
            borderRadius: theme.custom.radius.pill,
            background: 'transparent',
            color: theme.custom.textMuted,
            cursor: 'pointer',
            transition: 'background-color 0.2s ease, color 0.2s ease',
            '&:hover': {
                color: theme.custom.textHeading,
            },
            '&:focus-visible': {
                outline: 'none',
                boxShadow: theme.custom.focusRing,
            },
            [theme.breakpoints.down('sm')]: {
                padding: '6px 12px',
                fontSize: '13px',
            },
        },
        groupActive: {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            '&:hover': {
                color: theme.palette.primary.contrastText,
            },
        },
        round: {
            flexShrink: 0,
            width: theme.custom.control.height,
            height: theme.custom.control.height,
            borderRadius: theme.custom.radius.pill,
            border: `1px solid ${theme.custom.hairlineStrong}`,
            color: theme.custom.textHeading,
            '&:hover': {
                backgroundColor: theme.custom.surfaces.raised,
                borderColor: theme.palette.primary.main,
            },
            '&:focus-visible': {
                boxShadow: theme.custom.focusRing,
            },
        },
        glyph: {
            display: 'inline-flex',
        },
        caption: {
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '20px',
            textAlign: 'center',
        },
        captionTitle: {
            fontFamily: theme.typography.h1.fontFamily,
            fontSize: '20px',
            fontWeight: 400,
            '&&': {
                lineHeight: 1.3,
            },
            color: theme.custom.textHeading,
            margin: 0,
        },
        captionCount: {
            ...theme.custom.reading.caption,
            color: theme.custom.textSubtle,
            fontVariantNumeric: 'tabular-nums',
        },
        actions: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '24px',
        },
        pauseGlyph: {
            width: 16,
            height: 16,
        },
    };
});
