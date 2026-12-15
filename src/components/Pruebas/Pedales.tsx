import Input from "../Input";
import NavigateSendButton from "../Buttons/NavigateSendButton";
import type { CampoInput } from "../../types/prueba";

type Props = {
  inputs: Record<CampoInput, string>;
  errors: Record<CampoInput, string>;
  isReady: boolean;
  onFocusInput: (campo: CampoInput) => void;
  onIniciarPrueba: () => void;
};

// Prueba de pedales: igual que General pero sin selector de unidad.
// Los campos de entrada y salida son siempre el tiempo (en segundos) que
// debe durar cada movimiento.
function Pedales({
  inputs,
  errors,
  isReady,
  onFocusInput,
  onIniciarPrueba,
}: Props) {
  return (
    <>
      <div className="flex items-center gap-20">
        <div className="flex gap-6">
          <Input
            name="velocidadEntrada"
            placeholder="Tiempo de entrada (s)"
            value={inputs.velocidadEntrada}
            decimals={1}
            onFocus={() => onFocusInput("velocidadEntrada")}
            readOnly
            error={errors.velocidadEntrada}
          />

          <Input
            name="velocidadSalida"
            placeholder="Tiempo de salida (s)"
            value={inputs.velocidadSalida}
            decimals={1}
            onFocus={() => onFocusInput("velocidadSalida")}
            readOnly
            error={errors.velocidadSalida}
          />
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

export default Pedales;
