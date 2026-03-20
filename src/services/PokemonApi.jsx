const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(limit = 20, offset = 0) {
    const res = await fetch(`${BASE_URL}/pokemon/list?limit=${limit}&offset=${offset}`)
    if(!res.ok) throw new Error('Failed to fetch pokemon list')
    return res.json()
}

export async function fetchPokemonById(id) {
    const res = await fetch(`${BASE_URL}/pokemon/${id}`)
    if(!res.ok) throw new Error(`Failed to fetch pokemon with id ${id}`)
    return res.json()
}