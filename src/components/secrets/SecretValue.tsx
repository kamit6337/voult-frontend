import { isValidUrl } from "@/utils/isValidUrl";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useState } from "react";
import { Button } from "../ui/button";

type Props = {
  value: string;
  showSecret: boolean;
};

const SecretValue = ({ value, showSecret }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  if (isValidUrl(value)) {
    return (
      <Popover open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <PopoverTrigger className="flex-1 w-full min-w-0 text-left">
          {showSecret ? (
            <p className="w-full truncate">{value}</p>
          ) : (
            <input
              type="password"
              className="w-full truncate"
              defaultValue={"secret value"}
            />
          )}
        </PopoverTrigger>
        <PopoverContent align="center" className="min-w-3/4" asChild>
          <Button>
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              Click to Url
            </a>
          </Button>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <>
      {showSecret ? (
        <p className="w-full truncate">{value}</p>
      ) : (
        <input
          type="password"
          className="w-full truncate"
          defaultValue={"secret value"}
        />
      )}
    </>
  );
};

export default SecretValue;
