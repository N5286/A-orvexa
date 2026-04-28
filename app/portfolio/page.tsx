import { OrvexaHeader } from '@/components/orvexa-header';
import { OrvexaPortfolio } from '@/components/orvexa-portfolio';

export const metadata = {
    title: 'Portfolio | Orvexa Interiors',
    description: 'Explore Orvexa Interiors portfolio of residential and commercial design projects.',
};

export default function PortfolioPage() {
    return (
        <div className="bg-background">
            <OrvexaHeader />
            <OrvexaPortfolio />
        </div>
    );
}
