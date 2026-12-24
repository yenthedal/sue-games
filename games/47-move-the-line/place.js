/** Where things stand in the model. Shared by the 3D and the flat drawing. */
export const X = (i) => (i - 1.5) * 2.25, Z = (side) => (side - 1.5) * 0.95, Y = (d) => -0.55 - d * 0.72, FLOOR = -3.25;
export const COL = { water: '#3f7ea6', gas: '#e0a526', phone: '#5b9a6b', power: '#6b5648', old: '#8a9494', line: '#d9492c' }, R = { water: 0.2, gas: 0.15, phone: 0.12, power: 0.15, old: 0.17, line: 0.23 };
