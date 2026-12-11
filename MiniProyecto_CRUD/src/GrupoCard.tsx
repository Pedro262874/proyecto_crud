import type { Grupo } from "./tipos";
import { Boton } from "./Botones";

interface GrupoCardProps {
  grupo: Grupo;
  onVerDetalle: (grupo: Grupo) => void;
  onEditar: (grupo: Grupo) => void;
  onBorrar: (id: number) => void;
}

export function GrupoCard({
  grupo,
  onVerDetalle,
  onEditar,
  onBorrar,
}: GrupoCardProps) {
  return (
    <article>
      <h3>{grupo.nombre}</h3>
      <p>
        {grupo.ciudad} - {grupo.anioDebut}
      </p>
      <p>{grupo.estilo.toUpperCase()}</p>
      <p>{grupo.activo ? "En activo" : "No está en activo"}</p>
      <p>Discos destacados: {grupo.discos.length}</p>
      <Boton
        variante="secondary"
        tamano="sm"
        onClick={() => onVerDetalle(grupo)}
      >
        Ver detalle
      </Boton>{" "}
      <Boton variante="primary" tamano="sm" onClick={() => onEditar(grupo)}>
        Editar
      </Boton>{" "}
      <Boton variante="danger" tamano="sm" onClick={() => onBorrar(grupo.id)}>
        Borrar grupo
      </Boton>
    </article>
  );
}
