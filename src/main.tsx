import { createRoot } from 'react-dom/client'
import AppRoute from './app/AppRoute.tsx'
import {MantineProvider} from "@mantine/core";
import '@mantine/core/styles.css';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";


const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <>

            <MantineProvider>
                <QueryClientProvider client={queryClient}>
                    <AppRoute />
                </QueryClientProvider>
            </MantineProvider>

    </>
)
