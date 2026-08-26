"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function SignIn(){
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
                const result = await signIn.email({
                    email,
                    password,
                });
    
                if (result.error) {
                    setError(result.error.message ?? "Failed to sign in");
                } else {
                    router.push("/dashboard");
                }
            } catch (error: any) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

    return <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white p-4">
        <Card className="flex flex-col justify-center item-center text-center w-full max-w-md">
            <CardHeader className="flex flex-col items-center justify-center text-center">
                <CardTitle className="text-foreground mb-2 text-xl">Sign-In</CardTitle>
                    <CardDescription className="text-muted-foreground mb-2 text-sm">
                        Enter your credentials to access your account and start tracking your job applications. 
                    </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="grid gap-4 mb-4">
                    {error && (
                            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                    <div>
                        <Label className="mb-2">Email</Label>
                        <Input id="email" 
                        type="email" 
                        placeholder="john.doe@example.com" 
                        required
                        value ={email}
                        onChange={(e) => setEmail(e.target.value)}></Input>
                    </div>
                    <div>
                        <Label className="mb-2">Password</Label>
                        <Input id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        value = {password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required></Input>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col justify-center item-center text-center">
                    <div className="flex flex-col justify-center item-center text-center">
                        <Button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign-In"}</Button>
                        <p className="p-2">Already have an account? <Link href="sign-up" className="text-primary">Sign Up</Link></p>
                    </div>
                </CardFooter>
            </form>
        </Card>
    </div>;

};