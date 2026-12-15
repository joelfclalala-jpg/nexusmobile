
function Inicio({ cambiarSeccion }) {
  return (
    <section className="inicio-hero">
      <div className="inicio-contenido">
        <span className="inicio-etiqueta">
          ✦ BIENVENIDO A NEXUS MOBILE
        </span>

        <h1>
          Conecta con
          <br />
          el <span>futuro</span>
        </h1>

        <div className="inicio-linea"></div>

        <p>
          Descubre los smartphones más innovadores,
          accesorios exclusivos y tecnología de última
          generación en un solo lugar.
        </p>

        <button
          className="inicio-boton"
          onClick={() => cambiarSeccion("servicios-productos")}
        >
          DESCUBRIR PRODUCTOS
          <span> → </span>
        </button>

        <div className="inicio-beneficios">
          <div>
            <strong>01</strong>
            <span>Smartphones</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Accesorios</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Innovación</span>
          </div>
        </div>
      </div>

      <div className="inicio-visual">
        <div className="inicio-circulo">
          <div className="inicio-circulo-interior">
            <span className="inicio-icono">✦</span>
            <span className="inicio-texto-visual">
              NEXUS
            </span>
            <span className="inicio-subtexto-visual">
              MOBILE STORE
            </span>
          </div>
        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-uno">
          <span>✦</span> NUEVA GENERACIÓN
        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-dos">
          <span>⚡</span> TECNOLOGÍA PREMIUM
        </div>
      </div>
    </section>
  );
}

export default Inicio;
