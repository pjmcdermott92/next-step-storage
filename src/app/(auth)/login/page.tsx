import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/features/auth/components/LoginForm';

export default async function LoginPage() {
    return (
        <div className='container flex items-center justify-center h-screen-header w-full'>
            <Card className='w-full max-w-xl'>
                <CardHeader>
                    <CardTitle className='text-2xl'>Log In</CardTitle>
                    <CardDescription className='text-md'>Log in to continue</CardDescription>
                </CardHeader>
                <CardContent>
                    <LoginForm />
                </CardContent>
            </Card>
        </div>
    );
}
