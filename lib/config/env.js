/**
 * Environment variables. Use NEXT_PUBLIC_ for client-exposed values.
 */
const getServerUrl = () => process.env.NEXT_PUBLIC_API_URL ?? "";

export const env = {
  getServerUrl,
  get apiBaseUrl() {
    return getServerUrl();
  },
};
