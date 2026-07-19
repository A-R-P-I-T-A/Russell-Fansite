import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const fetchDriverStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    if (response.data && response.data.success) {
      return response.data.data;
    }
    throw new Error('API response was not successful');
  } catch (error) {
    console.warn('Frontend API request failed. Using client-side local fallback data:', error.message);
    return {
      driverId: 'russell',
      driverNumber: '63',
      code: 'RUS',
      firstName: 'George',
      lastName: 'Russell',
      dateOfBirth: '1998-02-15',
      nationality: 'British',
      team: 'Mercedes-AMG Petronas F1 Team',
      points: '131',
      position: '2',
      wins: '7',
      podiums: '29',
      poles: '12',
      lastRace: {
        raceName: 'British Grand Prix',
        round: '12',
        season: '2026',
        grid: '1',
        position: '1',
        status: 'Finished',
        points: '25'
      }
    };
  }
};
