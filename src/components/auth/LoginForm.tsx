import React, { useState } from "react";
import { InputField } from "../ui/InputField";
import { PrimaryButton } from "../ui/PrimaryButton";

interface LoginFormProps {
  onSubmit: (username: string, password: string) => Promise<void>;
}

export const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(username, password);
  };

  return (
    <form className="music-form" onSubmit={handleSubmit}>
      <InputField
        id="username"
        name="username"
        label="username"
        autoComplete="username"
        required
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <InputField
        id="password"
        name="password"
        type="password"
        label="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <PrimaryButton text="Log in" type="submit" />
    </form>
  );
};
