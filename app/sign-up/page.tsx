"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";

export default function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const result = await signUp.email({
                name,
                email,
                password,
            });

            if (result.error) {
                setError(result.error.message ?? "Failed to sign up");
            } else {
                router.push("/dashboard");
            }
        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white p-4">
            <Card className="flex w-full max-w-md flex-col items-center justify-center text-center">
                <CardHeader className="w-full text-center">
                    <CardTitle className=" mb-2 text-xl">
                        Sign-Up
                    </CardTitle>

                    <CardDescription className=" mb-2 text-sm">
                        Create an account to start tracking your job applications.
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit} className="w-full">
                    <CardContent className="mb-4 grid gap-4">
                        {error && (
                            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        <div>
                            <Label htmlFor="name" className="mb-2">
                                Name
                            </Label>

                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="email" className="mb-2">
                                Email
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="john.doe@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="password" className="mb-2">
                                Password
                            </Label>

                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                minLength={8}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col items-center justify-center text-center">
                        <div className="flex w-full flex-col items-center justify-center text-center">
                            <Button
                                type="submit"
                                className="w-full bg-primary hover:bg-primary/90"
                                disabled={loading}
                            >
                                {loading ? "Creating account..." : "Sign-Up"}
                            </Button>

                            <p className="p-2">
                                Already have an account?{" "}
                                <Link
                                    href="/sign-in"
                                    className="text-primary"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}