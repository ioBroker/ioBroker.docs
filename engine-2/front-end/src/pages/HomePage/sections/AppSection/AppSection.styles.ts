import { makeStyles } from '../../../../theme';

export const useStyles = makeStyles()(theme => ({
    appSection: {
        position: 'relative',
        backgroundColor: theme.palette.background.default,
        overflow: 'hidden',
        paddingTop: theme.custom.layout.section.lg,
        paddingBottom: theme.custom.layout.section.lg,
        /*
         * The light sits behind the phones, not behind the text: it lifts the dark devices off the
         * dark page. The light theme does not have it, there it would be a stain instead of light.
         */
        '&::before': {
            content: '""',
            position: 'absolute',
            top: '32%',
            right: '6%',
            transform: 'translateY(-50%)',
            width: 'min(900px, 60%)',
            height: '56%',
            background: theme.custom.glow.soft,
            filter: 'blur(80px)',
            display: theme.palette.mode === 'light' ? 'none' : 'block',
            pointerEvents: 'none',
            zIndex: 0,
        },
        [theme.breakpoints.down('md')]: {
            paddingTop: theme.custom.layout.section.md,
            paddingBottom: theme.custom.layout.section.md,
        },
        [theme.breakpoints.down('sm')]: {
            paddingTop: theme.custom.layout.section.sm,
            paddingBottom: theme.custom.layout.section.sm,
        },
    },
    container: {
        maxWidth: theme.custom.layout.contentMaxWidth + 2 * theme.custom.layout.gutter.lg,
        margin: '0 auto',
        padding: `0 ${theme.custom.layout.gutter.lg}px`,
        position: 'relative',
        zIndex: 1,
        textAlign: 'left',
        [theme.breakpoints.down('sm')]: {
            padding: `0 ${theme.custom.layout.gutter.sm}px`,
        },
    },
    /** the same label as in every section of the home page */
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
    /** text on the left, phones on the right; stacked below 900 pixels, the phones under the text */
    intro: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 6fr)',
        alignItems: 'center',
        gap: '48px',
        [theme.breakpoints.down('md')]: {
            gridTemplateColumns: 'minmax(0, 1fr)',
            gap: '32px',
        },
    },
    copy: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '24px',
        maxWidth: '560px',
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
        ...theme.custom.reading.lead,
        color: theme.custom.textMuted,
        [theme.breakpoints.down('sm')]: {
            ...theme.custom.reading.body,
        },
    },
    stores: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginTop: '8px',
    },
    storeButton: {
        gap: '10px',
        [theme.breakpoints.down('sm')]: {
            flex: '1 1 100%',
        },
    },
    storeIcon: {
        fontSize: '22px',
    },
    /** price, platforms and languages in one quiet line under the buttons */
    facts: {
        ...theme.custom.reading.caption,
        color: theme.custom.textSubtle,
    },
    visual: {
        display: 'flex',
        justifyContent: 'center',
    },
    phones: {
        display: 'block',
        width: '100%',
        maxWidth: '680px',
        height: 'auto',
        // the dark bezels would vanish into the dark page without a soft shadow under them
        filter: theme.palette.mode === 'light' ? 'none' : 'drop-shadow(0 24px 48px rgba(0, 0, 0, 0.55))',
    },
    /** six tiles: three in a row on the desktop, two on the tablet, one on the phone */
    features: {
        listStyle: 'none',
        margin: '64px 0 0',
        padding: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: '16px',
        [theme.breakpoints.down('md')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            marginTop: '48px',
        },
        [theme.breakpoints.down('sm')]: {
            gridTemplateColumns: 'minmax(0, 1fr)',
            marginTop: '40px',
        },
    },
    feature: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '24px',
        borderRadius: theme.custom.radius.card,
        backgroundColor: theme.custom.surfaces.surface,
        boxShadow: theme.custom.elevation.card,
        [theme.breakpoints.down('sm')]: {
            padding: '20px',
        },
    },
    featureIcon: {
        fontSize: '28px',
        color: theme.custom.textAccent,
        marginBottom: '4px',
    },
    featureTitle: {
        fontFamily: theme.typography.h1.fontFamily,
        fontSize: '18px',
        fontWeight: 400,
        '&&': {
            lineHeight: 1.3,
        },
        color: theme.custom.textHeading,
        margin: 0,
    },
    featureText: {
        ...theme.custom.reading.small,
        color: theme.custom.textMuted,
    },
    /** the Android extras on the left, the way to the full documentation on the right */
    footer: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px 32px',
        marginTop: '32px',
    },
    android: {
        ...theme.custom.reading.small,
        color: theme.custom.textMuted,
        maxWidth: '760px',
    },
    more: {
        ...theme.custom.reading.body,
        color: theme.custom.textAccent,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        '&:hover': {
            textDecoration: 'underline',
        },
        '&:focus-visible': {
            outline: 'none',
            boxShadow: theme.custom.focusRing,
            borderRadius: theme.custom.radius.chip,
        },
    },
}));
