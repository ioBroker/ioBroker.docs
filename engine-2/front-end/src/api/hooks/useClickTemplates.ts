import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { CLICK_CONFIG_URL, CLICK_DEMO_PAGE } from '../../config/api';

type Translated = Record<string, string | undefined>;

interface ClickDemo {
    id: string;
    typeLabel?: string;
    title?: Translated;
    image?: string;
}

interface ClickConfig {
    sections?: { title?: Translated; demos?: ClickDemo[] }[];
}

/** One visualisation of iobroker.click, as the carousel on the start page shows it */
export interface ClickTemplate {
    id: string;
    kind: string;
    /** the section of the demo page it belongs to - vis-2, Aura, ... */
    group: Translated;
    title: Translated;
    image: string;
    /** opens exactly this visualisation live on iobroker.click */
    link: string;
}

/**
 * The visualisations of iobroker.click, in the order the demo page lists them.
 *
 * The image paths in the file are relative to the demo page (`../demo-page.0/images/...`), so they
 * are resolved against it. A demo without an image is left out - the carousel has nothing to show
 * for it. A failure is not worth a message: the section then simply stays away.
 */
export function useClickTemplates(): UseQueryResult<ClickTemplate[], Error> {
    return useQuery<ClickTemplate[]>({
        queryKey: ['click-templates'],
        queryFn: async () => {
            const response = await fetch(CLICK_CONFIG_URL);
            if (!response.ok) {
                throw new Error('Failed to fetch the templates of iobroker.click');
            }
            const config = (await response.json()) as ClickConfig;
            return (config.sections || [])
                .flatMap(section => (section.demos || []).map(demo => ({ demo, group: section.title || {} })))
                .filter(({ demo }) => demo.id && demo.image)
                .map(({ demo, group }) => ({
                    id: demo.id,
                    kind: demo.typeLabel || '',
                    group,
                    title: demo.title || {},
                    image: new URL(demo.image!, CLICK_DEMO_PAGE).href,
                    link: `${CLICK_DEMO_PAGE}?live=${encodeURIComponent(demo.id)}`,
                }));
        },
        staleTime: Infinity,
        retry: false,
    });
}
