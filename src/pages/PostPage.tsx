import {type FC,  useState} from 'react';
import {Button, Group, Loader, Table, Text, Title} from "@mantine/core";
import { useQueryClient} from "@tanstack/react-query";
import {usePostsQuery} from "../hooks/usePostsQuery.ts";

interface Post {
    "userId": number,
    "id": number,
    "title": string;
    "body": string
}

export const PostPage: FC = () => {

    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);

    const {data: posts, isPending} = usePostsQuery({});

    const LoadMore = () => {
        console.log(page)
        setPage(page + 1);
        queryClient.refetchQueries({queryKey: ['Posts']});
    }

    console.log(posts?.length);
    return (
        <>
            <Group style={{flexDirection: 'column'}}>
                <Title component={'h2'}>Страница постов</Title>
                <Table striped highlightOnHover withTableBorder>
                    <Table.Thead>
                        <Table.Th>ID</Table.Th>
                        <Table.Th>Заголовок</Table.Th>
                        <Table.Th>Автор ID</Table.Th>
                        <Table.Th>Действия</Table.Th>
                    </Table.Thead>
                    <Table.Tbody>
                        {posts?.length === 0 ?
                            <Table.Tr>
                                <Table.Td colSpan={4}>
                                    <Text ta={'center'} c={'dimmed'} py={'md'}>
                                        Постов не найдено!
                                    </Text>
                                </Table.Td>
                            </Table.Tr>
                        :
                            posts?.map((el: Post) =>
                            <Table.Tr key={el.id}>
                                <Table.Td><Text>{el.id}</Text></Table.Td>
                                <Table.Td><Text>{el.title}</Text></Table.Td>
                                <Table.Td><Text>{el.userId}</Text></Table.Td>
                                <Table.Td>
                                    <Group gap={5}>
                                        <Button c={'white'} bg={'green.5'}>Открыть</Button>
                                        <Button c={'white'} bg={'red.6'}>Удалить</Button>
                                    </Group>
                                </Table.Td>
                            </Table.Tr>
                            )
                        }
                    </Table.Tbody>
                </Table>
                <Button onClick={LoadMore}>
                    {isPending
                        ? <Loader />
                        : <Text>Загрузить ещё</Text>
                    }
                </Button>
            </Group>

        </>
    );
};