export const heatLogic = (
  setpoint: number,
  hysteresis: number,
  temperature: number,
  isHeatingOn: boolean
): boolean => {
  if (temperature <= setpoint - hysteresis) {
    return true;
  } else if (temperature >= setpoint) {
    return false;
  } else {
    return isHeatingOn;
  }
};
