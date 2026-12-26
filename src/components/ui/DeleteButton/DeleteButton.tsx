import type { FC } from "react";
import { Trash2 } from "lucide-react";
import messages from "../../../i18n/messages";
import { useFormatMessage } from "../../../i18n/useFormatMessage";
import Button from "../Button/Button";

interface DeleteButtonProps {
  textId: string;
  label: string;
  onClick: () => void;
}

const DeleteButton: FC<DeleteButtonProps> = ({ textId, label, onClick }) => {
  const t = useFormatMessage();

  return (
    <Button
      variant="borderless"
      onClick={onClick}
      aria-label={`${t(messages.delete)} ${t(messages[textId as keyof typeof messages])}: ${label}`}
    >
      <Trash2 size={16} />
      {t(messages.delete)} {t(messages[textId as keyof typeof messages])}
    </Button>
  );
};

export default DeleteButton;
