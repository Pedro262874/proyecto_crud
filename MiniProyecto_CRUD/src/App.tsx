import { useMemo, useState } from "react";
import datos from "./datos/grupos.json";
import type { Grupo } from "./tipos";
import { Boton, BarraBotones } from "./Botones";
import { Tabla, TablaGrupos } from "./Tabla";
import type { Columna } from "./Tabla";
import { GrupoDetalle, Modal } from "./Modal";
import { GrupoForm } from "./Formulario";
import { GrupoCard } from "./GrupoCard";

const gruposIniciales: Grupo[] = datos.grupos;

interface ResumenEstilo {
  estilo: string;
  total: number;
  activos: number;
}

const COLUMNAS_RESUMEN: Columna<ResumenEstilo>[] = [
  {
    key: "estilo",
    titulo: "Estilo",
    render: (fila) => fila.estilo.toUpperCase(),
  },
  { key: "total", titulo: "Nº grupos" },
  { key: "activos", titulo: "En activo" },
];

export default function App() {
  const [seleccionado, setSeleccionado] = useState<Grupo | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [grupos, setGrupos] = useState<Grupo[]>(gruposIniciales);
  const [formAbierto, setFormAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Grupo | null>(null);
  const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");

  function abrirCrear() {
    setEnEdicion(null);
    setFormAbierto(true);
  }

  function abrirEditar(grupo: Grupo) {
    setEnEdicion(grupo);
    setFormAbierto(true);
  }

  function cerrarForm() {
    setFormAbierto(false);
    setEnEdicion(null);
  }

  function guardarGrupo(datos: Omit<Grupo, "id">) {
    if (enEdicion) {
      const id = enEdicion.id;
      setGrupos((prev) =>
        prev.map((g) => (g.id === id ? { id, ...datos } : g)),
      );
    } else {
      const id =
        grupos.length > 0 ? Math.max(...grupos.map((g) => g.id)) + 1 : 1;
      setGrupos((prev) => [...prev, { id, ...datos }]);
    }
    cerrarForm();
  }

  function borrarGrupo(id: number) {
    setGrupos((prev) => prev.filter((g) => g.id !== id));
  }

  const visibles = useMemo(() => {
    const texto = busqueda.toLowerCase();
    return grupos.filter(
      (g) =>
        g.nombre.toLowerCase().includes(texto) ||
        g.ciudad.toLowerCase().includes(texto) ||
        g.estilo.toLowerCase().includes(texto),
    );
  }, [grupos, busqueda]);

  const resumen = useMemo<ResumenEstilo[]>(() => {
    const porEstilo = new Map<string, Grupo[]>();
    for (const g of grupos) {
      const lista = porEstilo.get(g.estilo) ?? [];
      lista.push(g);
      porEstilo.set(g.estilo, lista);
    }
    return [...porEstilo.entries()].map(([estilo, lista]) => ({
      estilo,
      total: lista.length,
      activos: lista.filter((g) => g.activo).length,
    }));
  }, [grupos]);

  return (
    <main>
      <h1>Grupos de música</h1>

      <section>
        <BarraBotones onAnadir={abrirCrear} />
        <Modal
          abierto={formAbierto}
          titulo={enEdicion ? "Editar grupo" : "Nuevo grupo"}
          onCerrar={cerrarForm}
        >
          <GrupoForm
            key={enEdicion?.id ?? "nuevo"}
            inicial={enEdicion ?? undefined}
            onGuardar={guardarGrupo}
            onCancelar={cerrarForm}
          />
        </Modal>
      </section>

      <section>
        <h2>Grupos</h2>
        <label>
          Buscar:{" "}
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Nombre, ciudad o estilo…"
          />
        </label>{" "}
        <Boton
          variante="ghost"
          tamano="sm"
          onClick={() => setBusqueda("")}
          disabled={busqueda === ""}
        >
          Limpiar
        </Boton>
        <p>
          Mostrando {visibles.length} de {grupos.length} grupos
        </p>
        <p>
          <Boton
            variante="secondary"
            onClick={() => setVista(vista === "tabla" ? "tarjetas" : "tabla")}
          >
            {vista === "tabla" ? "Ver como tarjetas" : "Ver como tabla"}
          </Boton>
        </p>
        {vista === "tabla" ? (
          <TablaGrupos
            grupos={visibles}
            onVerDetalle={setSeleccionado}
            onEditar={abrirEditar}
            onBorrar={borrarGrupo}
          />
        ) : (
          <div>
            {visibles.map((g) => (
              <GrupoCard
                key={g.id}
                grupo={g}
                onVerDetalle={setSeleccionado}
                onEditar={abrirEditar}
                onBorrar={borrarGrupo}
              />
            ))}
          </div>
        )}
      </section>

      {seleccionado && (
        <GrupoDetalle
          grupo={seleccionado}
          onCerrar={() => setSeleccionado(null)}
        />
      )}

      <section>
        <h2>Resumen por estilo</h2>
        <Tabla
          datos={resumen}
          columnas={COLUMNAS_RESUMEN}
          keyExtractor={(fila) => fila.estilo}
        />
      </section>
    </main>
  );
}
