
import { useEffect } from 'react';
import axios from 'axios';

function App() {

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://qh-api.corp.hertshtengroup.com/api/v2/ohlc', {
          params: {
            products: 'BTCUSD', // Example product code
            timeIntervals: '1H' // Example interval
          },
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`
          }
        });
        console.log("response", response);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>API Fetchessssr</h1>
      <p>Check the console for the API response.</p>
    </div>
  );
}

export default App;

