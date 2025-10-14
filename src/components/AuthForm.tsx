"use client";

import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { CardContent, CardFooter } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useTransition } from "react";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { loginAction } from "@/actions/users";
import { signUpAction } from "@/actions/users";
import Link from "next/link";

// import React from "react";

type Props = { type: "login" | "signUp" };

function AuthForm({ type }: Props) {
  const isLoginForm = type === "login";

  const router = useRouter();
  const { toast } = useToast();

  const [isPending, startTransition] = useTransition();
  const handleSubmit = (formdata: FormData) => {
    startTransition(async () => {
      const email = formdata.get("email") as string;
      const password = formdata.get("password") as string;

      let errorMessage;
      let title;
      let description;

      if (isLoginForm) {
        errorMessage = await loginAction(email, password).errorMessage;
        title = "Logged in";
        description = "You've been successfully logged in";
      } else {
        errorMessage = (await signUpAction(email, password)).errorMessage;
        title = "Signed up";
        description = "Check your email for a confirmation link";
      }

      if (!errorMessage) {
        toast({ title, description, variant: "success" });
        router.replace("/");
      } else {
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }
    });
  };
  return (
    <form action={handleSubmit}>
      <CardContent className="grid w-full items-center gap-4">
        {/* Email */}
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            placeholder="Enter your email."
            type="email"
            required
            disabled={isPending}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            placeholder="Enter your Password."
            type="password"
            required
            disabled={isPending}
          />
        </div>
      </CardContent>

      <CardFooter className="mt-4 flex-col gap-6">
        <Button className="w-full">
          {isPending ? (
            <Loader2 className="animate-spin" />
          ) : isLoginForm ? (
            "Login"
          ) : (
            "Sign Up"
          )}
        </Button>
        <p className="text-xs">
          {isLoginForm
            ? "Don't have an account yet? "
            : "Already have an account? "}
          <Link
            href={isLoginForm ? "/sign-up" : "/login"}
            className={
              '${isPending ? "pointer-events-none opacity-50":""} text-blue-500 underline'
            }
          >
            {isLoginForm ? "Sign Up" : "Login"}
          </Link>
        </p>
      </CardFooter>
    </form>
  );
}
export default AuthForm;
