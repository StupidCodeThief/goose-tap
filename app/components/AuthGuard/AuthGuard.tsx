import { Spin } from "antd";
import type { PropsWithChildren } from "react";
import { useNavigate } from "react-router";
import { useUser } from "~/hooks/useUser"

export const AuthGuard = ({children}: PropsWithChildren) => {
  const { data, isLoading } = useUser();
  const navigate = useNavigate();

  if (isLoading) return <Spin />

  if (!data) {
    navigate('/login')
  }

  return children;
}