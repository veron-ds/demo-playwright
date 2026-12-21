import dotenv from 'dotenv';
dotenv.config();

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  // saucedemo related environment variables
  baseUrl: required('UI_BASE_URL'),
  standardUser: required('STANDARD_USER'),
  lockedUser: required('LOCKED_USER'),
  password: required('SAUCE_PASSWORD'),
  // orangehrm related environment variables
  hrmBaseUrl: required('HRM_BASE_URL'),
  hrmAdminUser: required('HRM_ADMIN_USER'),
  hrmAdminPassword: required('HRM_ADMIN_PASSWORD'),
};