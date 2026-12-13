export const contactProjectTypes = [
  'Cocina residencial',
  'Clóset residencial',
  'Mueble de baño',
  'Centro de entretenimiento',
  'Remodelación residencial',
  'Mobiliario comercial o empresarial',
  'Remodelación comercial o empresarial',
  'Panelados, oficinas o áreas corporativas',
  'Otro mueble a medida',
] as const;

export const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];
export const photoByteLimit = 4_000_000;
export const referenceLimit = 3500;

// HTML pattern se aplica al valor completo. La API utiliza los mismos límites.
export const phonePattern = String.raw`(?=(?:\D*\d){7,15}\D*$)[0-9+\s\(\).\x2D]{7,25}`;
export const emailPattern = String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`;
