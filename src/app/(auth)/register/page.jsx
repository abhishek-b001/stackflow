"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { IconBrandGithub, IconBrandGoogle } from "@tabler/icons-react";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import { useState } from "react";

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-linear-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-linear-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};

export default function Register() {
  const { login, createAccount } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const firstname = formData.get("firstname");
    const lastname = formData.get("lastname");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!firstname || !lastname || !email || !password) {
      setError("Please fill out all fields");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await createAccount(
        `${firstname} ${lastname}`,
        email.toString(),
        password.toString(),
      );

      if (!response.success) {
        setError(response.error || "Registration Failed");
        return;
      }

      const loginResponse = await login(email.toString(), password.toString());

      if (!loginResponse.success) {
        setError(loginResponse.error || "Login Failed");
        return;
      }
    } catch (error) {
      console.log(error);
      setError(error.message || "Something went wrong");
    } finally {
      setIsLoading(() => false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-none border border-blue-100 bg-white/95 p-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl md:rounded-2xl md:p-8">
      <h2 className="text-2xl font-bold text-slate-900">
        Welcome to Stackflow
      </h2>
      <p className="mt-2 max-w-sm text-sm text-slate-600">
        Signup with stackflow
      </p>

      {error && (
        <p className="mt-8 text-center text-sm text-red-600">{error}</p>
      )}
      <form className="my-8" onSubmit={handleSubmit}>
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-x-2 md:space-y-0">
          <LabelInputContainer>
            <Label htmlFor="firstname">First name</Label>
            <Input
              className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
              id="firstname"
              name="firstname"
              placeholder="Tyler"
              type="text"
            />
          </LabelInputContainer>
          <LabelInputContainer>
            <Label htmlFor="lastname">Last name</Label>
            <Input
              className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
              id="lastname"
              name="lastname"
              placeholder="Durden"
              type="text"
            />
          </LabelInputContainer>
        </div>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input
            className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
            id="email"
            name="email"
            placeholder="projectmayhem@fc.com"
            type="email"
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="password">Password</Label>
          <Input
            className="border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
            id="password"
            name="password"
            placeholder="••••••••"
            type="password"
          />
        </LabelInputContainer>

        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 font-medium text-white shadow-md shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700"
          type="submit"
          disabled={isLoading}
        >
          Sign up &rarr;
          <BottomGradient />
        </button>

        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      </form>
      <p className="mt-2 max-w-sm text-sm text-slate-600 text-center">
        Having account?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-700 hover:underline"
        >
          Login
        </Link>{" "}
        to stackflow
      </p>
    </div>
  );
}
