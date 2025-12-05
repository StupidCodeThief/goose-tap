import { memo, useMemo } from "react";
import { Divider, Flex, Typography } from "antd";
import {format, interval, isAfter, isWithinInterval} from 'date-fns';
import type { Round } from "~/types/apiTypes";
import { useNavigate } from "react-router";

interface IProps {
  round: Round;
};

export const RoundItem = memo(({round}: IProps) => {
  const {id, startTime, endTime} = round;
  const navigate = useNavigate();

  const status = useMemo(() => {
    const isActive = isWithinInterval(new Date(), interval(startTime, endTime));
    if (isActive) return 'Active'
    const isFinished = isAfter(new Date(), endTime);
    return isFinished ? 'Finished' : 'Cooldown';

  }, [startTime, endTime]);

  const onClick = () => {
    console.log('click');
    
    navigate(`/round/${id}`);
  }

  return (
    <Flex 
      vertical 
      style={{
      backgroundColor: '#fff', 
      border: '1px solid #000', 
      padding: 24,
      borderRadius: 8,
      cursor: 'pointer'
      }}
      onClick={onClick}
      >
      <Typography.Text>{`Round ID: ${id}`}</Typography.Text>
      <Typography.Text>{`Start: ${format(startTime, 'dd.MM.yyyy, HH:mm:ss')}`}</Typography.Text>
      <Typography.Text>{`End: ${format(endTime, 'dd.MM.yyyy, HH:mm:ss')}`}</Typography.Text>
      <Divider />
      <Typography.Text>{`Status: ${status}`}</Typography.Text>
    </Flex>
  )
});

RoundItem.displayName = 'RoundItem';
