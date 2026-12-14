const apiUrl = 'https://spel-api.onrender.com/api';

//Anropa API med options som argument
async function apiRequest(path, options = {}) {
    console.log(`${apiUrl}/${path}`);
    const response = await fetch(`${apiUrl}/${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })

    if(!response.ok) throw new Error(`Något blev fel. Fel: ${response.status}`) //Felmeddelande om response ej OK

    return response.status === 204 ? null : response.json(); //Returnera json svar, om 204 returnera null
}

export const fetchGames = () => apiRequest('games');
export const createGame = (game) => apiRequest('games', { method: 'POST', body: JSON.stringify(game) });
export const deleteGame = (id) => apiRequest(`games/${id}`, { method: 'DELETE' })