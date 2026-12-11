import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Grupo } from "./tipos";
import { Boton } from "./Botones";

interface GrupoFormProps {
  inicial?: Partial<Grupo>;
  onCancelar: () => void;
  onGuardar: (datos: Omit<Grupo, "id">) => void;
}

type GrupoFormValores = {
  nombre: string;
  ciudad: string;
  anioDebut: string;
  estilo: string;
  activo: boolean;
  discos: string;
  notas: string;
};

const ESTILOS = ["rock", "rock urbano", "punk rock", "heavy", "rumba", "pop"];

type ErroresForm = Partial<Record<keyof GrupoFormValores, string>>;

const VACIO: GrupoFormValores = {
  nombre: "",
  ciudad: "",
  anioDebut: "",
  estilo: "",
  activo: true,
  discos: "",
  notas: "",
};

export function GrupoForm({
  inicial = {},
  onGuardar,
  onCancelar,
}: GrupoFormProps) {
  const [valores, setValores] = useState<GrupoFormValores>(() => ({
    nombre: inicial.nombre ?? "",
    ciudad: inicial.ciudad ?? "",
    anioDebut: String(inicial.anioDebut ?? ""),
    estilo: inicial.estilo ?? "",
    activo: inicial.activo ?? true,
    discos: (inicial.discos ?? []).join(", "),
    notas: inicial.notas ?? "",
  }));
  const [errores, setErrores] = useState<ErroresForm>({});

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  }

  function handleActivo(e: ChangeEvent<HTMLInputElement>) {
    setValores((v) => ({ ...v, activo: e.target.checked }));
  }

  function validar(v: GrupoFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!v.ciudad.trim()) nuevosErrores.ciudad = "La ciudad es obligatoria";
    const anio = Number(v.anioDebut);
    if (!v.anioDebut.trim() || Number.isNaN(anio) || anio < 1950)
      nuevosErrores.anioDebut = "Año no válido (desde 1950)";
    if (!v.estilo.trim()) nuevosErrores.estilo = "No has seleccionado estilo";
    return nuevosErrores;
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    onGuardar({
      nombre: valores.nombre.trim(),
      ciudad: valores.ciudad.trim(),
      anioDebut: Number.parseInt(valores.anioDebut, 10),
      estilo: valores.estilo,
      activo: valores.activo,
      discos: valores.discos
        .split(",")
        .map((d) => d.trim())
        .filter((d) => d !== ""),
      notas: valores.notas.trim(),
    });

    setValores(VACIO);
    setErrores({});
  }

  return (
    <form onSubmit={enviar}>
      <p>
        <label>
          Nombre:{" "}
          <input name="nombre" value={valores.nombre} onChange={handleChange} />
        </label>
      </p>
      {errores.nombre && <p>{errores.nombre}</p>}
      <p>
        <label>
          Ciudad:{" "}
          <input name="ciudad" value={valores.ciudad} onChange={handleChange} />
        </label>
      </p>
      {errores.ciudad && <p>{errores.ciudad}</p>}
      <p>
        <label>
          Año del primer disco:{" "}
          <input
            name="anioDebut"
            type="number"
            value={valores.anioDebut}
            onChange={handleChange}
          />
        </label>
      </p>
      {errores.anioDebut && <p>{errores.anioDebut}</p>}
      <p>
        <label>
          Estilo:{" "}
          <select name="estilo" value={valores.estilo} onChange={handleChange}>
            <option value="">Selecciona un estilo...</option>
            {ESTILOS.map((est) => (
              <option key={est} value={est}>
                {est.toUpperCase()}
              </option>
            ))}
          </select>
        </label>
      </p>
      {errores.estilo && <p>{errores.estilo}</p>}
      <p>
        <label>
          <input
            type="checkbox"
            checked={valores.activo}
            onChange={handleActivo}
          />{" "}
          Sigue en activo
        </label>
      </p>
      <p>
        <label>
          Discos destacados (separados por comas):{" "}
          <input name="discos" value={valores.discos} onChange={handleChange} />
        </label>
      </p>
      <p>
        <label>
          Notas:
          <br />
          <textarea
            name="notas"
            value={valores.notas}
            onChange={handleChange}
          />
        </label>
      </p>
      <Boton type="submit" variante="exito">
        Guardar
      </Boton>{" "}
      <Boton type="button" variante="secondary" onClick={onCancelar}>
        Cancelar
      </Boton>
    </form>
  );
}
