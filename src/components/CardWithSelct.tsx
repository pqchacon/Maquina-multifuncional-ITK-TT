type Props = {
  title?: string;
  select: React.ReactNode;
  children: React.ReactNode;
};

function CardWithSelect({ title, select, children }: Props) {
  return (
    <div className="card bg-primary text-secondary-content w-full max-w-2xl">
      <div className="card-body items-center">
        <div className="flex items-center gap-2">
          {title && <h1 className="card-title">{title}</h1>}
          {select}
        </div>

        <div className="w-full flex flex-col items-center gap-2">
          {children}
        </div>
      </div>
    </div>
  );
}

export default CardWithSelect;
