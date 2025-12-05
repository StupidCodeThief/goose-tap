import { useMutation } from "@tanstack/react-query";
import { Button, Flex, Form, Input, Layout, Spin, Typography } from "antd";
import { Header } from "antd/es/layout/layout";
import { redirect } from "react-router";
import { api } from "~/api";
import { queryClient } from "~/constants/queryClient";
import type { LoginForm } from "~/types/apiTypes";

export default function Login() {
  const [form] = Form.useForm<LoginForm>();

  const {mutate, isPending} = useMutation({
    mutationFn: api.auth.login,
    onSuccess: (data) => {
      const {token, ...rest} = data;
      localStorage.setItem('token', token);
      queryClient.setQueryData(['user'], rest);
      redirect('/');
    }
  })

  const onFinish = (values: LoginForm) => {
    mutate(values);
    console.log(values);
  };

  return (
    <Layout>
      <Header style={{display: 'flex'}}>
        <Flex flex={1} align="center" justify="center">
          <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>Войти</Typography.Title>
        </Flex>
      </Header>
        <Flex flex={1} vertical align="center" justify="center" gap='middle'>
        {isPending ? (
          <Spin />
        ) : (
          <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item label="Username" name="username" rules={[{ required: true, message: 'Please input your Username!' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please input your password!' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button block type="primary" htmlType="submit">Войти</Button>
          </Form.Item>
        </Form>
        )}
        </Flex>
    </Layout>
  );
}