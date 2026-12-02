import type { ComponentProps } from 'react';

//loading states : one reusable gray block -> size and shape come from className
export function Skeleton({ className = '', ...props }: ComponentProps<'div'>) {
    return <div aria-hidden='true' className={`gb-skeleton rounded-x1 ${className}`} {...props} />;
}
//screen reader skips the gray shapes -> the pages's aria-busy tells them its loading