export type TrackingInput = {
  isProduction: boolean;
  gtmId?: string;
  ga4Id?: string;
  clarityId?: string;
  gscVerification?: string;
  directGa4: boolean;
  directClarity: boolean;
};

export type TrackingConfig = {
  gtmId?: string;
  ga4Id?: string;
  clarityId?: string;
  gscVerification?: string;
};

/**
 * Decides what to load. Nothing loads in development or when an ID is missing.
 * The Search Console meta tag is not a script, so it is allowed whenever it is set.
 */
export function resolveTracking(input: TrackingInput): TrackingConfig {
  const config: TrackingConfig = {};
  if (input.gscVerification) config.gscVerification = input.gscVerification;
  if (!input.isProduction) return config;
  if (input.gtmId) config.gtmId = input.gtmId;
  if (input.directGa4 && input.ga4Id) config.ga4Id = input.ga4Id;
  if (input.directClarity && input.clarityId) config.clarityId = input.clarityId;
  return config;
}
