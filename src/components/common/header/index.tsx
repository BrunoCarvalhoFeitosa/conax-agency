
"use client";

import { useRef } from "react";
import { useHeaderScrollAnimation } from "@/hooks/useHeaderScrollAnimation";
import { useHeaderMenuAnimation } from "@/hooks/useHeaderMenuAnimation";
import HeaderNavigation from "./navigation";
import HeaderTopBar from "./topbar";
import HeaderMenu from "./menu";

const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const topbarRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useHeaderScrollAnimation(
    headerRef,
    topbarRef,
    navigationRef,
    menuRef
  );

  useHeaderMenuAnimation(
    headerRef,
    menuRef,
    navigationRef
  );

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 z-50 flex w-full flex-col"
    >
      <div ref={topbarRef} className="will-change-transform">
        <HeaderTopBar />
      </div>
      <div
        ref={navigationRef}
        className="relative will-change-transform"
      >
        <div
          data-header-background
          className="pointer-events-none absolute inset-0 z-0"
        />
        <HeaderNavigation />
      </div>
      <div
        ref={menuRef}
        className="absolute left-0 top-full w-full will-change-transform"
      >
        <HeaderMenu />
      </div>
    </header>
  );
};

export default Header;
