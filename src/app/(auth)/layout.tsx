import { getCurrentUser } from '@/features/auth/actions';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
    const user = await getCurrentUser();
    if (user) redirect(user.role == 'admin' ? '/admin' : '/portal');

    return (
        <>
            <nav className='h-header bg-slate-900 text-slate-300'>
                <div className='container mx-auto px-2 flex items-center justify-between h-full'>
                    <h1 className='font-bold text-2xl'>
                        <Link href='/' className='hover:opacity-85'>
                            Next Step Industries
                        </Link>
                    </h1>
                </div>
            </nav>
            <main className='container mx-auto px-2'>{children}</main>
        </>
    );
}
