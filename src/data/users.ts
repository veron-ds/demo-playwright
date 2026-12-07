import { env } from '@src/config/env';

export interface Credentials {
  username: string;
  password: string;
}

export const standardUser: Credentials = {
  username: env.standardUser,
  password: env.password,
};

export const lockedUser: Credentials = {
  username: env.lockedUser,
  password: env.password,
};

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string; 
}

export const valid: CheckoutInfo = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '1010',
} 

export const missingPostalCode: CheckoutInfo = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '',
}

