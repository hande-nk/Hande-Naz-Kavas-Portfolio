// Hand measurements from the EE 20 design review, supply at 8.91 V. Probe 1 is the lowest.
// Resistance and current are worked out from the gate voltage and the 10 kΩ pull-down.
export const probes = [
  { led: "Red", color: "#ff4b3e", volts: 3.36, ohms: "16.5", current: "0.34" },
  { led: "Yellow", color: "#ffd23e", volts: 2.7, ohms: "23.0", current: "0.27" },
  { led: "Green", color: "#48d06a", volts: 2.5, ohms: "25.6", current: "0.25" },
  { led: "Blue", color: "#4c7dff", volts: 2.49, ohms: "25.8", current: "0.25" },
  { led: "White", color: "#ffffff", volts: 2.18, ohms: "30.9", current: "0.22" },
];
