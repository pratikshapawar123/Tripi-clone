"use client";

import { navLink } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

function MobileNav({ closeNav, showNav }: Props) {
  const navOpen = showNav ? "translate-x-0" : "-translate-x-full";

  return (
    <div>
      {/* Overlay - only shows when nav is open */}
      {showNav && (
        <div
          onClick={closeNav}
          className="fixed inset-0 z-[1001] bg-black opacity-50 transition-all duration-500"
        />
      )}

      {/* Sidebar nav */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] sm:w-[60%] bg-rose-900 text-white flex flex-col space-y-6 z-[1050] transform transition-transform duration-500 ${navOpen}`}
      >
        {/* Close button */}
        <CgClose
          onClick={closeNav}
          className="absolute top-4 right-4 sm:w-8 sm:h-8 w-6 h-6 cursor-pointer"
        />

        {navLink.map((link) => (
          <Link key={link.id} href={link.url}>
            <p className="ml-12 text-[20px] sm:text-[30px] border-b pb-1 border-white">
              {link.label}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MobileNav;
