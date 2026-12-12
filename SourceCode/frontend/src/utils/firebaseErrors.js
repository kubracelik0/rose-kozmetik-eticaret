// Friendly messages for common Firebase Authentication errors
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in.',
  'auth/invalid-email': 'That email address doesn’t look right.',
  'auth/weak-password': 'Please choose a stronger password (at least 6 characters).',
  'auth/invalid-credential': 'Wrong email or password. New here? Use “Create an account” below first.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase.',
  'auth/missing-password': 'Please enter your password.',
}

export function firebaseError(err) {
  return MESSAGES[err?.code] || null
}
