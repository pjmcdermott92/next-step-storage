import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { User as UserType } from '@/db';
import { Settings, User } from 'lucide-react';
import Link from 'next/link';
import { LogoutButton } from './LogoutButton';

export function UserMenu({ user }: { user: UserType | undefined }) {
    if (!user) return null;
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className='cursor-pointer hover:bg-background/35 size-10 rounded-full flex items-center justify-center'>
                    <User />
                    <span className='sr-only'>
                        {user.firstName} {user.lastName}
                    </span>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-[240px] p-2'>
                <div className='flex items-center gap-1'>
                    <User className='size-10 bg-slate-200 rounded-full p-2' />
                    <div className='flex flex-col'>
                        <span className='font-bold text-sm leading-2'>
                            {user.firstName} {user.lastName}
                        </span>
                        <span className='text-muted-foreground text-sm'>{user.email}</span>
                    </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuGroup className='space-y-2'>
                    <DropdownMenuItem className='cursor-pointer' asChild>
                        <Link href={'/'}>
                            <Settings />
                            My Account
                        </Link>
                    </DropdownMenuItem>
                    <LogoutButton />
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
