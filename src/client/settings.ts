export type TChristmasPreferences = {
  enabled: boolean;
  hats: boolean;
  snow: boolean;
  frost: boolean;
  garland: boolean;
};

export type TChristmasContract = {
  userData: TChristmasPreferences;
};

export const DEFAULT_PREFERENCES: TChristmasPreferences = {
  enabled: true,
  hats: true,
  snow: true,
  frost: true,
  garland: true,
};

export function resolvePreferences(
  raw: Partial<Record<keyof TChristmasPreferences, unknown>> | undefined,
): TChristmasPreferences {
  return {
    enabled:
      typeof raw?.enabled === "boolean"
        ? raw.enabled
        : DEFAULT_PREFERENCES.enabled,
    hats:
      typeof raw?.hats === "boolean" ? raw.hats : DEFAULT_PREFERENCES.hats,
    snow:
      typeof raw?.snow === "boolean" ? raw.snow : DEFAULT_PREFERENCES.snow,
    frost:
      typeof raw?.frost === "boolean" ? raw.frost : DEFAULT_PREFERENCES.frost,
    garland:
      typeof raw?.garland === "boolean"
        ? raw.garland
        : DEFAULT_PREFERENCES.garland,
  };
}
