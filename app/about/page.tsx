import { OrvexaHeader } from '@/components/orvexa-header';
import { OrvexaAbout } from '@/components/orvexa-about';
import { OrvexaContact } from '@/components/orvexa-contact';
import { OrvexaFooter } from '@/components/orvexa-footer';

export const metadata = {
    title: 'About | Orvexa Interiors',
    description: 'Learn more about Orvexa Interiors and our design philosophy.',
};

export default function AboutPage() {
    return (
        <div className="bg-background">
            <OrvexaHeader />
            <OrvexaAbout />
            <OrvexaContact />
            <OrvexaFooter />
        </div>
    );
}
