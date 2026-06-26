import { createRoot } from 'react-dom/client'
import AppRoute from './app/AppRoute.tsx'
import {MantineProvider} from "@mantine/core";
import '@mantine/core/styles.css';

createRoot(document.getElementById('root')!).render(
    <>
        <MantineProvider>
            <AppRoute />
        </MantineProvider>
    </>
)
