import { SCENARIO_PRESETS, type ScenarioPreset } from './presets';

export function ScenarioPresets({ onSelect }: { onSelect: (preset: ScenarioPreset) => void }) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
      <h2 className="text-sm font-semibold text-[var(--text-primary)]">Szenario-Vorlagen</h2>
      <div className="mt-2 grid gap-2">
        {SCENARIO_PRESETS.map((preset) => (
          <button key={preset.id} type="button" onClick={() => onSelect(preset)}
            className="rounded-lg border border-[var(--border)] px-3 py-2 text-left transition-colors hover:border-[var(--fan)]">
            <span className="block text-sm font-medium text-[var(--text-primary)]">{preset.title}</span>
            <span className="mt-0.5 block text-xs text-[var(--text-muted)]">{preset.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
