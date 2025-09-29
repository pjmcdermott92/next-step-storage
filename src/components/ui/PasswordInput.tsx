'use client';
import { ComponentProps, useState } from 'react';
import { Input } from './input';
import { cn } from '@/lib/utils';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { Button } from './button';

export function PasswordInput({
    className,
    children,
    onChange,
    value,
    defaultValue,
    ...props
}: Omit<ComponentProps<typeof Input>, 'type'> & {
    children?: React.ReactNode;
}) {
    const [showPassword, setShowPassword] = useState(false);

    const Icon = showPassword ? EyeIcon : EyeOffIcon;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(e);
    };

    return (
        <div className='space-y-3'>
            <div className='relative'>
                <Input
                    {...props}
                    value={value}
                    defaultValue={defaultValue}
                    type={showPassword ? 'text' : 'password'}
                    className={cn('pr-9', className)}
                    onChange={handleChange}
                />
                <Button
                    variant='ghost'
                    size='icon'
                    type='button'
                    className='absolute inset-y-1/2 right-1 size-7 -translate-y-1/2'
                    onClick={() => setShowPassword(curr => !curr)}>
                    <Icon className='size-5' />
                    <span className='sr-only'>
                        {showPassword ? 'Hide password' : 'Show password'}
                    </span>
                </Button>
            </div>
            {children}
        </div>
    );
}
