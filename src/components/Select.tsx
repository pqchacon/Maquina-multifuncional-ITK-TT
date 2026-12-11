type UnidadVelocidad = "mm/s" | "ciclos/min" | "segundos";
type TipoPrueba = "General" | "Teteras" | "Tostadores" | "Pedales";

type SelectProps = {
  value: UnidadVelocidad | TipoPrueba | "";
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  children: React.ReactNode;
};

function Select({ value, onChange, children }: SelectProps) {
  return (
    <select
      className="select select-ghost w-30"
      value={value}
      onChange={onChange}
    >
      {children}
    </select>
  );
}

export default Select;
