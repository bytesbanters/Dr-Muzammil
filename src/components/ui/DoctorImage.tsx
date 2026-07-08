"use client";

import { useState } from "react";
import Image from "next/image";
import { Stethoscope } from "@/components/icons";
import { cn } from "@/lib/utils";

/** Renders the doctor's photo, falling back to a branded placeholder graphic
 * if the image file hasn't been uploaded to /public yet. */
export function DoctorImage({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-primary-100 via-primary-50 to-accent-400/10",
          className
        )}
      >
        <Stethoscope className="size-16 text-primary-400" strokeWidth={1.25} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 40vw, 90vw"
      className={cn("object-cover", className)}
      onError={() => setErrored(true)}
    />
  );
}
