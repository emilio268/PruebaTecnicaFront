import React, { useState, useEffect, useCallback } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const HistorialTab = ({ authToken, callApiWithAuth }) => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async () => {
    if (!authToken) {
      setError("No hay token de autenticación para cargar el historial.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await callApiWithAuth("/history");
      if (!response.ok) {
        throw new Error(`Error HTTP! estado: ${response.status}`);
      }
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      console.error("Error al cargar el historial:", err);
      setError(
        `No se pudo cargar el historial: ${
          err.message || err.toString()
        }. Intenta de nuevo más tarde.`
      );
    } finally {
      setIsLoading(false);
    }
  }, [authToken, callApiWithAuth]);

  useEffect(() => {
    if (authToken) {
      fetchHistory();
    }
  }, [authToken, fetchHistory]);

  return (
    <div className='caja-contenido-pestana'>
      <h2 className='titulo-historial'>Historial de Búsquedas</h2>
      {isLoading ? (
        <div className='mensaje-carga'>Cargando historial...</div>
      ) : error ? (
        <div className='mensaje-error'>Error: {error}</div>
      ) : history.length === 0 ? (
        <div className='mensaje-sin-historial'>
          No hay búsquedas en el historial todavía.
        </div>
      ) : (
        <div className='contenedor-tabla-historial'>
          <table className='tabla-historial'>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Dato Completo</th>
                <th>Palabras Clave</th>
                <th>URL del GIF</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry) => (
                <tr key={entry.idHistorial}>
                  <td>{new Date(entry.fechaBusqueda).toLocaleString()}</td>
                  <td className='celda-dato-completo'>{entry.factCompleto}</td>
                  <td>{entry.queryPalabra}</td>
                  <td className='celda-url-gif'>
                    <a
                      href={entry.gifUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      Ver GIF
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HistorialTab;
