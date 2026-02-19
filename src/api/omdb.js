import axios from 'axios';

const API_KEY = 'ca292b2';
const BASE_URL = 'http://www.omdbapi.com/';

const omdbClient = axios.create({
    baseURL: BASE_URL,
});

export const searchMovies = async (query, page = 1) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                s: query,
                apikey: API_KEY,
                page,
                type: 'movie', // Default to movies, but can be flexible
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error searching movies:', error);
        return { Response: 'False', Error: error.message };
    }
};

export const getMovieDetails = async (id) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                i: id,
                apikey: API_KEY,
                plot: 'full',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        return { Response: 'False', Error: error.message };
    }
};

export const getMoviesByCategory = async (category) => {
    // Simulate categories by searching for related keywords
    // OMDb doesn't have categories, so we map "Action" -> search "Action movies" etc.
    // For better results, we might use specific popular terms.
    let query = category;
    if (category === 'Trending') query = '2024'; // Simulate trending with current year
    if (category === 'Top Rated') query = 'Oscar';
    if (category === 'Netflix Original') query = 'Netflix';

    return searchMovies(query);
};
