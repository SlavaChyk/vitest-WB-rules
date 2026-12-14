import { describe, it, expect } from 'vitest';
import { heatLogic } from '../src/heatHomeLogic.ts';

describe('Проверка логики работы контролов', () => {
  it('Температура ниже порога, обогреватель вык. - включить', () => {
    const res = heatLogic(23, 2, 20, false);
    expect(res).toBe(true);
  });

  it('Температура в допустимых значениях, обогреватель вкл. - оставить вкл.', () => {
    const res = heatLogic(23, 2, 24, true);
    expect(res).toBe(false);
  });
});

describe('Параметризованный тест', () => {
  it.each([
    { temperature: 22, isHeatingOn: false, expected: false },
    { temperature: 22, isHeatingOn: true, expected: true },
  ])(
    'При $temperature °C состояние $isHeatingOn сохраняется',
    ({ temperature, isHeatingOn, expected }) => {
      expect(heatLogic(23, 2, temperature, isHeatingOn)).toBe(expected);
    }
  );
});
