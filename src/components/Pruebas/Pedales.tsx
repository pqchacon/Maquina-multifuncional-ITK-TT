import Input from "../Input";
import Select from "../Select";
import NavigateSendButton from "../Buttons/NavigateSendButton";
import type { CampoInput, UnidadVelocidad } from "../../types/prueba";

type Props = {
  inputs: Record<CampoInput, string>;
  errors: Record<CampoInput, string>;
  unidad: UnidadVelocidad | null;
  isReady: boolean;
  onFocusInput: (campo: CampoInput) => void;
  onUnidadChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onIniciarPrueba: () => void;
};

// Contenido del card "Parámetros de Prueba" para la prueba General
// (todos los inputs disponibles).
function General({
  inputs,
  errors,
  unidad,
  isReady,
  onFocusInput,
  onUnidadChange,
  onIniciarPrueba,
}: Props) {
  return (
    <>
      <div className="flex items-center gap-20">
        <div className="flex gap-6">
          <Input
            name="velocidadEntrada"
            placeholder={
              unidad === "segundos"
                ? "Tiempo de entrada"
                : "Velocidad de entrada"
            }
            value={inputs.velocidadEntrada}
            decimals={1}
            onFocus={() => onFocusInput("velocidadEntrada")}
            readOnly
            error={errors.velocidadEntrada}
          />

          <Input
            name="velocidadSalida"
            placeholder={
              unidad === "segundos" ? "Tiempo de salida" : "Velocidad de salida"
            }
            value={inputs.velocidadSalida}
            decimals={1}
            onFocus={() => onFocusInput("velocidadSalida")}
            readOnly
            error={errors.velocidadSalida}
          />

          <Select value={unidad ?? ""} onChange={onUnidadChange}>
            <option value="" disabled>
              Seleccionar Unidad
            </option>
            <option value="mm/s">mm/s</option>
            <option value="ciclos/min">ciclos/min</option>
            <option value="segundos">segundos</option>
          </Select>
        </div>
      </div>

      {/* Tiempos de espera opcionales */}
      <div className="flex items-center gap-20">
        <div className="flex gap-6">
          <Input
            name="esperaEntrada"
            placeholder="Espera entrada (s)"
            value={inputs.esperaEntrada}
            decimals={1}
            onFocus={() => onFocusInput("esperaEntrada")}
            readOnly
            error={errors.esperaEntrada}
          />

          <Input
            name="esperaSalida"
            placeholder="Espera salida (s)"
            value={inputs.esperaSalida}
            decimals={1}
            onFocus={() => onFocusInput("esperaSalida")}
            readOnly
            error={errors.esperaSalida}
          />

          <Input
            name="ciclos"
            placeholder="Número de Ciclos"
            value={inputs.ciclos}
            decimals={0}
            onFocus={() => onFocusInput("ciclos")}
            readOnly
            error={errors.ciclos}
          />
        </div>
      </div>

      <div className="flex items-center">
        <div className="flex gap-6"></div>

        <NavigateSendButton
          name="iniciarPrueba"
          disable={!isReady}
          ruta="/configurar-prueba/correr-prueba"
          onClick={onIniciarPrueba}
          dato={inputs.ciclos}
        >
          Iniciar Prueba
        </NavigateSendButton>
      </div>
    </>
  );
}

export default General;
