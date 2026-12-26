import type { FC } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import Button from "../ui/Button/Button";

interface OrderButtonsProps {
  list: readonly unknown[];
  item: { id: string; order: number };
  label: string;
  onClick: (args: { id: string; order: number }) => void;
}

const OrderButtons: FC<OrderButtonsProps> = ({
  item,
  list,
  label,
  onClick,
}) => {
  const t = useFormatMessage();
  const describe = (action: string) => `${action}: ${label}`;

  return (
    <div>
      <Button
        variant="borderless"
        disabled={item.order === 0}
        onClick={() => onClick({ id: item.id, order: item.order - 1 })}
        aria-label={describe(t(messages.moveItemUp))}
        onlyIcon
      >
        <ArrowUp size={16} />
      </Button>
      <Button
        variant="borderless"
        disabled={item.order === list.length - 1}
        onClick={() => onClick({ id: item.id, order: item.order + 1 })}
        aria-label={describe(t(messages.moveItemDown))}
        onlyIcon
      >
        <ArrowDown size={16} />
      </Button>
    </div>
  );
};

export default OrderButtons;
