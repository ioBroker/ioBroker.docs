import React from 'react';
import { Box, Button, Tab, Tabs, useTheme, type SxProps, type Theme } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ParkIcon from '@mui/icons-material/Park';
import { I18n } from '../../utils/i18n';
import { LICENSES_NET_MARKETPLACE_LINK, LICENSES_PRO_MARKETPLACE_LINK } from '../../config/api';
import { productIconFilter } from './products';
import { withConsent } from '../../utils/consent';
import { isChristmasTime } from '../../utils/season';

/**
 * The colour of a running campaign, the same in both themes: gold with the dark blue of the
 * surfaces as text (contrast about 9:1). Everything else on the page is blue, so the campaign is the
 * only warm colour - the same look as the marketplace cards of the profile app.
 */
const CAMPAIGN = {
    background: 'linear-gradient(135deg, #FFD54F 0%, #FFB300 100%)',
    text: '#031D38',
    glow: 'rgba(255, 193, 7, 0.45)',
    edge: 'rgba(255, 193, 7, 0.6)',
};

export interface CardOption {
    /** value of the segmented control */
    value: number;
    /** already translated label */
    label: string;
}

/**
 * A line in the checklist. A plain string is the usual case; the object form adds an "i" that
 * opens the long answer in the FAQ, for statements that need more than one line to explain.
 */
export type CardFeature = string | { text: string; onInfo: () => void; infoLabel: string };

export interface ProductCardProps {
    title: string;
    subtitle?: string;
    icon?: string;
    pro?: boolean;
    features: CardFeature[];
    /** the price the API reports for the current selection, or 0 for a free product */
    price: number;
    /** formatted price string, built by the page from the API value */
    priceLabel: string;
    /** the "only x per month" line, if the running time makes one meaningful */
    perMonth?: string;
    /**
     * A running campaign: until when the price holds, what the product costs again afterwards and
     * how much that saves (`-25 %`). The old price is struck through beside the current one, so the
     * offer is visible as an offer.
     */
    campaign?: { until: string; normalLabel?: string; discount?: string };
    /** first selector, e.g. the running time */
    duration?: { label: string; options: CardOption[]; value: number; onChange: (_value: number) => void };
    /** second selector, e.g. the KNX data points */
    datapoints?: { label: string; options: CardOption[]; value: number; onChange: (_value: number) => void };
}

/**
 * Same recipe as the marketplace cards in the profile app: one surface step,
 * hairline and shadow as the edge, Audiowide on title, price and button.
 */
const getStyles = (theme: Theme): Record<string, SxProps> => {
    const card = {
        width: '368px',
        maxWidth: '100%',
        minHeight: '440px',
        backgroundColor: theme.custom.surfaces.surface,
        borderRadius: `${theme.custom.radius.card}px`,
        // no shadow at rest - the surface alone carries the card; the shadow marks the one under
        // the pointer, like the rows and cards in the profile area
        boxShadow: 'none',
        padding: '32px',
        display: 'grid',
        gridTemplateRows: 'min-content auto min-content min-content',
        textAlign: 'left',
        boxSizing: 'border-box',
        transition: 'box-shadow 0.2s ease',
        '&:hover': {
            boxShadow: theme.custom.elevation.card,
        },
    } as const;

    return {
        card,
        /** the card of a running campaign stands out in the grid by its gold edge */
        campaignCard: {
            ...card,
            boxShadow: `inset 0 0 0 1px ${CAMPAIGN.edge}`,
            '&:hover': {
                boxShadow: `inset 0 0 0 1px ${CAMPAIGN.edge}, ${theme.custom.elevation.card}`,
            },
        },
        cardHeader: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
        },
        title: {
            fontFamily: theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: '20px',
            lineHeight: 1.3,
            letterSpacing: '0.01em',
            // the product name is set in capitals, like the headings of the kit
            textTransform: 'uppercase',
            color: theme.palette.text.primary,
        },
        type: {
            display: 'inline-flex',
            alignItems: 'center',
            marginTop: '8px',
            padding: '3px 10px',
            borderRadius: `${theme.custom.radius.pill}px`,
            backgroundColor: theme.custom.surfaces.raised,
            boxShadow: `inset 0 0 0 1px ${theme.custom.hairline}`,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 600,
            fontSize: '12px',
            lineHeight: 1.4,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            // 12 px on the raised step - `primary` sits at 2.8:1 there, far under what a
            // label this small needs. `textAccent` is the readable tone on light and stays
            // `primary` on dark, where the contrast was never the problem.
            color: theme.custom.textAccent,
        },
        // the tags under the title: side by side, and where they do not fit, the second one starts the next line flush left
        tags: {
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: '8px',
        },
        features: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: 400,
            fontSize: '15px',
            lineHeight: 1.4,
            color: theme.custom.textMuted,
            paddingTop: '28px',
            display: 'flex',
            flexDirection: 'column',
            // the list reads as one block, so the lines stay closer together than the sections do
            gap: '8px',
        },
        featureInfo: {
            all: 'unset',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            verticalAlign: 'middle',
            marginLeft: '6px',
            fontSize: '15px',
            color: theme.palette.primary.main,
            opacity: 0.75,
            '&:hover': { opacity: 1 },
            '&:focus-visible': { boxShadow: theme.custom.focusRing, borderRadius: '50%' },
        },
        feature: {
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            '& img': {
                width: 14,
                height: 14,
                marginTop: '3px',
                flexShrink: 0,
                opacity: 0.7,
                filter:
                    theme.palette.mode === 'dark'
                        ? 'none'
                        : 'brightness(0) saturate(100%) invert(23%) sepia(89%) saturate(1247%) hue-rotate(175deg) brightness(95%) contrast(101%)',
            },
        },
        // price and tax note sit on one line - the per-month price belongs to them, not to the button
        priceRow: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
            gap: '10px',
            marginTop: '36px',
        },
        price: {
            fontFamily: theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: '30px',
            lineHeight: 1.2,
            letterSpacing: '0.01em',
            color: theme.palette.text.primary,
        },
        priceFree: {
            fontFamily: theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: '22px',
            lineHeight: 1.3,
            letterSpacing: '0.01em',
            color: theme.palette.text.primary,
            textAlign: 'center',
            marginTop: '36px',
            marginBottom: '32px',
        },
        priceHint: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: 400,
            fontSize: '13px',
            lineHeight: 1.4,
            color: theme.custom.textSubtle,
            textAlign: 'center',
        },
        /** the price before the campaign, next to the one that is asked now */
        priceBefore: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: 1.4,
            color: theme.custom.textSubtle,
            textDecoration: 'line-through',
        },
        /** until when the campaign price holds - the one place where the card raises its voice */
        campaign: {
            position: 'relative',
            overflow: 'hidden',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '8px',
            padding: '3px 12px 3px 9px',
            borderRadius: `${theme.custom.radius.pill}px`,
            background: CAMPAIGN.background,
            boxShadow: `0 0 16px ${CAMPAIGN.glow}`,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            fontSize: '12px',
            lineHeight: 1.4,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: CAMPAIGN.text,
            // the icon is a bit larger than the text, but must not make the badge taller than the tag beside it
            '& .MuiSvgIcon-root': {
                fontSize: '16px',
                margin: '-2px 0',
            },
            // a light sweeps over the badge every few seconds - it draws the eye without blinking
            '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '-60%',
                width: '45%',
                background: 'linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.7), transparent)',
                animation: 'campaignShine 4.5s ease-in-out 1s infinite',
            },
            '@keyframes campaignShine': {
                '0%': { left: '-60%' },
                '30%, 100%': { left: '130%' },
            },
            '@media (prefers-reduced-motion: reduce)': {
                '&::after': { display: 'none' },
            },
        },
        /** how much the campaign saves, above the price */
        discount: {
            width: 'fit-content',
            margin: '28px auto 0',
            padding: '2px 12px',
            borderRadius: `${theme.custom.radius.pill}px`,
            background: CAMPAIGN.background,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 700,
            fontSize: '15px',
            lineHeight: 1.4,
            letterSpacing: '0.02em',
            color: CAMPAIGN.text,
        },
        button: {
            width: '100%',
            minHeight: theme.custom.control.height,
            padding: '8px 24px',
            borderRadius: `${theme.custom.radius.control}px`,
            fontFamily: theme.typography.h1.fontFamily,
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: 1.25,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            boxShadow: 'none',
            backgroundColor: theme.palette.secondary.main,
            color: '#FFFFFF',
            '&:hover': {
                boxShadow: 'none',
                backgroundColor: theme.palette.secondary.light,
            },
        },
        selectorLabel: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: 1.4,
            color: theme.custom.textMuted,
            opacity: 0.7,
            // the label belongs to the selector below it, not to what stands above
            paddingTop: '14px',
            paddingBottom: '6px',
        },
        tabs: {
            width: '100%',
            // the selectors are a group of their own - the compact height keeps them together
            minHeight: `${theme.custom.control.compactHeight}px !important`,
            height: theme.custom.control.compactHeight,
            borderRadius: `${theme.custom.radius.control}px`,
            backgroundColor: theme.custom.surfaces.raised,
            boxShadow: `inset 0 0 0 1px ${theme.custom.hairlineStrong}`,
            padding: '4px',
            boxSizing: 'border-box',
            '& .MuiTabs-indicator': { display: 'none' },
            '& .MuiTabs-list': { height: '100%', gap: '4px' },
        },
        tab: {
            flex: '1 1 auto',
            minWidth: 0,
            minHeight: 'unset !important',
            height: '100%',
            padding: '0 10px',
            borderRadius: `${theme.custom.radius.chip}px`,
            fontFamily: theme.typography.fontFamily,
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: 1.3,
            whiteSpace: 'nowrap',
            textTransform: 'none',
            color: theme.custom.textMuted,
            transition: 'background-color 0.15s ease, color 0.15s ease',
            '&:hover': { color: theme.palette.text.primary },
            '&.Mui-selected': {
                backgroundColor: theme.palette.secondary.main,
                color: '#FFFFFF',
                fontWeight: 700,
            },
        },
    };
};

const ProductCard = (props: ProductCardProps): React.JSX.Element => {
    const theme = useTheme();
    const styles = getStyles(theme);

    // white line work needs the brand colour on the light canvas - coloured art stays untouched
    const iconFilter = productIconFilter(props.icon, theme.palette.mode);

    const selector = (selector: NonNullable<ProductCardProps['duration']>, key: string): React.JSX.Element | null =>
        selector.options.length > 1 ? (
            <div key={key}>
                <Box sx={styles.selectorLabel}>{selector.label}</Box>
                <Tabs
                    value={selector.value}
                    onChange={(_e, value) => selector.onChange(value as number)}
                    sx={styles.tabs}
                >
                    {selector.options.map(option => (
                        <Tab
                            key={option.value}
                            label={option.label}
                            value={option.value}
                            sx={styles.tab}
                        />
                    ))}
                </Tabs>
            </div>
        ) : null;

    // a fir tree around Christmas, a price tag for any other campaign
    const CampaignIcon = isChristmasTime() ? ParkIcon : LocalOfferIcon;

    return (
        <Box sx={props.campaign ? styles.campaignCard : styles.card}>
            <div>
                <Box sx={styles.cardHeader}>
                    <Box sx={styles.title}>{props.title}</Box>
                    {props.icon ? (
                        <img
                            src={props.icon}
                            alt=""
                            style={{ width: 38, height: 38, objectFit: 'contain', filter: iconFilter }}
                        />
                    ) : null}
                </Box>
                <Box sx={styles.tags}>
                    {props.subtitle ? <Box sx={styles.type}>{props.subtitle}</Box> : null}
                    {props.campaign ? (
                        <Box sx={styles.campaign}>
                            <CampaignIcon />
                            {props.campaign.until}
                        </Box>
                    ) : null}
                </Box>
            </div>

            <Box sx={styles.features}>
                {props.duration ? selector(props.duration, 'duration') : null}
                {props.datapoints ? selector(props.datapoints, 'datapoints') : null}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        marginTop: props.duration ? '18px' : 0,
                    }}
                >
                    {props.features.map((feature, index) => (
                        <Box
                            key={index}
                            sx={styles.feature}
                        >
                            <img src="./icons/checks.svg" />
                            {typeof feature === 'string' ? (
                                feature
                            ) : (
                                <span>
                                    {feature.text}
                                    <Box
                                        component="button"
                                        type="button"
                                        onClick={feature.onInfo}
                                        aria-label={feature.infoLabel}
                                        title={feature.infoLabel}
                                        sx={styles.featureInfo}
                                    >
                                        <InfoOutlinedIcon fontSize="inherit" />
                                    </Box>
                                </span>
                            )}
                        </Box>
                    ))}
                </Box>
            </Box>

            {props.price ? (
                <div>
                    {props.campaign?.discount ? <Box sx={styles.discount}>{props.campaign.discount}</Box> : null}
                    <Box
                        sx={{
                            ...(styles.priceRow as object),
                            ...(props.campaign?.discount ? { marginTop: '10px' } : {}),
                            marginBottom: props.perMonth ? '6px' : '28px',
                        }}
                    >
                        {/* "44 € 33 €": the old price first, so the line reads as "instead of ... now ..." */}
                        {props.campaign?.normalLabel ? (
                            <Box sx={styles.priceBefore}>{props.campaign.normalLabel}</Box>
                        ) : null}
                        <Box sx={styles.price}>{props.priceLabel}</Box>
                        <Box sx={styles.priceHint}>{I18n.t('productOverview.inclVat')}</Box>
                    </Box>
                    {props.perMonth ? (
                        <Box sx={{ ...(styles.priceHint as object), marginBottom: '24px' }}>{props.perMonth}</Box>
                    ) : null}
                </div>
            ) : (
                <Box sx={styles.priceFree}>{I18n.t('productOverview.free')}</Box>
            )}

            <Button
                variant="contained"
                component="a"
                // the marketplace of pro lies on the other registrable domain - the cookie decision
                // cannot follow it by itself and rides along on the address
                href={withConsent(props.pro ? LICENSES_PRO_MARKETPLACE_LINK : LICENSES_NET_MARKETPLACE_LINK)}
                sx={styles.button}
            >
                {I18n.t('productOverview.order')}
            </Button>
        </Box>
    );
};

export default ProductCard;
