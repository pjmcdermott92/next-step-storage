'use client';

import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { logoutUser } from '@/features/auth/actions';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
    const handleLogout = async () => await logoutUser();

    return (
        <DropdownMenuItem className='cursor-pointer' onClick={handleLogout}>
            <LogOut /> Log Out
        </DropdownMenuItem>
    );
}
