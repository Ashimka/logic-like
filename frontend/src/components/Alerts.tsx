type AlertsProps = {
  error: string | null;
  info: string | null;
};

export function Alerts({ error, info }: AlertsProps) {
  return (
    <>
      {error && <div className="alert error">{error}</div>}
      {info && <div className="alert success">{info}</div>}
    </>
  );
}
