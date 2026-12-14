"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = ComponentProps<typeof Link> & { projectName: string };

export default function ProjectAnalyticsLink({ projectName, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        props.onClick?.(event);
        trackEvent("View Project", { project: projectName });
      }}
    />
  );
}
