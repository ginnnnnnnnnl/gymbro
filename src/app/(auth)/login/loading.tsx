import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div aria-busy='true' aria-label="Loading" className="flex flex-col gap-4">
            <Skeleton className="h-7 w-24" /> {/** Skeleton for title */}
            <Skeleton className="h-4 w-56" /> {/**welcome line */}
            <Skeleton className="mt-2 h-12 w-full" /> {/**email box */}
            <Skeleton className="h-12 w-full" /> {/**password box */}
            <Skeleton className="h-12 w-full" /> {/**button */}
        </div>
    );
}