import { cn } from '@/lib/utils';
import Link from 'next/link';

type BreadCrumb = { label: string; href: string };

export function PageHeader({
    breadcrumbs,
    children,
}: {
    breadcrumbs?: BreadCrumb[];
    children: React.ReactNode;
}) {
    return (
        <div className='space-y-4'>
            {breadcrumbs && (
                <ul className='flex items-center gap=2 mb-0'>
                    {breadcrumbs.map((crumb, idx) => {
                        const hasNextItem =
                            breadcrumbs.length > 0 && idx !== breadcrumbs.length - 1;
                        return <Breadcrumb key={idx} {...crumb} hasNextItem={hasNextItem} />;
                    })}
                </ul>
            )}
            <h2 className={cn('text-4xl lg:text-5xl mb-4', breadcrumbs ? 'mt-0' : 'mt-6')}>
                {children}
            </h2>
        </div>
    );
}

function Breadcrumb({ label, href, hasNextItem }: BreadCrumb & { hasNextItem: boolean }) {
    return (
        <li className={cn('flex items-center pe-2', hasNextItem && 'gap-2')}>
            {hasNextItem ? (
                <>
                    <Link href={href} className='text-slate-600 hover:underline'>
                        {label}
                    </Link>{' '}
                    /
                </>
            ) : (
                <>{label}</>
            )}
        </li>
    );
}
