import { describe, it, expect } from 'vitest';
import { validateAdmissionForm } from './form-validation';

const validInput = {
  studentName: 'Arun Kumar',
  dateOfBirth: '2015-04-10',
  grade: '5',
  parentName: 'Rajesh Kumar',
  email: 'rajesh@example.com',
  phone: '+91 9876543210',
  address: '12 Gandhi Street, Chennai',
  previousSchool: '',
};

describe('validateAdmissionForm', () => {
  it('passes with all valid fields', () => {
    const result = validateAdmissionForm(validInput);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('requires studentName', () => {
    const result = validateAdmissionForm({ ...validInput, studentName: '  ' });
    expect(result.valid).toBe(false);
    expect(result.errors.studentName).toBeDefined();
  });

  it('rejects invalid email formats', () => {
    const result = validateAdmissionForm({ ...validInput, email: 'not-an-email' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  it('rejects phone numbers shorter than 10 digits', () => {
    const result = validateAdmissionForm({ ...validInput, phone: '12345' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toBeDefined();
  });

  it('rejects an empty grade', () => {
    const result = validateAdmissionForm({ ...validInput, grade: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.grade).toBeDefined();
  });

  it('rejects a date of birth in the future', () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    const result = validateAdmissionForm({
      ...validInput,
      dateOfBirth: future.toISOString().slice(0, 10),
    });
    expect(result.valid).toBe(false);
    expect(result.errors.dateOfBirth).toBeDefined();
  });

  it('allows previousSchool to be empty', () => {
    const result = validateAdmissionForm({ ...validInput, previousSchool: '' });
    expect(result.valid).toBe(true);
  });
});
