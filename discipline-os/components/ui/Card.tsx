import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    padded?: boolean;
    hoverable?: boolean;
}

export function Card({ children, className, padded = true, hoverable = false }: CardProps) {
    return (
        <div
            className={cn(
                "rounded-xl bg-[linear-gradient(145deg,rgba(30,32,36,0.96),rgba(23,24,27,0.98))] border border-[#2A2D33] shadow-[0_8px_30px_rgba(0,0,0,0.12)]",
                padded && "p-5",
                hoverable && "transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5b5139] hover:shadow-[0_12px_36px_rgba(0,0,0,0.22)] cursor-pointer",
                className
            )}
        >
            {children}
        </div>
    );
}
