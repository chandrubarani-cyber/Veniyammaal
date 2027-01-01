export interface AdmissionFormInput {
  studentName: string;
  dateOfBirth: string;
  grade: string;
  parentName: string;
  email: string;
  phone: string;
  address: string;
  previousSchool: string;
}

export type AdmissionFormErrors = Partial<Record<keyof AdmissionFormInput, string>>;

export interface ValidationResult {
  valid: boolean;
  errors: AdmissionFormErrors;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const countDigits = (value: string): number => (value.match(/\d/g) ?? []).length;

const isPastDate = (isoDate: string): boolean => {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() < Date.now();
};

export const validateAdmissionForm = (input: AdmissionFormInput): ValidationResult => {
  const errors: AdmissionFormErrors = {};

  if (!input.studentName.trim()) {
    errors.studentName = 'Student name is required.';
  }
  if (!input.dateOfBirth.trim()) {
    errors.dateOfBirth = 'Date of birth is required.';
  } else if (!isPastDate(input.dateOfBirth)) {
    errors.dateOfBirth = 'Date of birth must be in the past.';
  }
  if (!input.grade.trim()) {
    errors.grade = 'Please select a grade.';
  }
  if (!input.parentName.trim()) {
    errors.parentName = 'Parent/Guardian name is required.';
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (countDigits(input.phone) < 10) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!input.address.trim()) {
    errors.address = 'Address is required.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
};
