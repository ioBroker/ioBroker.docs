import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import AppleIcon from '@mui/icons-material/Apple';
import AndroidIcon from '@mui/icons-material/Android';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CloudOutlinedIcon from '@mui/icons-material/CloudOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import TabletMacOutlinedIcon from '@mui/icons-material/TabletMacOutlined';
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined';
import { useStyles } from './AppSection.styles';
import { I18n } from '../../../../utils/i18n';
import { CustomButton } from '../../../../components/Button/Button';

/** the store pages without a country in the path, so every visitor lands in their own store */
export const APP_STORE_URL = 'https://apps.apple.com/app/iobroker-visu/id1673095774';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.iobroker.visu';

/** what the app does, in the order in which somebody installing it asks about it */
const FEATURES = [
    { key: 'viz', Icon: DashboardOutlinedIcon },
    { key: 'qr', Icon: QrCode2Icon },
    { key: 'remote', Icon: CloudOutlinedIcon },
    { key: 'push', Icon: NotificationsActiveOutlinedIcon },
    { key: 'wall', Icon: TabletMacOutlinedIcon },
    { key: 'projects', Icon: HomeWorkOutlinedIcon },
] as const;

/**
 * The app ioBroker Visu, right after the visualisations: the section above shows what a dashboard
 * looks like, this one says that it also goes into the pocket. Text and store links on the left,
 * the three iPhones on the right, below them the six things the app does, each in one sentence.
 * Everything is text in the page and not in the picture, so a search engine reads it, and the
 * picture carries an alt text that names what it shows. The details live on the documentation
 * page of the app; the section only links there.
 */
export const AppSection: React.FC = () => {
    const { classes } = useStyles();

    return (
        <Box
            component="section"
            id="app"
            className={classes.appSection}
            aria-labelledby="home-app-title"
        >
            <Box className={classes.container}>
                <Typography
                    component="p"
                    className={classes.label}
                >
                    <span className={classes.labelSlashes}>{'//'}</span>
                    {I18n.t('home.app.label')}
                </Typography>

                <Box className={classes.intro}>
                    <Box className={classes.copy}>
                        <Typography
                            component="h2"
                            id="home-app-title"
                            className={classes.title}
                        >
                            {I18n.t('home.app.title1')}
                            <br />
                            <span className={classes.titleAccent}>{I18n.t('home.app.title2')}</span>
                        </Typography>
                        <Typography className={classes.lead}>{I18n.t('home.app.lead')}</Typography>

                        <Box className={classes.stores}>
                            <CustomButton
                                href={APP_STORE_URL}
                                target="_blank"
                                className={classes.storeButton}
                            >
                                <AppleIcon className={classes.storeIcon} />
                                {I18n.t('home.app.appStore')}
                            </CustomButton>
                            <CustomButton
                                href={GOOGLE_PLAY_URL}
                                target="_blank"
                                variant="secondary"
                                className={classes.storeButton}
                            >
                                <AndroidIcon className={classes.storeIcon} />
                                {I18n.t('home.app.googlePlay')}
                            </CustomButton>
                        </Box>
                        <Typography className={classes.facts}>{I18n.t('home.app.facts')}</Typography>
                    </Box>

                    <Box className={classes.visual}>
                        <img
                            src="/app/iobroker-visu-app-iphone.webp"
                            width={1400}
                            height={912}
                            loading="lazy"
                            decoding="async"
                            alt={I18n.t('home.app.imageAlt')}
                            className={classes.phones}
                        />
                    </Box>
                </Box>

                <Box
                    component="ul"
                    className={classes.features}
                >
                    {FEATURES.map(({ key, Icon }) => (
                        <Box
                            component="li"
                            key={key}
                            className={classes.feature}
                        >
                            <Icon
                                className={classes.featureIcon}
                                aria-hidden="true"
                            />
                            <Typography
                                component="h3"
                                className={classes.featureTitle}
                            >
                                {I18n.t(`home.app.features.${key}.title`)}
                            </Typography>
                            <Typography className={classes.featureText}>
                                {I18n.t(`home.app.features.${key}.text`)}
                            </Typography>
                        </Box>
                    ))}
                </Box>

                <Box className={classes.footer}>
                    <Typography className={classes.android}>{I18n.t('home.app.android')}</Typography>
                    <Box
                        component={RouterLink}
                        to="/docs/cloud/app.md"
                        className={classes.more}
                    >
                        {I18n.t('home.app.more')}
                        <span aria-hidden="true">{' →'}</span>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};
