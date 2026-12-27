import { ApiError } from "@/api/client";
import { useAuth } from "@/auth/auth-context";
import { ErrorMessage } from "@/components/error-message";
import { LogoContainer } from "@/components/logo-container";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { TextField } from "@/components/text-field";
import { colors, spacing, typography } from "@/theme/tokens";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

export default function SignIn() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await signIn(email, password);
    } catch (e) {
      if (e instanceof ApiError) {
        if (e.code === "invalid_credentials" || e.code === "validation_error") {
          setErrorMessage("Invalid email or password");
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
      <KeyboardAvoidingView behavior="padding" style={styles.screen}>
        <LogoContainer size="large" />
        <View style={styles.form}>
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
            onSubmitEditing={handleSubmit}
            returnKeyType="go"
          />
          {errorMessage && <ErrorMessage message={errorMessage} />}
          <PrimaryButton
            title="Sign in"
            onPress={handleSubmit}
            isLoading={isSubmitting}
          />
          <Link href="/register" style={styles.link}>
            Create an account
          </Link>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  form: {
    gap: spacing[16],
    paddingBottom: spacing[16],
  },
  link: {
    ...typography.label,
    color: colors.brandText,
    textAlign: "center",
    paddingVertical: spacing[12],
  },
});
