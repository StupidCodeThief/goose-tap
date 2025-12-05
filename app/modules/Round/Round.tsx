import { Divider, Flex, Layout, Spin, Typography } from "antd";
import { Header } from "antd/es/layout/layout";
import { differenceInMilliseconds, interval, isAfter, isWithinInterval } from "date-fns";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Timer } from "~/components/Timer/Timer";
import { useRound } from "~/hooks/useRound";
import { useUser } from "~/hooks/useUser";
import { RoundStatus } from "~/types/common";
import goosePng from 'public/goose.png';
import { useMutation } from "@tanstack/react-query";
import { api } from "~/api";

const getStatus = (startTime: string, endTime: string) => {
  const isActive = isWithinInterval(new Date(), interval(startTime, endTime));
 
  if (isActive) return RoundStatus.ACTIVE
  const isFinished = isAfter(new Date(), endTime);
  
  return isFinished ? RoundStatus.FINISHED : RoundStatus.COOLDOWN;
};

export default function Round() {
  const { id } = useParams();
  const {data: user, isFetching: isLoadingUser} = useUser();  
  const [status, setStatus] = useState<RoundStatus | undefined>();
  const [score, setScore] = useState(0);
  const { data: round, isFetching: isLoadingRound, refetch } = useRound(
    id, 
    { enabled: !!id && status !== RoundStatus.FINISHED });
  const { mutate } = useMutation({
    mutationFn: (id: string) => api.rounds.tap({ id }),
    onSuccess: (data) => setScore(data.score),
  })
  const isLoading = isLoadingUser || isLoadingRound;
  const { startTime, endTime } = round?.round || {}; 

  const onClick = () => {
    if (!id) return;
    mutate(id);
  };

  useEffect(() => {
    if (!startTime || !endTime) return;
    setStatus(getStatus(startTime, endTime));
  }, [startTime, endTime]);

  useEffect(() => {
    if (!startTime || !endTime) return;
    if (status === RoundStatus.FINISHED) return;
    if (status === RoundStatus.COOLDOWN) {
      const timeDiff = differenceInMilliseconds(startTime, new Date()) 
      setTimeout(() => {
        refetch().then(() => setStatus(RoundStatus.ACTIVE))
      }, timeDiff);
    }
    if (status === RoundStatus.ACTIVE) {
      const timeDiff = differenceInMilliseconds(endTime, new Date()) 
      setTimeout(() => {
        refetch().then(() => setStatus(RoundStatus.FINISHED))
      }, timeDiff);
    } 
  }, [status, startTime, endTime])
  
  return (
    <Layout>
    <Header style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center'}}>
      <Flex flex={1} align="center" justify="center">
        <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>{status}</Typography.Title>
      </Flex>
      <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>{user?.username}</Typography.Title>
    </Header>
      <Flex flex={1} vertical justify="center" align="center" gap='middle' style={{ padding: 24 }}>
      {isLoading ? (
        <Spin />
      ) : (
        <Flex vertical gap={'middle'}>
          <button
            onClick={onClick}
            disabled={status !== RoundStatus.ACTIVE}
          >
            <img src={goosePng} style={{maxHeight: '400px' }}/>
          </button>
          <Flex vertical gap={'small'}>
            {status === RoundStatus.ACTIVE && (
              <>
                <Typography.Text style={{textAlign: 'center'}}>Round active!</Typography.Text>
                <Typography.Text style={{textAlign: 'center'}}>
                  До конца осталось:
                  {' '}
                  <Timer endTime={round?.round.endTime} />
                </Typography.Text>
                <Typography.Text style={{textAlign: 'center'}}>{`Мои очки - ${score}`}</Typography.Text>
              </>
            )}
            {status === RoundStatus.COOLDOWN && (
              <>
                <Typography.Text style={{textAlign: 'center'}}>Cooldown!</Typography.Text>
                <Typography.Text style={{textAlign: 'center'}}>
                  До начала раунда:
                  {' '}
                  <Timer endTime={round?.round.startTime} />
                </Typography.Text>
              </>
            )}
            {status === RoundStatus.FINISHED && (
              <>
                <Divider />
                <Flex justify="space-between" gap={'middle'}>
                  <Typography.Text>Всего</Typography.Text>
                  <Typography.Text>{round?.round.totalScore}</Typography.Text>
                </Flex>
                {round?.topStats[0] && (
                  <Flex justify="space-between" gap={'middle'}>
                  <Typography.Text>{`Победитель - ${round?.topStats[0]?.user.username}`}</Typography.Text>
                  <Typography.Text>{round?.topStats[0]?.score}</Typography.Text>
                </Flex>
                )}
                <Flex justify="space-between" gap={'middle'}>
                  <Typography.Text>Мои очки</Typography.Text>
                  <Typography.Text>{round?.myStats.score}</Typography.Text>
                </Flex>
              </>
            )}
          </Flex>
        </Flex>
      )}
      </Flex>
  </Layout>
  )
}