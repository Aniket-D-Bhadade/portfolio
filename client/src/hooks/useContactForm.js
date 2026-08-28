import { useState } from 'react';
import { validateContactForm } from '../utils/validators';
import { api } from '../services/api';

export const useContactForm = (onSuccessCallback) => {
  const initialValues = {
    name: '',
    email: '',
    subject: '',
    message: '',
    website_url_hp: '', // Honeypot trap
  };

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear specific field error as user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  const clearStatus = () => {
    setSubmitStatus(null);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    // Prevent double submission
    if (isSubmitting) return;

    // Validate client-side
    const { isValid, errors: validationErrors } = validateContactForm(values);
    if (!isValid) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Please resolve the highlighted form errors before transmitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await api.sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        website_url_hp: values.website_url_hp || undefined,
      });

      setSubmitStatus({
        type: 'success',
        message: response.message || 'Transmission received successfully. I will get back to you shortly!',
      });

      resetForm();

      if (onSuccessCallback) {
        onSuccessCallback(response);
      }
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.message || 'Transmission failed. Please check backend connection or send direct email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleSubmit,
    resetForm,
    clearStatus,
  };
};
