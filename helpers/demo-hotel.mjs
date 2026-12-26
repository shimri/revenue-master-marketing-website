/** The demo hotel opens inside the app, on the first screen after a visitor creates an account. */
export function demoHotelUrl(appUrl) {
  return `${appUrl.replace(/\/+$/, '')}/auth/sign-up`;
}
