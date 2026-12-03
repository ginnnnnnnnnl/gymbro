import { ExpiredLink } from "@/components/auth/expired-link";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export default async function InvitePage({ searchParams }:
    PageProps<'/invite'>
) {
    const { token_hash } = await searchParams;
    if (typeof token_hash !== 'string') {
        return <ExpiredLink />
    }

    return (
        <>
            <h1 className="font-display text-2xl font-semibold text-ink">Welcome to Gym Bro</h1>
            <p className="mt-1 text-sm text-muted">Choose a password to create your account.</p>
            <form className="mt-6 flex flex-col gap-4">
                <input type="hidden" name="token_hash" value={token_hash} />
                <TextField label='New password' name='password' type="password" autoComplete="new-password" required />
                <TextField label="Confirm new password" name='confirm' type='password' autoComplete="new-password" required />
                <Button>Create my account</Button>
            </form>
        </>
    );
}