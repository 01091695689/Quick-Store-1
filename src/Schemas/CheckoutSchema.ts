import * as Yup from 'yup';

export const checkoutSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, 'Name must be at least 3 characters')
    .max(60, 'Name must be at most 60 characters')
    .required('Name is required'),
  email: Yup.string()
    .trim()
    .email('Please enter a valid email address')
    .required('Email is required'),
  phone: Yup.string()
    .trim()
    .matches(/^\d+$/, 'Phone number must contain digits only')
    .required('Phone number is required'),
  address: Yup.string()
    .trim()
    .min(10, 'Address must be at least 10 characters')
    .required('Address is required'),
});