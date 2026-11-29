"use client";

import React from "react";
import { AppSidebar } from "@/features/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export function ChatShell({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider className="h-svh max-h-svh overflow-hidden">
            <AppSidebar />
            <SidebarInset className="overflow-hidden flex flex-col flex-1 min-h-0 h-svh max-h-svh md:peer-data-[variant=inset]:h-[calc(100svh-1rem)] md:peer-data-[variant=inset]:max-h-[calc(100svh-1rem)] p-0">
                {children}
            </SidebarInset>
        </SidebarProvider>
    );
}
