import { useCallback, useEffect, useRef, useState } from "react";
import {
  useStoreSelector,
  useToast,
  useUserData,
} from "@sharkord/plugin-sdk/client";
import { Group, Separator, SettingsSection, Switch } from "@sharkord/ui";
import {
  resolvePreferences,
  type TChristmasContract,
  type TChristmasPreferences,
} from "./settings";

type TLabels = {
  title: string;
  description: string;
  enabledLabel: string;
  enabledDesc: string;
  hatsLabel: string;
  hatsDesc: string;
  snowLabel: string;
  snowDesc: string;
  frostLabel: string;
  frostDesc: string;
  garlandLabel: string;
  garlandDesc: string;
  saveError: string;
};

const RU_LABELS: TLabels = {
  title: "Новогодние украшения",
  description:
    "Эти настройки применяются только для вашего аккаунта и сохраняются на сервере.",
  enabledLabel: "Все новогодние украшения",
  enabledDesc:
    "Включает или полностью отключает все праздничные эффекты плагина. Индивидуальные переключатели ниже сохранятся.",
  hatsLabel: "Шапки Санты",
  hatsDesc:
    "Показывать новогодние шапки на аватарах в списке участников и голосовых карточках.",
  snowLabel: "Снег",
  snowDesc: "Падающие снежинки поверх интерфейса.",
  frostLabel: "Морозные разводы",
  frostDesc: "Иней и кристаллические узоры по краям и углам окна.",
  garlandLabel: "Гирлянда",
  garlandDesc: "Праздничная гирлянда с мерцающими огоньками в верхней части экрана.",
  saveError: "Не удалось сохранить настройки украшений.",
};

const EN_LABELS: TLabels = {
  title: "Christmas Decorations",
  description:
    "These settings apply only to your account and are saved on the server.",
  enabledLabel: "All Christmas decorations",
  enabledDesc:
    "Enable or disable all festive effects at once. Your individual choices below are preserved.",
  hatsLabel: "Santa hats",
  hatsDesc:
    "Show Santa hats on avatars in the member list and voice cards.",
  snowLabel: "Snow",
  snowDesc: "Falling snowflakes over the interface.",
  frostLabel: "Frost pattern",
  frostDesc: "Frost glow and crystal patterns around the window edges and corners.",
  garlandLabel: "Garland",
  garlandDesc: "Festive twinkling string lights along the top of the screen.",
  saveError: "Failed to save decoration settings.",
};

function ChristmasSettings() {
  const { data, loading, save } = useUserData<TChristmasContract>();
  const toast = useToast();
  const language = useStoreSelector((state) => state.language);
  const labels = language?.startsWith("ru") ? RU_LABELS : EN_LABELS;

  const resolved = resolvePreferences(data);
  const [optimistic, setOptimistic] = useState<TChristmasPreferences | null>(
    null,
  );
  const latestRef = useRef<TChristmasPreferences>(resolved);
  const lastSavedRef = useRef<TChristmasPreferences>(resolved);
  const saveChainRef = useRef<Promise<void>>(Promise.resolve());
  const pendingCountRef = useRef(0);
  const lastFailedRef = useRef(false);

  useEffect(() => {
    lastSavedRef.current = resolved;

    if (pendingCountRef.current === 0) {
      latestRef.current = resolved;
      setOptimistic(null);
    }
  }, [
    resolved.enabled,
    resolved.hats,
    resolved.snow,
    resolved.frost,
    resolved.garland,
  ]);

  const current = optimistic ?? resolved;

  const updatePreference = useCallback(
    (key: keyof TChristmasPreferences, value: boolean) => {
      if (loading) return;

      const next: TChristmasPreferences = {
        ...latestRef.current,
        [key]: value,
      };

      latestRef.current = next;
      setOptimistic(next);
      pendingCountRef.current += 1;

      saveChainRef.current = saveChainRef.current
        .then(async () => {
          try {
            await save(next);
            lastSavedRef.current = next;
            lastFailedRef.current = false;
          } catch {
            lastFailedRef.current = true;
            toast.error(labels.saveError);
          }
        })
        .finally(() => {
          pendingCountRef.current -= 1;

          if (pendingCountRef.current === 0) {
            if (lastFailedRef.current) {
              latestRef.current = lastSavedRef.current;
              lastFailedRef.current = false;
            }
            setOptimistic(null);
          }
        });
    },
    [loading, save, toast, labels.saveError],
  );

  const controlsDisabled = loading || !current.enabled;

  return (
    <SettingsSection title={labels.title} description={labels.description}>
      <Group label={labels.enabledLabel} description={labels.enabledDesc}>
        <Switch
          checked={current.enabled}
          disabled={loading}
          onCheckedChange={(checked) => updatePreference("enabled", checked)}
        />
      </Group>

      <Separator />

      <div className={controlsDisabled && !loading ? "space-y-4 opacity-60" : "space-y-4"}>
        <Group label={labels.hatsLabel} description={labels.hatsDesc}>
          <Switch
            checked={current.hats}
            disabled={controlsDisabled}
            onCheckedChange={(checked) => updatePreference("hats", checked)}
          />
        </Group>

        <Group label={labels.snowLabel} description={labels.snowDesc}>
          <Switch
            checked={current.snow}
            disabled={controlsDisabled}
            onCheckedChange={(checked) => updatePreference("snow", checked)}
          />
        </Group>

        <Group label={labels.frostLabel} description={labels.frostDesc}>
          <Switch
            checked={current.frost}
            disabled={controlsDisabled}
            onCheckedChange={(checked) => updatePreference("frost", checked)}
          />
        </Group>

        <Group label={labels.garlandLabel} description={labels.garlandDesc}>
          <Switch
            checked={current.garland}
            disabled={controlsDisabled}
            onCheckedChange={(checked) => updatePreference("garland", checked)}
          />
        </Group>
      </div>
    </SettingsSection>
  );
}

export { ChristmasSettings };
