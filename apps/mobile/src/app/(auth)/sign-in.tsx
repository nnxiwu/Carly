import { ApiError } from "@/api/client";
import { useAuth } from "@/auth/auth-context";
import { CarIcon } from "@/components/car-icon";
import { ErrorMessage } from "@/components/error-message";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { TextField } from "@/components/text-field";
import { colors, spacing, typography } from "@/theme/tokens";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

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
      <View style={styles.form}>
        <View style={styles.logo}>
          <CarIcon width={150} color={colors.brandText} />
          <Text accessibilityRole="header" style={styles.headline}>
            Carly
          </Text>
        </View>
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
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[16],
    paddingTop: spacing[32],
  },
  headline: {
    ...typography.headline,
    color: colors.brandText,
  },
  link: {
    ...typography.label,
    color: colors.brandText,
    textAlign: "center",
    paddingVertical: spacing[12],
  },
  logo: {
    gap: spacing[8],
    alignItems: "center",
  },
});
