import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useStyles } from './FaqSection.styles';
import { I18n } from '../../../../utils/i18n';
import ArrowIconSvg from '../../../../assets/img/arrowIcon.svg';

/** the questions, in the order in which they are asked */
const QUESTIONS = ['1', '2', '5', '3', '7', '6', '8', '4', '9'] as const;

/**
 * Where an answer leads on to, for the questions whose short answer is not the whole story. The
 * words of the link are `home.faq.items.<n>.link` in the translations. Since 11.12.2026: the
 * questions on costs and hardware are the ones Google asks most, and the answer on the home page
 * gave neither the licences nor a recommendation to follow up.
 */
const LINKS: Partial<Record<(typeof QUESTIONS)[number], string>> = {
    2: '/productoverview',
    4: '/docs/faq/_010_general.md',
};

/**
 * The four questions that come up most often before the installation. They deliberately stand
 * after the three steps: whoever has read this far usually wants one of these four answers before
 * starting. The list uses `details`, that is the mechanics of the browser - without a script,
 * operable with the keyboard and readable for search engines.
 */
export const FaqSection: React.FC = () => {
    const { classes } = useStyles();

    return (
        <Box
            component="section"
            className={classes.faqSection}
        >
            <Box className={classes.container}>
                <Typography
                    component="p"
                    className={classes.label}
                >
                    <span className={classes.labelSlashes}>{'//'}</span>
                    {I18n.t('home.faq.label')}
                </Typography>

                <Box className={classes.list}>
                    {QUESTIONS.map(question => (
                        <Box
                            component="details"
                            key={question}
                            className={classes.item}
                        >
                            <Box
                                component="summary"
                                className={classes.question}
                            >
                                {I18n.t(`home.faq.items.${question}.q`)}
                                <Box
                                    component="img"
                                    src={ArrowIconSvg}
                                    alt=""
                                    className={classes.sign}
                                    aria-hidden="true"
                                />
                            </Box>
                            <Typography className={classes.answer}>
                                {I18n.t(`home.faq.items.${question}.a`)}
                                {LINKS[question] ? (
                                    <>
                                        {' '}
                                        <RouterLink
                                            to={LINKS[question]}
                                            className={classes.more}
                                        >
                                            {I18n.t(`home.faq.items.${question}.link`)}
                                        </RouterLink>
                                    </>
                                ) : null}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};
