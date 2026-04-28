import { OrvexaHeader } from '@/components/orvexa-header';
import { OrvexaServices } from '@/components/orvexa-services';

export const metadata = {
    title: 'Services | Orvexa Interiors',
    description: 'Discover the interior design services offered by Orvexa Interiors.',
};

export default function ServicesPage() {
    return (
        <div className="bg-background">
            <OrvexaHeader />
            <OrvexaServices />
        </div>
    );
}
