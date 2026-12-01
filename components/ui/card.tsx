import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 shadow-sm shadow-black/[0.03] transition-all duration-300 dark:shadow-black/20",
        className
      )}
    >
      {children}
    </div>
  );
}
