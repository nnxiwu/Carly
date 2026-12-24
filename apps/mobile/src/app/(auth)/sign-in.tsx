import { ApiError } from "@/api/client";
import { useAuth } from "@/auth/auth-context";
import { ErrorMessage } from "@/components/error-message";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { TextField } from "@/components/text-field";
import { Link } from "expo-router";
import { useState } from "react";

export default function SignIn() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      await signIn(email, password);
    } catch (e) {
      if (e instanceof ApiError) {
        if (e.code === "invalid_credentials") {
          setErrorMessage(e.message);
        } else if (e.code === "network_error") {
          setErrorMessage("Cannot reach the server");
        } else {
          setErrorMessage("Something went wrong");
        }
      } else {
        setErrorMessage("Something went wrong");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScreenContainer>
      <TextField
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        label="Email"
      />
      <TextField
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        label="Password"
      />
      <PrimaryButton
        title="Sign in"
        onPress={handleSubmit}
        isLoading={isSubmitting}
      />
      {errorMessage && <ErrorMessage message={errorMessage} />}
      <Link href="/register">Create an account</Link>
    </ScreenContainer>
  );
}
