import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primary" | "secondary" | "danger" | "exito" | "ghost";
type Tamano = "sm" | "md" | "lg";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante;
  tamano?: Tamano;
  icono?: ReactNode;
  cargando?: boolean;
}

const VARIANTES: Record<Variante, string> = {
  primary: "boton-primary",
  secondary: "boton-secondary",
  danger: "boton-danger",
  exito: "boton-exito",
  ghost: "boton-ghost",
};

const TAMANOS: Record<Tamano, string> = {
  sm: "boton-sm",
  md: "boton-md",
  lg: "boton-lg",
};

export function Boton({
  children,
  variante = "primary",
  tamano = "md",
  icono,
  cargando = false,
  disabled,
  type = "button",
  className,
  ...props
}: BotonProps) {
  return (
    <button
      type={type}
      className={`${VARIANTES[variante]} ${TAMANOS[tamano]} ${className ?? ""}`}
      disabled={disabled || cargando}
      {...props}
    >
      {cargando ? "Cargando… " : icono}
      {children}
    </button>
  );
}

interface BarraBotonesProps {
  onAnadir: () => void;
}

export function BarraBotones({ onAnadir }: BarraBotonesProps) {
  return (
    <div>
      <Boton variante="primary" onClick={onAnadir}>
        Añadir grupo
      </Boton>
    </div>
  );
}
