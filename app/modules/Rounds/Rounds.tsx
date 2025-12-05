import { Button, Flex, Layout, Spin, Typography } from "antd";
import { Header } from "antd/es/layout/layout";
import { useRounds } from "~/hooks/useRounds";
import { useUser } from "~/hooks/useUser";
import { UserRole } from "~/types/apiTypes";
import { RoundItem } from "~/components/RoundItem/RoundItem";
import { useMutation } from "@tanstack/react-query";
import { api } from "~/api";
import { queryClient } from "~/constants/queryClient";

export default function Rounds() {
  const {data: user, isFetching: isLoadingUser} = useUser();
  const { data: rounds, isFetching: isLoadingRounds } = useRounds();
  const {mutate, isPending} = useMutation({
    mutationFn: api.rounds.create,
    onSuccess: () => queryClient.invalidateQueries({queryKey: ['rounds']})
  })

  const isLoading = isLoadingUser || isLoadingRounds;

  return (
    <Layout>
    <Header style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center'}}>
      <Flex flex={1} align="center" justify="center">
        <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>Rounds List</Typography.Title>
      </Flex>
      <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>{user?.username}</Typography.Title>
    </Header>
      <Flex vertical gap='middle' style={{ padding: 24 }}>
      {isLoading ? (
        <Spin />
      ) : (
        <Flex vertical gap={'middle'}>
          {user?.role === UserRole.ADMIN && (
            <Button 
              onClick={() => mutate()}
              loading={isPending}
              style={{alignSelf: 'start'}}
            >
              Create round
              </Button>
          )}
          {rounds?.data.map(item => (
          <RoundItem key={item.id} round={item} />
        ))}
        </Flex>
      )}
      </Flex>
  </Layout>
  )
}