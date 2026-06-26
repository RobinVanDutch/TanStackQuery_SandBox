import {useQuery} from "@tanstack/react-query";
import {apiPost} from "../api/client.ts";

export const POST_KEY = ['Posts']

type PostQuery = {
    _limit?: number;
    _page?: number;
}
export const usePostsQuery = ({_limit: limit = 10, _page: page = 1}: PostQuery) => {
    return useQuery({
        queryKey: [...POST_KEY, page, limit],
        queryFn: () => apiPost.getPosts(limit, page),
    })
}