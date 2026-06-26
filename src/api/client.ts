import axios from "axios";

export const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
});

export const apiPost = {
    getAllPosts: () => api.get('/posts').then(r => r.data),
    getPosts: (limit?: number, page?: number) => api.get('posts', {params: {_limits: limit, _page: page}})
        .then(r => r.data),

}