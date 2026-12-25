import { Head } from '@inertiajs/react';
import { LandingPage } from '@/components/LandingPage';
import { VersionSwitcher } from '@/components/VersionSwitcher';

export default function HomeV1() {
    return (
        <div className="bloom-surface">
            <Head title="Bloom Studio — Bloom in Motion (V1 Original)" />
            <LandingPage />
            <VersionSwitcher current="v1" />
        </div>
    );
}
