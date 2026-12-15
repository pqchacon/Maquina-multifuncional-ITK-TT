import Input from "../Input";
import NavigateSendButton from "../Buttons/NavigateSendButton";
import type { CampoInput } from "../../types/prueba";

type Props = {
  inputs: Pick<Record<CampoInput, string>, "velocidadEntrada" | "ciclos">;
  errors: Pick<Record<CampoInput, string>, "velocidadEntrada" | "ciclos">;
  isReady: boolean;
  onFocusInput: (campo: CampoInput) => void;
  onIniciarPrueba: () => void;
};

// Prueba de teteras: una sola velocidad (la misma de entrada y de salida),
// siempre en ciclos/min, más el número de ciclos. Sin esperas.
// La velocidad se captura en el campo "velocidadEntrada"; la página la usa
// también como velocidad de salida.
function Teteras({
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
            placeholder="Velocidad (ciclos/min)"
            value={inputs.velocidadEntrada}
            decimals={1}
            onFocus={() => onFocusInput("velocidadEntrada")}
            readOnly
            error={errors.velocidadEntrada}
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

export default Teteras;
