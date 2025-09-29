import { PageHeader } from '@/app/(dashboard)/_shared/PageHeader';
import { CustomerForm } from '@/features/admin/customers/components/CustomerForm';

export default async function NewCustomerPage() {
    return (
        <>
            <PageHeader
                breadcrumbs={[
                    { label: 'Dashboard', href: '/admin' },
                    { label: 'Customers', href: '/admin/customers' },
                    { label: 'New Customer', href: '/admin/customers/new' },
                ]}>
                Add New Customer
            </PageHeader>
            <CustomerForm />
        </>
    );
}
