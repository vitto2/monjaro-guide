import { Check } from "lucide-react";

export function SavedNotice({ show }: { show: boolean }) {
  return (
    <div role="status">
      {show && (
        <p className="flex items-center gap-2 font-semibold text-success">
          <Check aria-hidden="true" className="size-5 shrink-0" />
          Registro salvo
        </p>
      )}
    </div>
  );
}
