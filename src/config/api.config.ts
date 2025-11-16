export const SERVER_URL = import.meta.env.VITE_SERVER_URL;
export const API_URL = `${SERVER_URL}/api`;

export const getCharacters = (page: number, name?: string) => `/character?page=${page}${name ? `&name=${name}` : ""}`;