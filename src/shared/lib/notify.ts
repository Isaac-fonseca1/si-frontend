import { toast } from "sonner";
import { ApiError } from "@/shared/api/http";

/** Toast de erro com a mensagem da API (ou um fallback). */
export function toastError(error: unknown, fallback: string) {
  const message = error instanceof ApiError ? error.message : fallback;
  toast.error(message);
}

export { toast };
