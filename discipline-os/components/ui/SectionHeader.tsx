import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
    className?: string;
}

export function SectionHeader({ title, subtitle, action, className }: SectionHeaderProps) {
    return (
        <div className={cn("flex items-start justify-between gap-4 mb-5", className)}>
            <div>
                <h2 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.13em] text-[#D2CEC5]">
                    <span aria-hidden="true" className="h-4 w-0.5 rounded-full bg-[#C6A75E]" />
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-xs text-[#5C5A57] mt-0.5">{subtitle}</p>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
