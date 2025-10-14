import Link from "next/link";
import React from "react";
import Image from "next/image";
import { shadow } from "@/styles/utils";
import { Button } from "./ui/button";
import DarkModeToggle from "./DarkModeToggle";
import LogoutButton from "./LogoutButton";

function Header() {
  const user = true;
  return (
    // Header component that contains the logo and links to other pages
    <header
      className="bg-popover relative flex h-24 w-full items-center justify-between px-3 sm:px-8"
      style={{ boxShadow: shadow }}
    >
      {/* Link that takes you back to the HomePage */}
      <Link className="flex items-end gap-2" href="/">
        {/* Our Logo */}
        <Image
          src={"/goatius.png"}
          height={60}
          width={60}
          alt={"Logo"}
          className="rounded-full"
          priority
        />

        {/* Name: Study-Sense... what I like it. */}
        <h1 className="text-2x flex flex-col pb-4 leading-6 font-semibold">
          STUDY<span>SENSE</span>
        </h1>
      </Link>

      {/* Log-in and Sign-up buttons  */}
      <div className="flex gap-4">
        {user ? (
          <LogoutButton />
        ) : (
          <>
            <Button asChild>
              <Link href="/sign-up" className="hidden sm:block">
                Sign Up
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">Login</Link>
            </Button>
          </>
        )}
        <DarkModeToggle />
      </div>
    </header>
  );
}

export default Header;
