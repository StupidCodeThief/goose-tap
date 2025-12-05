import { AuthGuard } from "~/components/AuthGuard/AuthGuard";
import  RoundsPage  from "~/modules/Rounds/Rounds";

export function meta() {
  return [
    { title: "Rounds" },
  ];
}

export default function Rounds() {
  return (
    <AuthGuard>
      <RoundsPage />
    </AuthGuard>
  );
}
