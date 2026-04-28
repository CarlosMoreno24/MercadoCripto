import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CryptoDashboard = () => {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = 'eb25daeb-72a3-4275-bc3a-a77d840107de';
  const URL = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest';

  useEffect(() => {
    const fetchCryptos = async () => {
      try {
        const response = await axios.get(URL, {
          headers: {
            'X-CMC_PRO_API_KEY': API_KEY,
            'Accept': 'application/json',
          },
        });

        if (response.data && Array.isArray(response.data.data)) {
          setCryptos(response.data.data.slice(0, 10)); // Muestra las primeras 10 criptos
          setError(null);
        } else {
          setError('Datos inesperados. Verifica tu API plan o respuesta.');
        }
      } catch (err) {
        console.error('Error al obtener criptomonedas:', err);
        setError('Fallo al cargar datos. Revisa tu API key o conexión.');
      } finally {
        setLoading(false);
      }
    };

    fetchCryptos();
    const interval = setInterval(fetchCryptos, 60000); // Actualiza cada 60 segundos
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>Cargando criptomonedas...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="crypto-dashboard" style={{ padding: '1rem' }}>
      <h2>🔍 Seguimiento de Criptomonedas</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Nombre</th>
            <th style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Precio (USD)</th>
            <th style={{ padding: '0.5rem', border: '1px solid #ccc' }}>% Cambio (24h)</th>
            <th style={{ padding: '0.5rem', border: '1px solid #ccc' }}>Volumen (24h)</th>
          </tr>
        </thead>
        <tbody>
          {cryptos.map((coin) => (
            <tr key={coin.id}>
              <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>{coin.name} ({coin.symbol})</td>
              <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>${coin.quote.USD.price.toFixed(2)}</td>
              <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>
                {coin.quote.USD.percent_change_24h.toFixed(2)}%
              </td>
              <td style={{ padding: '0.5rem', border: '1px solid #eee' }}>${coin.quote.USD.volume_24h.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoDashboard;
