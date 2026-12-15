import { useState } from "react";
import axios from "axios";
import "./RuletaQR.css";
import logoBlanco from "../assets/logo-blanco-sin-fondo.png";

const API_URL =
  import.meta.env.VITE_RULETA_OFFLINE === "true"
    ? `http://${window.location.hostname}:3004`
    : import.meta.env.PROD
      ? "https://back.universidadsiglo21online.com"
      : `http://${window.location.hostname}:3003`;

const ESTUDIOS = ["¡Sí! Completos 🙌", "Sí, pero incompletos 📚", "Aún no 🌱"];
const INTERES = ["¡Sí! 🚀", "Lo estoy evaluando 🤔", "No por el momento 🙂"];
const TIPOS = ["Tecnicatura", "Licenciatura", "Curso corto", "Diplomatura", "Todavía no lo sé"];
const AREAS = [
  "Tecnología",
  "Negocios y Administración",
  "Derecho",
  "Salud y Bienestar",
  "Diseño y Comunicación",
  "Educación",
  "Ambiente y Sustentabilidad",
  "Industria",
  "Otra",
  "Todavía no lo sé",
];
const SIN_INTERES = INTERES[2];
const NO_SE = "Todavía no lo sé";

function OpcionesQR({ titulo, opciones, seleccion, onSelect, multiple = false }) {
  return (
    <fieldset className="qr-segment-question">
      <legend>{titulo}</legend>
      <div className="qr-segment-options">
        {opciones.map((opcion) => {
          const activa = multiple ? seleccion.includes(opcion) : seleccion === opcion;
          return (
            <button key={opcion} type="button" aria-pressed={activa}
              className={activa ? "qr-segment-option selected" : "qr-segment-option"}
              onClick={() => onSelect(opcion)}>
              {opcion}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ParticiparQR() {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    localidad: "",
    estudiosUniversitarios: "",
    interesFormacion: "",
    areasInteres: [],
    tipoFormacion: "",
  });

  const [enviando, setEnviando] = useState(false);
  const [completado, setCompletado] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const seleccionar = (campo, valor) => {
    setForm((prev) => ({
      ...prev,
      [campo]: valor,
      ...(campo === "interesFormacion" && valor === SIN_INTERES
        ? { areasInteres: [], tipoFormacion: "" }
        : {}),
    }));
    setError("");
  };

  const toggleArea = (area) => {
    setForm((prev) => {
      if (area === NO_SE) {
        return { ...prev, areasInteres: prev.areasInteres.includes(area) ? [] : [area] };
      }
      const otras = prev.areasInteres.filter((item) => item !== NO_SE);
      return { ...prev, areasInteres: otras.includes(area)
        ? otras.filter((item) => item !== area)
        : [...otras, area] };
    });
    setError("");
  };

  const requiereDetalle = Boolean(form.interesFormacion) && form.interesFormacion !== SIN_INTERES;

  const handleSubmit = async (event) => {
    event.preventDefault();

    const camposCompletos = ["nombre", "apellido", "correo", "telefono", "localidad",
      "estudiosUniversitarios", "interesFormacion"].every((campo) => form[campo].trim())
      && (!requiereDetalle || (form.areasInteres.length > 0 && form.tipoFormacion));

    if (!camposCompletos) {
      setError("Completá todos los campos.");
      return;
    }

    setEnviando(true);
    setError("");

    try {
      await axios.post(`${API_URL}/ruleta-qr/participar`, form);

      setCompletado(true);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.error ||
          "No pudimos registrar tus datos. Intentá nuevamente.",
      );
    } finally {
      setEnviando(false);
    }
  };

  if (completado) {
    return (
      <div className="qr-mobile-page qr-success-page">
        <div className="qr-mobile-shell">
          <div className="qr-mobile-brand-outside">
            <img src={logoBlanco} alt="Universidad Siglo 21" />
          </div>

          <div className="qr-mobile-card qr-success-card">
            <div className="qr-success-icon">✓</div>

            <div className="qr-mobile-kicker qr-success-kicker">
              REGISTRO COMPLETADO
            </div>

            <h1 className="qr-success-title">¡Listo!</h1>

            <p className="qr-success-name">{form.nombre}</p>

            <p className="qr-success-copy">Ya estás en la fila para jugar.</p>

            <div className="qr-success-status">
              <span className="qr-success-status-dot" />

              <div>
                <strong>Esperá tu turno</strong>

                <p>
                  Tu nombre aparecerá en la pantalla cuando la ruleta esté lista
                  para vos.
                </p>
              </div>
            </div>

            <p className="qr-success-footer">Podés cerrar esta pantalla.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="qr-mobile-page">
      <div className="qr-mobile-shell">
        <div className="qr-mobile-brand-outside">
          <img src={logoBlanco} alt="Universidad Siglo 21" />
        </div>
        <div className="qr-mobile-card">
          <div className="qr-mobile-kicker">RULETA SIGLO 21</div>

          <h1 className="qr-mobile-title">
            ESCANEÁ.
            <br />
            <span>GIRÁ. GANÁ.</span>
          </h1>

          <p className="qr-mobile-description">
            Completá tus datos y quedás en la fila para participar.
          </p>

          <form className="qr-mobile-form" onSubmit={handleSubmit}>
            <label>
              Nombre
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Tu nombre"
                autoComplete="given-name"
              />
            </label>

            <label>
              Apellido
              <input
                type="text"
                name="apellido"
                value={form.apellido}
                onChange={handleChange}
                placeholder="Tu apellido"
                autoComplete="family-name"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                placeholder="nombre@email.com"
                autoComplete="email"
              />
            </label>

            <label>
              Teléfono
              <input
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder="2235501021"
                autoComplete="tel"
                inputMode="numeric"
              />
            </label>

            <label>
              Localidad
              <input
                type="text"
                name="localidad"
                value={form.localidad}
                onChange={handleChange}
                placeholder="Tu localidad"
                autoComplete="address-level2"
              />
            </label>

            <OpcionesQR titulo="¿Tenés estudios universitarios?" opciones={ESTUDIOS}
              seleccion={form.estudiosUniversitarios}
              onSelect={(valor) => seleccionar("estudiosUniversitarios", valor)} />

            <OpcionesQR titulo="¿Te gustaría seguir formándote para crecer profesionalmente?"
              opciones={INTERES} seleccion={form.interesFormacion}
              onSelect={(valor) => seleccionar("interesFormacion", valor)} />

            {requiereDetalle && (
              <>
                <OpcionesQR titulo="De ser así, ¿qué áreas te interesan?" opciones={AREAS}
                  seleccion={form.areasInteres} onSelect={toggleArea} multiple />
                <OpcionesQR titulo="¿Qué tipo de formación te interesa?" opciones={TIPOS}
                  seleccion={form.tipoFormacion}
                  onSelect={(valor) => seleccionar("tipoFormacion", valor)} />
              </>
            )}

            {error && <p className="qr-form-error">{error}</p>}

            <button type="submit" disabled={enviando}>
              {enviando ? "REGISTRANDO..." : "QUIERO PARTICIPAR"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
