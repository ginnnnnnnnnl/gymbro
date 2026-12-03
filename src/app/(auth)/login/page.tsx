import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';

export default function LoginPage() {
    return (
        <>
            <h1 className='font-display text-2xl font-semibold text-ink'>Log in</h1>
            <p className='mt-1 text-sm text-muted'>Welcome Back. Pick up where you left off.</p>

            <form className='mt-6 flex flex-col gap-4'>
                <TextField label='Email' name='email' type='email' autoComplete='email' required />
                <TextField label='Password' name='password' type='password' autoComplete='current-password' required />
                <Button>Log in</Button>
            </form>

            <p className='mt-6 text-center text-sm text-muted'>
                No account yet? Ask the Admin for an invite link.
            </p>
        </>
    );
}