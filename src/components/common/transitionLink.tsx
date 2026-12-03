"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { animatePageOut } from "@/utils/animation/animatePage";

interface TransitionLinkProps {
  href: string;
  children?: React.ReactNode;
  label?: string;
  className?: string;
}

export default function TransitionLink({
  href,
  children,
  label,
  className = "",
}: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname !== href) {
      if (typeof animatePageOut === "function") {
        animatePageOut(href, router);
      } else {
        router.push(href);
      }
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children || label}
    </a>
  );
}