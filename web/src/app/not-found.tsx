import { NotFoundContent } from "@/modules/errors/NotFoundContent";

export const metadata = {
  title: "Page non trouvée - L’assistant IA des SRDT",
};

export default function NotFound() {
  return <NotFoundContent />;
}
