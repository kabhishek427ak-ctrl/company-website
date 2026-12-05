"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

function Navbar() {
    return (
        <div>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/team">Team</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/blog">Blog</Link>
            <ThemeToggle />
        </div>
        
    );
}
export default Navbar;