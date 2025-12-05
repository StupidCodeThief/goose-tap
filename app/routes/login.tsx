import LoginPage from "~/modules/Login/Login";

export function meta() {
  return [
    { title: "Login" },
  ];
}

export default function Login() {
  return <LoginPage />;
}
