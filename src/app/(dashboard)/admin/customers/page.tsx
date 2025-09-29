import { Button } from '@/components/ui/button';
import { PageHeader } from '../../_shared/PageHeader';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function CustomersPage() {
    return (
        <>
            <div className='flex items-end justify-between gap-4'>
                <PageHeader
                    breadcrumbs={[
                        { label: 'Dashboard', href: '/admin' },
                        { label: 'Customers', href: '/admin/customers' },
                    ]}>
                    Customers
                </PageHeader>
                <Button asChild>
                    <Link href='/admin/customers/new'>
                        <Plus /> Add Customer
                    </Link>
                </Button>
            </div>
        </>
    );
}
