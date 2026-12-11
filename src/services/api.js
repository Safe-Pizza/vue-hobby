const apiUrl = 'https://spel-api.onrender.com/api/games';

export async function apiRequest(options = {}) {
    const response = await fetch(`${apiUrl}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })

    if(!response.ok) throw new Error(`Något blev fel. Fel: ${response.status}`)

    return response.status === 204 ? null : response.json();

}