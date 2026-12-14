export type UnidadVelocidad = "mm/s" | "ciclos/min" | "segundos";
export type TipoPrueba = "General" | "Teteras" | "Tostadores" | "Pedales";

export type CampoVelocidad = "velocidadEntrada" | "velocidadSalida";
export type CampoInput =
  | "ciclos"
  | CampoVelocidad
  | "esperaEntrada"
  | "esperaSalida";