const apiUrl = 'https://spel-api.onrender.com/api';

//Anropa API med sökväg och options som argument
async function apiRequest(path, options = {}) {
    const response = await fetch(`${apiUrl}/${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })

    if (!response.ok) throw new Error(`Något blev fel. Fel: ${response.status}`) //Felmeddelande om response ej OK

    return response.status === 204 ? null : response.json(); //Returnera json svar, om 204 returnera null
}

export const fetchGames = () => apiRequest('games'); //Hämta alla spel från API
export const createGame = (game) => apiRequest('games', { method: 'POST', body: JSON.stringify(game) }); //Lägg till spel i API
export const deleteGame = (id) => apiRequest(`games/${id}`, { method: 'DELETE' }) //Radera spel i API