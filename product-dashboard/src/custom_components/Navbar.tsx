"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/custom_components/Button";
import ThemeToggle from "@/custom_components/ThemeToggle";

const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/help", label: "Help" },
    { href: "/rendering", label: "Rendering" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState<boolean>(false);

    return (
        <nav className="border-b border-gray-300 p-4 md:flex md:items-center md:justify-between dark:border-gray-700">
            <div className="flex justify-between md:hidden">
                <Button color="secondary" onClick={() => setOpen(!open)}>Menu</Button>
                <ThemeToggle></ThemeToggle>
            </div>

            <div className={`${open ? "flex" : "hidden"} mt-4 flex-col gap-4 md:mt-0 md:flex md:flex-row`}>
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`hover:underline ${pathname === link.href ? "font-bold text-brand dark:text-blue-400" : ""}`}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            <div className="hidden md:block">
                <ThemeToggle></ThemeToggle>
            </div>
        </nav>
    )
}
