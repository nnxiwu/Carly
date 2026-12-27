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
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { PASSWORD_MIN_LENGTH } from "@carly/domain";

export default function Register() {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (isSubmitting) return;
    if (password.length < PASSWORD_MIN_LENGTH) {
      setErrorMessage(
        `Enter a valid email and a password of at least ${PASSWORD_MIN_LENGTH} characters`,
      );
      return;
    }
    setIsSubmitting(true);
    try {
      await register(email, password);
    } catch (e) {
      if (e instanceof ApiError) {
        if (e.code === "email_taken") {
          setErrorMessage(e.message);
        } else if (e.code === "validation_error") {
          setErrorMessage(
            `Enter a valid email and a password of at least ${PASSWORD_MIN_LENGTH} characters`,
          );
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
        <LogoContainer size="small" />
        <View style={styles.form}>
          <Text accessibilityRole="header" style={styles.headline}>
            Create an account
          </Text>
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
            hint={`At least ${PASSWORD_MIN_LENGTH} characters`}
          />
          {errorMessage && <ErrorMessage message={errorMessage} />}
          <PrimaryButton
            title="Register"
            onPress={handleSubmit}
            isLoading={isSubmitting}
          />
          <Link href="/sign-in" style={styles.link}>
            <Text style={styles.linkHint}>Already have an account? </Text>
            Sign in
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
  headline: {
    ...typography.headline,
    color: colors.brandText,
  },
  linkHint: {
    ...typography.caption,
    color: colors.textMuted,
  },
  link: {
    ...typography.label,
    color: colors.brandText,
    textAlign: "center",
    paddingVertical: spacing[12],
  },
});
