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

export interface EmpDetails {
  firstName: string;
  lastName: string;
}

// this generate unique value inside createUniqueEmployee
const FIRST_NAMES = ['Ben', 'Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan'];
const LAST_NAMES = ['Love', 'Smith', 'Chen', 'Patel', 'Rivera', 'Kim'];

export function createUniqueEmployee(): EmpDetails {
  const randomSuffix = Math.random().toString(36).substring(2, 6);
  const firstName = `${FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]}_${randomSuffix}`;
  const lastName = `${LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]}_${randomSuffix}`;

  return {
    firstName,
    lastName,
  };
}