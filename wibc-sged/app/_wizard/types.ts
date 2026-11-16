export type AlternativeContact = {
  firstName: string;
  lastName: string;
  companyName: string;
  jobTitle: string;
  email: string;
};

export type OnboardingState = {
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  isPrimaryContact: boolean;
  alternativeContacts: AlternativeContact[];
  companyName: string;
  physicalAddress: string;
  industrySector: string;
  description: string;
  totalHeadcount: string;
  totalFte: string;
  workforceFemale: string;
  workforceMale: string;
  workforceNonBinary: string;
  quartileLowerFemale: string;
  quartileLowerMale: string;
  quartileLowerNonBinary: string;
  quartileLowerMiddleFemale: string;
  quartileLowerMiddleMale: string;
  quartileLowerMiddleNonBinary: string;
  quartileUpperMiddleFemale: string;
  quartileUpperMiddleMale: string;
  quartileUpperMiddleNonBinary: string;
  quartileUpperFemale: string;
  quartileUpperMale: string;
  quartileUpperNonBinary: string;
  logoPreview: string;
};

export type PaymentData = {
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
};

export const INITIAL_ONBOARDING: OnboardingState = {
  firstName: "",
  lastName: "",
  jobTitle: "",
  email: "",
  isPrimaryContact: true,
  alternativeContacts: [],
  companyName: "",
  physicalAddress: "",
  industrySector: "",
  description: "",
  totalHeadcount: "",
  totalFte: "",
  workforceFemale: "",
  workforceMale: "",
  workforceNonBinary: "",
  quartileLowerFemale: "",
  quartileLowerMale: "",
  quartileLowerNonBinary: "",
  quartileLowerMiddleFemale: "",
  quartileLowerMiddleMale: "",
  quartileLowerMiddleNonBinary: "",
  quartileUpperMiddleFemale: "",
  quartileUpperMiddleMale: "",
  quartileUpperMiddleNonBinary: "",
  quartileUpperFemale: "",
  quartileUpperMale: "",
  quartileUpperNonBinary: "",
  logoPreview: "",
};

export const INITIAL_PAYMENT: PaymentData = {
  cardName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

export const DRAFT_STORAGE_KEY = "wibc_onboarding_draft";
