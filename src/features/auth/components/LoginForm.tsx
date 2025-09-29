'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { authWithCredentialsSchema } from '../lib/schemas';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { authenticateUserWithCredentials } from '../actions';

type LoginFormDataType = z.infer<typeof authWithCredentialsSchema>;

export function LoginForm() {
    const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
    const form = useForm<LoginFormDataType>({
        resolver: zodResolver(authWithCredentialsSchema),
        defaultValues: { email: '', password: '' },
    });

    const onSubmit = async (values: LoginFormDataType) => {
        setErrorMessage(undefined);
        const res = await authenticateUserWithCredentials(values);
        if ('error' in res) {
            setErrorMessage(res.message);
            return;
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                {errorMessage && <p className='text-destructive'>{errorMessage}</p>}
                <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                                <Input
                                    type='email'
                                    required
                                    {...field}
                                    placeholder='someone@example.com'
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name='password'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <PasswordInput {...field} required />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className='flex justify-end'>
                    <Button type='submit' disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? 'Loading...' : 'Log In'}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
