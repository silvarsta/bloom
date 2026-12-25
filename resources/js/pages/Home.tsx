import { Head } from '@inertiajs/react';
import { LandingPageV2 } from '@/components/v2/LandingPageV2';

export default function Home() {
    return (
        <div className="bloom-surface">
            <Head title="Bloom Studio — Atelier Buket Interaktif | Let Your Story Bloom" />
            <LandingPageV2 />
        </div>
    );
}
