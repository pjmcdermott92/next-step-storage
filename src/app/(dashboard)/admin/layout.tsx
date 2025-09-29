import { getCurrentUser } from '@/features/auth/actions';
import { DashboardNav } from '../_shared/DashboardNav';
import { UserMenu } from '../_shared/UserMenu';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const user = await getCurrentUser({ allData: true });
    if (!user || user.role !== 'admin') redirect('/login');

    return (
        <>
            <DashboardNav>
                <UserMenu user={user} />
            </DashboardNav>
            <main className='container mx-auto px-2 py-4 mt-header'>{children}</main>
        </>
    );
}
