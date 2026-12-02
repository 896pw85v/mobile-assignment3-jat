import { StyleSheet, Text, TextInput, View } from "react-native";
import type { TextInputProps } from "react-native";

type Props = TextInputProps & {
  label: string;
  // The message zod produced for this field, or undefined when it is fine.
  error?: string;
  // A small grey note under the box — a character count, a format reminder.
  hint?: string;
};

// A label, a box, and room for an error. Ready before class, so the live code
// is only about the form.
const Field = ({ label, error, hint, ...rest }: Props) => {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, error ? styles.inputBad : null]}
        placeholderTextColor="#94A3B8"
        {...rest}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {!error && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
};

export default Field;

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#111827",
  },
  inputBad: {
    borderColor: "#DC2626",
    backgroundColor: "#FEF2F2",
  },
  error: {
    fontSize: 13,
    color: "#DC2626",
  },
  hint: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "right",
  },
});
