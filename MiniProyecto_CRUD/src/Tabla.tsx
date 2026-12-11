import type { ReactNode } from "react";
import type { Grupo } from "./tipos";
import { Boton } from "./Botones";

export interface Columna<T> {
  key: keyof T | string;
  titulo: string;
  render?: (item: T) => ReactNode;
}

interface TablaProps<T> {
  datos: T[];
  columnas: Columna<T>[];
  keyExtractor: (item: T) => string | number;
}

export function Tabla<T extends Record<string, any>>({
  datos,
  columnas,
  keyExtractor,
}: TablaProps<T>) {
  if (datos.length === 0) {
    return <div>No hay datos disponibles</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          {columnas.map((col) => (
            <th key={String(col.key)}>{col.titulo}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {datos.map((item) => (
          <tr key={keyExtractor(item)}>
            {columnas.map((col) => (
              <td key={String(col.key)}>
                {col.render
                  ? col.render(item)
                  : String(item[col.key as keyof T] ?? "—")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface TablaGruposProps {
  grupos: Grupo[];
  onVerDetalle: (grupo: Grupo) => void;
  onEditar: (grupo: Grupo) => void;
  onBorrar: (id: number) => void;
}

export function TablaGrupos({
  grupos,
  onVerDetalle,
  onEditar,
  onBorrar,
}: TablaGruposProps) {
  const columnas: Columna<Grupo>[] = [
    { key: "nombre", titulo: "Grupo" },
    { key: "ciudad", titulo: "Ciudad" },
    { key: "anioDebut", titulo: "Año debut" },
    { key: "estilo", titulo: "Estilo", render: (g) => g.estilo.toUpperCase() },
    {
      key: "activo",
      titulo: "¿En activo?",
      render: (g) => (g.activo ? "Sí" : "No"),
    },
    {
      key: "discos",
      titulo: "Nº discos destacados",
      render: (g) => g.discos.length,
    },
    {
      key: "acciones",
      titulo: "Acciones",
      render: (g) => (
        <Boton
          variante="secondary"
          tamano="sm"
          onClick={(e) => {
            e.stopPropagation();
            onVerDetalle(g);
          }}
        >
          Ver detalle
        </Boton>
      ),
    },
    {
      key: "editar",
      titulo: "",
      render: (g) => (
        <Boton variante="primary" tamano="sm" onClick={() => onEditar(g)}>
          Editar
        </Boton>
      ),
    },
    {
      key: "borrar",
      titulo: "",
      render: (g) => (
        <Boton variante="danger" tamano="sm" onClick={() => onBorrar(g.id)}>
          Borrar grupo
        </Boton>
      ),
    },
  ];

  return (
    <Tabla<Grupo>
      datos={grupos}
      columnas={columnas}
      keyExtractor={(g) => g.id}
    />
  );
}
