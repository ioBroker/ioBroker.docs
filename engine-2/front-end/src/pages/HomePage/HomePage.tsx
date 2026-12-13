import React from 'react';
import { PageMeta } from '../../components/PageMeta';
import { I18n } from '../../utils/i18n';
import { HeroSection } from './sections/HeroSection/HeroSection';
import Divider from '../../components/Divider/Divider';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { PlatformSection } from './sections/PlatformSection/PlatformSection';
import { TemplatesSection } from './sections/TemplatesSection/TemplatesSection';
import { DemoSection } from './sections/DemoSection/DemoSection';
import { AppSection } from './sections/AppSection/AppSection';
import { BenefitsSection } from './sections/BenefitsSection/BenefitsSection';
import { FaqSection } from './sections/FaqSection/FaqSection';
import { AdaptersSection } from './sections/AdaptersSection/AdaptersSection';
import { CommunitySection } from './sections/CommunitySection/CommunitySection';
import { HistorySection } from './sections/HistorySection/HistorySection';
// import { InstallationsSection } from './sections/InstallationsSection/InstallationsSection';

export const HomePage: React.FC = () => {
    const { scrollPosition, sectionRef } = useScrollProgress();

    return (
        <>
            <PageMeta
                title={I18n.t('seo.home.title')}
                description={I18n.t('seo.home.description')}
                // the same file the server names (`homeImage` in `src/lib/prerender.ts`)
                image={`/og-home-2026-12-${I18n.getLanguage()}.jpg`}
                imageWide
            />
            <HeroSection sectionRef={sectionRef} />
            <Divider
                position={scrollPosition}
                parentWidth={window.innerWidth}
                sx={{ marginBottom: '26px', marginTop: '0' }}
            />
            <PlatformSection />
            <TemplatesSection />
            <AppSection />
            <DemoSection />
            <AdaptersSection />
            <BenefitsSection />
            <CommunitySection />
            <HistorySection />
            <FaqSection />
            {/*<InstallationsSection />*/}
        </>
    );
};

export default HomePage;
