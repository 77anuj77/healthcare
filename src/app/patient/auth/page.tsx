"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export default function PatientAuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setMessage("Configure Supabase keys to enable authentication.");
      setLoading(false);
      return;
    }

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setMessage(error ? error.message : "Patient login successful.");
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });
      setMessage(error ? error.message : "Patient account created.");
    }
    setLoading(false);
  }

  return (
    <Card className="mx-auto w-full max-w-xl">
      <h1 className="text-2xl font-bold">Patient Access</h1>
      <p className="mt-2 text-sm text-muted">
        Login to manage health history and appointments.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant={mode === "login" ? "primary" : "secondary"}
          onClick={() => setMode("login")}
        >
          Login
        </Button>
        <Button
          variant={mode === "signup" ? "primary" : "secondary"}
          onClick={() => setMode("signup")}
        >
          Sign Up
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full rounded-xl border border-sky-200 bg-white px-3"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">Password</span>
          <input
            required
            minLength={6}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 w-full rounded-xl border border-sky-200 bg-white px-3"
          />
        </label>

        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
        </Button>
      </form>

      {message ? (
        <p className="mt-3 rounded-lg bg-sky-50 px-3 py-2 text-sm">{message}</p>
      ) : null}
    </Card>
  );
}
