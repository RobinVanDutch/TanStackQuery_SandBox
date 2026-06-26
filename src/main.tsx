import { createRoot } from 'react-dom/client'
import AppRoute from './app/AppRoute.tsx'
import {MantineProvider} from "@mantine/core";
import '@mantine/core/styles.css';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            gcTime: 1000 * 60 * 5,
            staleTime: 1000 * 60 * 3,
        }
    }
});

createRoot(document.getElementById('root')!).render(
    <>

            <MantineProvider>
                <QueryClientProvider client={queryClient}>
                    <ReactQueryDevtools initialIsOpen={false} />
                    <AppRoute />
                </QueryClientProvider>
            </MantineProvider>

    </>
)
