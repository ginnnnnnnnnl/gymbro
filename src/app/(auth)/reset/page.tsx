import { ExpiredLink } from "@/components/auth/expired-link";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

export default async function ResetPage({ searchParams }:
    PageProps<'/reset'>
) {
    const { token_hash } = await searchParams;
    if (typeof token_hash !== 'string') {
        return <ExpiredLink />
    }

    return (
        <>
            <h1 className="font-display text-2xl font-semibold text-ink">New password</h1>
            <p className="mt-1 text-sm text-muted">Choose a new password for your account</p>

            <form className="mt-6 flex flex-col gap-4">
                <input type="hidden" name="token_hash" value={token_hash} />
                <TextField label="New password" name="password" type="password" autoComplete="new-password" required />
                <TextField label="Confirm new password" name="confirm" type="password" autoComplete="new-password" required />
                <Button>Save new password</Button>
            </form>
        </>
    );
}