"use client";

import { cn } from "@/lib/utils";
import { Loader2Icon } from "lucide-react";
import type { HTMLAttributes } from "react";

export type LoaderProps = HTMLAttributes<HTMLDivElement>;

export const Loader = ({ className, ...props }: LoaderProps) => (
  <div
    className={cn(
      "flex items-center gap-2 text-sm text-muted-foreground",
      className
    )}
    {...props}
  >
    <Loader2Icon className="size-4 animate-spin text-primary" />
    <span>Thinking...</span>
  </div>
);
