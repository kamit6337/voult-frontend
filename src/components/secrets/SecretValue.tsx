import { isValidUrl } from "@/utils/isValidUrl";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useState } from "react";
import { Button } from "../ui/button";

const SecretValue = ({ value }: { value: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (isValidUrl(value)) {
    return (
      <Popover open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
        <PopoverTrigger className="flex-1 w-full min-w-0 text-left self-start break-all line-clamp-2">
          <p className="w-full">{value}</p>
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

  return <p className="min-w-0 flex-1">{value}</p>;
};

export default SecretValue;
