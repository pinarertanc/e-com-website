"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { BodyText, MutedText } from "@/components/typography";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <BodyText >Something went wrong</BodyText>
      <MutedText >
        We could not load this page. Please try again.
      </MutedText>
      <MutedText>{error.message}</MutedText>
      <Button onClick={reset} data-testid="reset-btn">Try again</Button>
    </main>
  );
}