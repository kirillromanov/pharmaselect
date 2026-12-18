/**
 * Per-country switch for the professional (healthcare professional) gate.
 * Later phases read this before showing professional product content.
 * An empty map means the gate is not enabled for any country in this phase.
 */
export const hcpGateEnabledByCountry: Readonly<Record<string, boolean>> = {};
