// Utilidades de validación reutilizables

export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePhone = (phone: string): boolean => {
  return /^[\d\s\+\-\(\)]{7,15}$/.test(phone);
};

export const validateCedula = (cedula: string): boolean => {
  const cleaned = cedula.replace(/\s/g, '');
  return /^\d{7,12}$/.test(cleaned);
};

export const sanitizeInput = (input: string, maxLength: number = 500): string => {
  return input.trim().slice(0, maxLength);
};

export const validateAge = (birthDate: string, minAge: number = 5, maxAge: number = 20): boolean => {
  const birth = new Date(birthDate);
  const today = new Date();
  const age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    return age - 1 >= minAge && age - 1 <= maxAge;
  }
  
  return age >= minAge && age <= maxAge;
};

