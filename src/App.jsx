import React, { useState, useEffect, useCallback } from "react";
import CurrentResultTab from "./componentes/resultadosPanel";
import HistoryTab from "./componentes/historialTab";
import logo from "./assets/LogoEmpresa.svg";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const App = () => {
  const [activeTab, setActiveTab] = useState("current");
  const [currentFact, setCurrentFact] = useState("");
  const [currentGifUrl, setCurrentGifUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [authToken, setAuthToken] = useState(null);

  const fetchAuthToken = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/token`);
      if (!response.ok) {
        throw new Error(`Error al obtener el token: ${response.status}`);
      }
      const data = await response.json();
      setAuthToken(data.token);
      localStorage.setItem("jwtToken", data.token);
      console.log("Token JWT obtenido exitosamente.");
    } catch (err) {
      console.error("Error al obtener el token JWT:", err);
      setError(
        "No se pudo obtener el token de autenticación. Intenta refrescar."
      );
    }
  }, []);

  const callApiWithAuth = useCallback(
    async (endpoint, method = "GET", body = null) => {
      if (!authToken) {
        await fetchAuthToken();
        if (!authToken) {
          throw new Error("No hay token de autenticación disponible.");
        }
      }

      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`, // ya trae el token :D
      };

      const options = {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
      };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

      if (!response.ok && response.status === 401) {
        console.error(
          "Token no válido o expirado. Intentando re-autenticar..."
        );
        await fetchAuthToken();
        throw new Error("Sesión expirada o no válida. Intenta de nuevo.");
      }

      return response;
    },
    [authToken, fetchAuthToken]
  );

  const fetchNewFactAndGif = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCurrentFact("");
    setCurrentGifUrl("");
    try {
      const response = await callApiWithAuth("/fact");
      const data = await response.json();
      setCurrentFact(data.fact);
      setCurrentGifUrl(data.gifUrl);
    } catch (err) {
      console.error("Error fetching new fact and gif:", err);
      setError(`No se pudo cargar el dato o el GIF: ${err.message}.`);
    } finally {
      setIsLoading(false);
    }
  }, [callApiWithAuth]);
  const refreshOnlyGif = useCallback(async () => {
    if (!currentFact) return;

    setIsLoading(true);
    setError(null);
    setCurrentGifUrl("");
    try {
      const queryWords = currentFact.split(" ").slice(0, 3).join(" ");
      const response = await callApiWithAuth(
        `/gif?query=${encodeURIComponent(queryWords)}`
      );
      const data = await response.json();
      setCurrentGifUrl(data.gifUrl);
    } catch (err) {
      console.error("Error refreshing gif:", err);
      setError(`No se pudo refrescar el GIF: ${err.message}.`);
    } finally {
      setIsLoading(false);
    }
  }, [currentFact, callApiWithAuth]);

  useEffect(() => {
    const storedToken = localStorage.getItem("jwtToken");
    if (storedToken) {
      setAuthToken(storedToken);
      console.log("Token JWT recuperado de localStorage.");
      fetchNewFactAndGif();
    } else {
      fetchAuthToken().then(() => {
        fetchNewFactAndGif();
      });
    }
  }, [fetchAuthToken, fetchNewFactAndGif]);

  return (
    <div className='contenedor-app'>
      <header className='encabezado-app'>
        <div className='contenido-encabezado'>
          <img
            src={logo}
            alt='Logo de la empresa'
            className='logo-encabezado'
          />
          <h1 className='titulo-app'>Prueba Tecnica GIF</h1>
          <p className='subtitulo-app'>Desarrollado por Jesús Toscano</p>
        </div>

        <nav className='navegacion-pestanas'>
          <button
            onClick={() => setActiveTab("current")}
            className={`boton-pestana ${
              activeTab === "current" ? "activo" : "inactivo"
            }`}
          >
            Resultado Actual
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`boton-pestana ${
              activeTab === "history" ? "activo" : "inactivo"
            }`}
          >
            Historial
          </button>
        </nav>
      </header>

      <main className='contenido-principal-app'>
        {activeTab === "current" ? (
          <CurrentResultTab
            fact={currentFact}
            gifUrl={currentGifUrl}
            onRefreshFactAndGif={fetchNewFactAndGif}
            onRefreshGifOnly={refreshOnlyGif}
            isLoading={isLoading}
            error={error}
          />
        ) : (
          <HistoryTab authToken={authToken} callApiWithAuth={callApiWithAuth} />
        )}
      </main>
    </div>
  );
};

export default App;
