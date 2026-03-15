"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { savePassword } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SetupPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 6) {
      setError("Используйте не менее 6 символов для пароля портала.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Пароли не совпадают.");
      return;
    }

    savePassword(password);
    router.replace("/login");
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="password">
          Создайте пароль
        </label>
        <Input
          id="password"
          type="password"
          placeholder="Минимум 6 символов"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-semibold text-slate-700"
          htmlFor="confirmPassword"
        >
          Подтвердите пароль
        </label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Повторите пароль"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
      </div>
      {error ? (
        <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      ) : null}
      <Button className="w-full" size="lg" type="submit">
        Создать пароль доступа
      </Button>
    </form>
  );
}
