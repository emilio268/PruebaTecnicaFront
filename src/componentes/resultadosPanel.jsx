import React from "react";

const CurrentResultTab = ({
  fact,
  gifUrl,
  onRefreshFactAndGif,
  onRefreshGifOnly,
  isLoading,
  error,
}) => {
  return (
    <div className='caja-contenido-pestana'>
      {isLoading ? (
        <div className='mensaje-carga'>Cargando...</div>
      ) : error ? (
        <div className='mensaje-error'>Error: {error}</div>
      ) : (
        <div className='contenedor-resultado-actual'>
          {gifUrl ? (
            <div className='contenedor-gif'>
              <img src={gifUrl} alt='GIF relacionado' className='imagen-gif' />
            </div>
          ) : (
            <div className='contenedor-gif texto-placeholder-gif'>
              No GIF disponible
            </div>
          )}
          <div className='contenedor-texto-dato'>
            <p className='texto-dato'>"{fact || "Cargando dato de gato..."}"</p>
            <div className='contenedor-botones-accion'>
              <button
                onClick={onRefreshFactAndGif}
                className='boton-accion boton-nuevo-dato'
              >
                Nuevo Dato y GIF
              </button>
              <button
                onClick={onRefreshGifOnly}
                disabled={!fact}
                className='boton-accion boton-refrescar-gif'
              >
                Refrescar solo GIF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrentResultTab;
