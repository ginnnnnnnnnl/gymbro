import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
    return (
        <main aria-busy='true' aria-lebel='Loading' className='mx-auto flex w-full max-w-md flex-col gap-4 px-5 py-8'>
            <Skeleton className='h-4 w-40' />           {/* date line */}
            <Skeleton className="h-8 w-56" />                 {/* greeting */}
            <Skeleton className="h-72 w-full rounded-3xl" /> {/* body map panel */}
            <Skeleton className="h-4 w-3/4" />                {/* goal line */}
            <Skeleton className="h-4 w-2/3" />                {/* goal line */}
        </main>
    );
}