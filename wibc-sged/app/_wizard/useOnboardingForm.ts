"use client";

import { useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import type { AlternativeContact, OnboardingState } from "./types";

export function useOnboardingForm(
  onboarding: OnboardingState,
  setOnboarding: Dispatch<SetStateAction<OnboardingState>>,
) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onChange = (key: string, value: unknown) => {
    setOnboarding(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: "" }));
    }
  };

  const addAltContact = () => {
    setOnboarding(prev => ({
      ...prev,
      alternativeContacts: [
        ...prev.alternativeContacts,
        { firstName: "", lastName: "", companyName: "", jobTitle: "", email: "" },
      ],
    }));
  };

  const removeAltContact = (index: number) => {
    setOnboarding(prev => ({
      ...prev,
      alternativeContacts: prev.alternativeContacts.filter((_, i) => i !== index),
    }));
  };

  const onAltContactChange = (index: number, key: keyof AlternativeContact, value: string) => {
    setOnboarding(prev => {
      const contacts = [...prev.alternativeContacts];
      contacts[index] = { ...contacts[index], [key]: value };
      return { ...prev, alternativeContacts: contacts };
    });
  };

  const onLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange("logoPreview", reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return {
    errors,
    setErrors,
    onChange,
    addAltContact,
    removeAltContact,
    onAltContactChange,
    onLogoUpload,
  };
}
