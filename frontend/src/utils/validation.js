// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (basic)
export const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Required field validation
export const isRequired = (value) => {
  return value && value.toString().trim().length > 0;
};

// Minimum length validation
export const hasMinLength = (value, minLength) => {
  return value && value.toString().length >= minLength;
};

// Maximum length validation
export const hasMaxLength = (value, maxLength) => {
  return value && value.toString().length <= maxLength;
};

// Date validation (not in the past)
export const isValidFutureDate = (date) => {
  if (!date) return false;
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const value = formData[field];
    const rules = validationRules[field];
    
    if (rules.required && !isRequired(value)) {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    } else if (value) {
      if (rules.minLength && !hasMinLength(value, rules.minLength)) {
        errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} must be at least ${rules.minLength} characters`;
      }
      if (rules.maxLength && !hasMaxLength(value, rules.maxLength)) {
        errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} must be no more than ${rules.maxLength} characters`;
      }
      if (rules.email && !isValidEmail(value)) {
        errors[field] = 'Please enter a valid email address';
      }
      if (rules.phone && !isValidPhone(value)) {
        errors[field] = 'Please enter a valid phone number';
      }
      if (rules.futureDate && !isValidFutureDate(value)) {
        errors[field] = 'Date must be in the future';
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}; 