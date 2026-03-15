"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuthState, setAuthenticated, validatePassword } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getAuthState().hasPassword) {
      router.replace("/setup-password");
    }
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validatePassword(password)) {
      setError("Неверный пароль. Используйте пароль, созданный на этапе настройки.");
      return;
    }

    setAuthenticated();
    router.replace("/dashboard");
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="password">
          Пароль портала
        </label>
        <Input
          id="password"
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      {error ? (
        <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      ) : null}
      <Button className="w-full" size="lg" type="submit">
        Войти в панель
      </Button>
      <p className="text-sm leading-6 text-muted-foreground">
        Пароль еще не создан?{" "}
        <Link className="font-semibold text-primary" href="/setup-password">
          Создать здесь
        </Link>
        .
      </p>
    </form>
  );
}
