
import { useState } from "react";

function Header({ cambiarSeccion, seccionActiva }) {
  const [administracionAbierta, setAdministracionAbierta] = useState(false);

  const opciones = [
    { id: "inicio", nombre: "Inicio" },
    { id: "servicios-productos", nombre: "Celulares" },
    { id: "marcas", nombre: "Marcas" },
    { id: "accesorios", nombre: "Accesorios" },
    { id: "ofertas", nombre: "Ofertas" },
    { id: "nosotros", nombre: "Nosotros" },
    { id: "contacto", nombre: "Contacto" }
  ];

  const seleccionarSeccion = (id) => {
    cambiarSeccion(id);
    setAdministracionAbierta(false);
  };

  return (
    <header className="encabezado">
      <div className="contenedor-header">

        <div className="logo">
          MOBILE <span>ZONE</span>
          <small>SMARTPHONES & TECHNOLOGY</small>
        </div>

        <nav className="menu">
          {opciones.map((opcion) => (
            <button
              type="button"
              key={opcion.id}
              className={
                seccionActiva === opcion.id ? "menu-activo" : ""
              }
              onClick={() => seleccionarSeccion(opcion.id)}
            >
              {opcion.nombre}
            </button>
          ))}

          <div className="menu-administracion">
            <button
              type="button"
              className={
                ["fabricantes", "articulos"].includes(seccionActiva)
                  ? "menu-activo"
                  : ""
              }
              onClick={() =>
                setAdministracionAbierta(!administracionAbierta)
              }
            >
              Administración
              <span className="flecha-menu">
                {administracionAbierta ? " ▲" : " ▼"}
              </span>
            </button>

            {administracionAbierta && (
              <div className="submenu-administracion">
                <button
                  type="button"
                  onClick={() => seleccionarSeccion("fabricantes")}
                >
                  Marcas y fabricantes
                </button>

                <button
                  type="button"
                  onClick={() => seleccionarSeccion("articulos")}
                >
                  Inventario de celulares
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
