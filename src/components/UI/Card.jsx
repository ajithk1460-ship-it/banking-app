import { twMerge } from 'tailwind-merge';

export function Card({ children, className, ...props }) {
    return (
        <div
            className={twMerge('bg-white p-6 rounded-xl shadow-sm border border-slate-100', className)}
            {...props}
        >
            {children}
        </div>
    );
}
