import { AuthGuard } from "~/components/AuthGuard/AuthGuard";
import  RoundPage  from "~/modules/Round/Round";

export function meta() {
  return [
    { title: "Round" },
  ];
}

export default function Round() {
  return (
    <AuthGuard>
      <RoundPage />
    </AuthGuard>
  );
}
