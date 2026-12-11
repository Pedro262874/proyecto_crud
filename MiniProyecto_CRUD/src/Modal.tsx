import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import type { Grupo } from "./tipos";
import { Boton } from "./Botones";

interface ModalProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  children: ReactNode;
}

export function Modal({ children, abierto, onCerrar, titulo }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (abierto && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [abierto]);

  useEffect(() => {
    if (abierto) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const alPulsarEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", alPulsarEscape);
    return () => window.removeEventListener("keydown", alPulsarEscape);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={titulo}
      onCancel={(e) => e.preventDefault()}
    >
      <h2>{titulo}</h2>
      <button type="button" onClick={onCerrar} aria-label="Cerrar">
        ×
      </button>
      {children}
    </dialog>
  );
}

interface GrupoDetalleProps {
  grupo: Grupo;
  onCerrar: () => void;
}

export function GrupoDetalle({ grupo, onCerrar }: GrupoDetalleProps) {
  return (
    <Modal abierto={true} titulo={grupo.nombre} onCerrar={onCerrar}>
      <p>Ciudad: {grupo.ciudad}</p>
      <p>Año del primer disco: {grupo.anioDebut}</p>
      <p>Estilo: {grupo.estilo}</p>
      <p>{grupo.activo ? "Sigue en activo" : "Ya no está en activo"}</p>
      <p>Discos destacados:</p>
      <ul>
        {grupo.discos.map((disco) => (
          <li key={disco}>{disco}</li>
        ))}
      </ul>
      <p>{grupo.notas}</p>
      <Boton variante="ghost" onClick={onCerrar}>
        Volver
      </Boton>
    </Modal>
  );
}
