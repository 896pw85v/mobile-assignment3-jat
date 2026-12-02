// src/screens/ApplicationFormScreen.tsx
import React, { useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  ApplicationFormData,
  applicationSchema,
} from "../applicationSchema";

import { STATUSES } from "../statuses";
import { AppContext } from "./AppProvider";
import { router, useLocalSearchParams } from "expo-router";

export default function ApplicationFormScreen() {
  const { applications, addApplication, updateApplication } = useContext(AppContext)
  const {id} = useLocalSearchParams<{id: string}>();
  const app = applications.find((element) => element.id === id);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    mode: "onChange",
    defaultValues: {
      company: app?.company ?? "",
      jobTitle: app?.jobTitle ?? "",
      location: app?.location ?? "",
      dateApplied: app?.dateApplied ?? "",

      status: app?.status ?? "Applied",

      salaryMin: app?.salaryMin ?? "",
      salaryMax: app?.salaryMax ?? "",

      interviewDate: app?.interviewDate ?? "",
      offerAmount: app?.offerAmount ?? "",

      contactEmail: app?.contactEmail ?? "",
      notes: app?.notes ?? "",
    },
  });

  const status = watch("status");


  const onSubmit = (data: ApplicationFormData) => {
    console.log(data);
    const newApp = { ...data, id: app?.id ?? Date.now().toString()}; 
    if (app) {
      updateApplication(newApp);
      router.back();
    } else {
      addApplication(newApp);
      router.back();
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
    >
      <ScrollView
        contentContainerStyle={styles.container}
      >
        <Text style={styles.title}>
          Job Application
        </Text>

        {/* Company */}

        <Controller
          control={control}
          name="company"
          render={({ field }) => (
            <>
              <Text>Company</Text>

              <TextInput
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {errors.company?.message}
              </Text>
            </>
          )}
        />

        {/* Job Title */}

        <Controller
          control={control}
          name="jobTitle"
          render={({ field }) => (
            <>
              <Text>Job Title</Text>

              <TextInput
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {errors.jobTitle?.message}
              </Text>
            </>
          )}
        />

        {/* Location */}

        <Controller
          control={control}
          name="location"
          render={({ field }) => (
            <>
              <Text>Location</Text>

              <TextInput
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {errors.location?.message}
              </Text>
            </>
          )}
        />

        {/* Date Applied */}

        <Controller
          control={control}
          name="dateApplied"
          render={({ field }) => (
            <>
              <Text>Date Applied</Text>

              <TextInput
                placeholder="YYYY-MM-DD"
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {errors.dateApplied?.message}
              </Text>
            </>
          )}
        />

        {/* Status */}

        <Text>Status</Text>

        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <View style={styles.statusRow}>
              {STATUSES.map((s) => (
                <Pressable
                  key={s}
                  onPress={() =>
                    field.onChange(s)
                  }
                  style={[
                    styles.statusButton,
                    field.value === s &&
                    styles.selectedStatus,
                  ]}
                >
                  <Text>{s}</Text>
                </Pressable>
              ))}
            </View>
          )}
        />

        {/* Salary Min */}

        <Controller
          control={control}
          name="salaryMin"
          render={({ field }) => (
            <>
              <Text>Salary Minimum</Text>

              <TextInput
                keyboardType="numeric"
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />
            </>
          )}
        />

        {/* Salary Max */}

        <Controller
          control={control}
          name="salaryMax"
          render={({ field }) => (
            <>
              <Text>Salary Maximum</Text>

              <TextInput
                keyboardType="numeric"
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />
            </>
          )}
        />

        {/* Interview Date */}

        {status === "Interview" && (
          <Controller
            control={control}
            name="interviewDate"
            render={({ field }) => (
              <>
                <Text>Interview Date</Text>

                <TextInput
                  placeholder="YYYY-MM-DD"
                  style={styles.input}
                  value={field.value}
                  onChangeText={field.onChange}
                />

                <Text style={styles.error}>
                  {
                    errors.interviewDate
                      ?.message
                  }
                </Text>
              </>
            )}
          />
        )}

        {/* Offer Amount */}

        {status === "Offer" && (
          <Controller
            control={control}
            name="offerAmount"
            render={({ field }) => (
              <>
                <Text>Offer Amount</Text>

                <TextInput
                  keyboardType="numeric"
                  style={styles.input}
                  value={field.value}
                  onChangeText={field.onChange}
                />

                <Text style={styles.error}>
                  {
                    errors.offerAmount
                      ?.message
                  }
                </Text>
              </>
            )}
          />
        )}

        {/* Email */}

        <Controller
          control={control}
          name="contactEmail"
          render={({ field }) => (
            <>
              <Text>Contact Email</Text>

              <TextInput
                keyboardType="email-address"
                style={styles.input}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {
                  errors.contactEmail
                    ?.message
                }
              </Text>
            </>
          )}
        />

        {/* Notes */}

        <Controller
          control={control}
          name="notes"
          render={({ field }) => (
            <>
              <Text>Notes</Text>

              <TextInput
                multiline
                numberOfLines={5}
                style={[
                  styles.input,
                  styles.notes,
                ]}
                value={field.value}
                onChangeText={field.onChange}
              />

              <Text style={styles.error}>
                {errors.notes?.message}
              </Text>
            </>
          )}
        />

        <Button
          title="Save Application"
          onPress={() => handleSubmit(onSubmit, (errors) => console.log("Validation failed:", errors))()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },

  notes: {
    minHeight: 120,
    textAlignVertical: "top",
  },

  statusRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },

  statusButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 6,
  },

  selectedStatus: {
    backgroundColor: "#cce5ff",
  },

  error: {
    color: "red",
    marginBottom: 8,
  },
});