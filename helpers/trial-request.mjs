const trialPrefix = '3-month free trial request (MiniHotel/Mews; subject to compatibility check).';
export const trialMessageLimit = 1000 - trialPrefix.length - 2;

export function requestMessage(message, trial) {
  return trial ? trialPrefix + (message ? `\n\n${message}` : '') : message;
}
