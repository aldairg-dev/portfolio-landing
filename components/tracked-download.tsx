"use client";

import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = ComponentPropsWithoutRef<"a">;

const TrackedDownload = forwardRef<HTMLAnchorElement, Props>(
  function TrackedDownload({ onClick, ...props }, ref) {
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) {
        trackEvent("descarga_cv");
      }
    };

    return <a {...props} ref={ref} href="/cv" onClick={handleClick} />;
  },
);

export default TrackedDownload;
