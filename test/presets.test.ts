import { describe, expect, it } from 'vitest';
import { SCENARIO_PRESETS, type ScenarioPreset } from '../app/src/presets.js';
import { initialInput } from '../app/src/scenario.js';
import { validateInput } from '../src/validate.js';

function preset(id: ScenarioPreset['id']): ScenarioPreset {
  const found = SCENARIO_PRESETS.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Vorlage fehlt: ${id}`);
  return found;
}

describe('scenario presets', () => {
  it('provides valid inputs for every preset', () => {
    expect(SCENARIO_PRESETS.map((item) => item.id)).toEqual(['standard', 'teilzeit', 'ausland']);
    for (const item of SCENARIO_PRESETS) {
      expect(validateInput(item.createInput()).ok).toBe(true);
    }
  });

  it('creates independent copies on repeated calls', () => {
    const first = SCENARIO_PRESETS.map((item) => item.createInput());
    const second = SCENARIO_PRESETS.map((item) => item.createInput());

    expect(second).toEqual(first);
    for (let index = 0; index < first.length; index++) {
      expect(first[index]).not.toBe(second[index]);
      expect(first[index].phases).not.toBe(second[index].phases);
      expect(first[index].events).not.toBe(second[index].events);
      first[index].start.cash = 99_999;
      first[index].savingsPlan.monthly = 9_999;
      first[index].phases[0].grossMonthly = 1;
      first[index].events[0].enabled = !first[index].events[0].enabled;
    }

    expect(SCENARIO_PRESETS.map((item) => item.createInput())).toEqual(second);
  });

  it('leaves the standard preset unchanged', () => {
    expect(preset('standard').createInput()).toEqual(initialInput());
  });

  it('activates part-time from age 30 to 33 with factor 0.8', () => {
    const input = preset('teilzeit').createInput();
    const event = input.events.find((candidate) => candidate.type === 'partTime');
    expect(event).toMatchObject({ type: 'partTime', id: 'part-time', enabled: true, fromAge: 30, toAge: 33, factor: 0.8 });
    expect(input.events.filter((candidate) => candidate.enabled)).toHaveLength(1);
  });

  it('activates the existing semester abroad event', () => {
    const input = preset('ausland').createInput();
    const event = input.events.find((candidate) => candidate.type === 'semesterAbroad');
    expect(event).toMatchObject({ type: 'semesterAbroad', id: 'abroad', enabled: true });
    expect(input.events.filter((candidate) => candidate.enabled)).toHaveLength(1);
  });
});
