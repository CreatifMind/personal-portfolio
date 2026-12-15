"use client";

import { ArrowUp, Github, Linkedin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          © 2026 Chris Wong Lihong
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href="https://www.linkedin.com/in/chriswonglihong/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 px-3 rounded-md text-xs font-medium gap-1.5 border-foreground/20 bg-card text-foreground hover:border-emerald-600/60 dark:hover:border-emerald-400/60"
            )}
          >
            <Linkedin
              aria-hidden="true"
              className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
            />
            LinkedIn
          </a>
          <a
            href="https://github.com/CreatifMind"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 px-3 rounded-md text-xs font-medium gap-1.5 border-foreground/20 bg-card text-foreground hover:border-emerald-600/60 dark:hover:border-emerald-400/60"
            )}
          >
            <Github
              aria-hidden="true"
              className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
            />
            GitHub
          </a>
          <a
            href="#"
            aria-label="Back to top"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "h-9 w-9 rounded-full ml-1"
            )}
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
