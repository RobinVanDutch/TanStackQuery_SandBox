import {type FC} from 'react';
import {AppShell, Group, Text, UnstyledButton} from "@mantine/core";
import {Link, Outlet} from "react-router-dom";

export const Navigation: FC = () => {
    return (
        <AppShell
            header={{height: 60}}
            padding={'md'}
        >
            <AppShell.Header>
                <Group h={'100%'} px={'md'} justify={'space-between'}>
                    <Text component={Link} to={'/'} c={'dark.9'} fw={700} size={'xl'}>PET TanStack Project + MantineUI Kit</Text>
                    <Group ml="xl" gap={10} visibleFrom="sm">
                        <UnstyledButton
                            component={Link}
                            to={'/post'}
                            fw={500}
                        >
                            Посты
                        </UnstyledButton>
                        <UnstyledButton
                            component={Link}
                            to={'/user'}
                            fw={500}
                        >
                            Пользователь
                        </UnstyledButton>
                    </Group>
                </Group>
            </AppShell.Header>
            <AppShell.Main>
                <Outlet/>
            </AppShell.Main>

        </AppShell>

    );
};