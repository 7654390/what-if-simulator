import type { SimulationInput } from '../../src/types';
import { validateInput } from '../../src/validate';
import { initialInput } from './scenario';

export interface ScenarioPreset {
  id: 'standard' | 'teilzeit' | 'ausland';
  title: string;
  description: string;
  createInput: () => SimulationInput;
}

function validatedInput(input: SimulationInput): SimulationInput {
  const validation = validateInput(input);
  if (!validation.ok) throw new Error(validation.errors.join('\n'));
  return validation.value;
}

function createTeilzeitInput(): SimulationInput {
  const input = initialInput();
  const event = input.events.find((candidate) => candidate.type === 'partTime');
  if (!event || event.type !== 'partTime') throw new Error('Teilzeit-Event fehlt.');
  event.enabled = true;
  event.fromAge = 30;
  event.toAge = 33;
  event.factor = 0.8;
  return validatedInput(input);
}

function createAuslandInput(): SimulationInput {
  const input = initialInput();
  const event = input.events.find((candidate) => candidate.type === 'semesterAbroad');
  if (!event || event.type !== 'semesterAbroad') throw new Error('Auslandssemester-Event fehlt.');
  event.enabled = true;
  return validatedInput(input);
}

export const SCENARIO_PRESETS: readonly ScenarioPreset[] = [
  {
    id: 'standard',
    title: 'Standard',
    description: 'Der unveränderte Standard zum Vergleich.',
    createInput: () => validatedInput(initialInput()),
  },
  {
    id: 'teilzeit',
    title: 'Teilzeit',
    description: 'Von Alter 30 bis 33 mit Faktor 0,8.',
    createInput: createTeilzeitInput,
  },
  {
    id: 'ausland',
    title: 'Auslandssemester',
    description: 'Das vorhandene Auslandssemester aktivieren.',
    createInput: createAuslandInput,
  },
];
