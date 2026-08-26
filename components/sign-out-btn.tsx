"use client"

import { signOut } from "@/lib/auth/auth-client"
import { DropdownMenuItem } from "./ui/dropdown-menu"
import { useRouter } from "next/navigation"

export default function SignOutBtn() {
    const router= useRouter();
    return (
    <DropdownMenuItem onClick = {async() => {
        const result = await signOut();
        if (result){
            router.push("/sign-in");
        } else {
            alert("Error occurred while logging out");
        }
    }
    }>Log Out</DropdownMenuItem>
)}