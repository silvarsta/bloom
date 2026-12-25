import { Link } from '@inertiajs/react';

interface VersionSwitcherProps {
    current: 'v1' | 'v2';
}

export function VersionSwitcher({ current }: VersionSwitcherProps) {
    return (
        <aside
            aria-label="Perbandingan versi desain"
            className="fixed bottom-3 right-3 md:bottom-4 md:right-4 z-50 flex items-center gap-1 rounded-full border border-[#40343F]/18 bg-[#FFFCF6]/92 p-1 shadow-[0_12px_32px_-12px_rgba(64,52,63,0.28)] backdrop-blur-md"
        >
            <Link
                href="/"
                aria-current={current === 'v2' ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[0.74rem] font-medium transition-colors ${
                    current === 'v2'
                        ? 'bg-[#40343F] text-[#FFFCF6]'
                        : 'text-[#6B5B69] hover:text-[#40343F]'
                }`}
            >
                V2 · Refined
            </Link>
            <Link
                href="/v1"
                aria-current={current === 'v1' ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[0.74rem] font-medium transition-colors ${
                    current === 'v1'
                        ? 'bg-[#40343F] text-[#FFFCF6]'
                        : 'text-[#6B5B69] hover:text-[#40343F]'
                }`}
            >
                V1 · Original
            </Link>
        </aside>
    );
}
