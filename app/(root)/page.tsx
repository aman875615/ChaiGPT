"use client";

import { ModeToggle } from "@/components/ui/mode-toggle";
import { UserButton } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["random-quote"],
    queryFn: async () => {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) throw new Error("Failed to fetch data");
      return res.json();
    },
  });

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center text-lg">Loading...</div>;
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-2 text-destructive">
        <p className="font-semibold">Something went wrong...</p>
        <p className="text-xs text-muted-foreground">{error.message}</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-bold">ChaiGPT hai hamara</h1>
      <pre className="max-w-md overflow-auto rounded-lg bg-muted p-4 text-xs">
        {JSON.stringify(data, null, 2)}
      </pre>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <UserButton />
      </div>
    </main>
  );
}
