import type { SECRET } from "@/types/secret";
import { EllipsisVerticalIcon, Star } from "lucide-react";
import CopyButton from "./CopyButton";
import SecretValue from "./SecretValue";
import type { PROJECT } from "@/types/project";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";

type Props = {
  secret: SECRET;
  i: number;
  project: PROJECT | undefined;
  handleEditSelect: (value: SECRET) => void;
  handleDeleteSelect: (value: SECRET) => void;
  updateSecretFunc: (value: SECRET) => void;
};

const SingleSecretComponent = ({
  secret,
  i,
  project,
  handleEditSelect,
  handleDeleteSelect,
  updateSecretFunc,
}: Props) => {
  return (
    <div
      key={secret._id}
      className="w-full min-w-0 flex items-center gap-2 text-sm"
    >
      <div className="flex items-center">
        <p className="w-6 shrink-0 flex justify-center">{i + 1}</p>
        <div className="w-10 shrink-0 flex justify-center">
          <Star size={16} fill={secret.favourite ? "yellow" : "black"} />
        </div>
      </div>

      <div className="flex-1 flex min-w-0 gap-2">
        {/* TITLE */}
        <div className="flex-2 min-w-0 w-full flex justify-between gap-3 border rounded-lg p-2">
          <p className="flex-1 truncate">{secret.name}</p>
          <CopyButton value={secret.name} />
        </div>

        {/* SECRET - 2/3 */}
        <div className="flex-3 min-w-0 flex justify-between gap-3 border rounded-lg p-2">
          <SecretValue value={secret.value} />
          <CopyButton value={secret.value} />
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="shrink-0">
          <Button variant={"outline"}>
            <EllipsisVerticalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-max whitespace-nowrap">
          {project && (
            <>
              <DropdownMenuItem className="flex flex-col items-start">
                <p>Project :</p>
                <p className="self-center">{project.name}</p>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuGroup>
            <DropdownMenuLabel>Update Secret</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => handleEditSelect(secret)}>
              Edit
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => updateSecretFunc(secret)}>
              {secret.favourite ? "Remove from Favourite" : "Add to Favourite"}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleDeleteSelect(secret)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-xs flex flex-col items-start">
            <p>CreatedAt</p>
            <p className="self-center">
              {new Date(secret.createdAt).toLocaleDateString()}
            </p>
          </DropdownMenuItem>
          <DropdownMenuItem className="text-xs flex flex-col items-start">
            <p>UpdatedAt</p>
            <p className="self-center">
              {new Date(secret.updatedAt).toLocaleDateString()}
            </p>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SingleSecretComponent;
