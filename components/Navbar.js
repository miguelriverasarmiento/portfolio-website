import React from "react";
import Link from "next/link";
import { FcDownload } from "react-icons/fc";
import { FcMenu } from "react-icons/fc";

const navLinkClass =
  "relative font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-stone-950/80 " +
  "transition-colors duration-200 hover:text-stone-950 " +
  "after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:rounded-full " +
  "after:bg-sky-950 after:transition-all after:duration-300 hover:after:w-full";

const Navbar = ({ toggleSidebar }) => {
  return (
    <div className="bg-stone-500 fixed top-0 w-[100%] z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <div className="font-display text-[21px] font-bold tracking-tight text-stone-950">
          Software <span className="text-sky-950">Dev</span>
        </div>

        <div className="hidden md:flex items-center gap-7">
          <Link href="/Photo" legacyBehavior>
            <a className={navLinkClass}>Start</a>
          </Link>
          <Link href="/About" legacyBehavior>
            <a className={navLinkClass}>About me</a>
          </Link>
          <Link href="/Projects" legacyBehavior>
            <a className={navLinkClass}>Projects</a>
          </Link>
          <Link href="/Contact" legacyBehavior>
            <a className={navLinkClass}>Contact</a>
          </Link>
        </div>
        <a
          href="./Miguel_Rivera_CV_2026-27.pdf"
          className="hidden md:flex border border-stone-700 px-4 py-1 text-stone-950 rounded-[5px] 
                    font-display text-[12px] font-semibold uppercase tracking-[0.12em]
                    items-center gap-2 hover:text-sky-950 hover:border-sky-950 transition duration-200"
        >
          Download CV
          <FcDownload />
        </a>

        <div className="md:hidden text-[24px]" onClick={toggleSidebar}>
          <FcMenu />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
