"use client";

import Button from "@/custom_components/Button";

export default function ThemeToggle() {
    function changeTheme() {
        const isDark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
    }

    return (
        <Button color="secondary" onClick={changeTheme}>Dark / Light</Button>
    )
}
