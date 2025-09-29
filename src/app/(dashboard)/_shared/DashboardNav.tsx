import Link from 'next/link';

export function DashboardNav({ children }: { children?: React.ReactNode }) {
    return (
        <nav className='fixed top-0 w-full h-header bg-slate-900 text-slate-300'>
            <div className='container mx-auto px-2 flex items-center justify-between h-full gap-4'>
                <h1 className='font-bold text-2xl'>
                    <Link href='/' className='hover:opacity-85'>
                        Next Step Industries
                    </Link>
                </h1>
                {children}
            </div>
        </nav>
    );
}
