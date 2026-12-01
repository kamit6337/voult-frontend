import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import type { SECRET } from "@/types/secret";
import { Star, EllipsisVerticalIcon, CopyIcon, CheckIcon } from "lucide-react";
import CopyButton from "./CopyButton";
import { Link } from "react-router-dom";
import SecretValue from "./SecretValue";
import { AlertDialog } from "../ui/alert-dialog";
import { useState } from "react";
import DeleteSecret from "./DeleteSecret";
import CreateSecret from "./CreateSecret";
import { useQuery } from "@tanstack/react-query";
import { getProjectsByUserIdQuery } from "@/query/projects/projects";
import useUpdateSecretFavourite from "@/hooks/mutation/secrets/useUpdateSecretFavourite";
import { useOnInView } from "react-intersection-observer";
import Loading from "@/lib/Loading";
import { useAppSelector } from "@/redux/store";
import { secretInitialState } from "@/redux/slice/secretSlice";
import SingleSecretComponent from "./SingleSecretComponent";

type Props = {
  secretsArr: SECRET[];
  isHeader?: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
};

const SecretComponent = ({
  secretsArr,
  isHeader = true,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
}: Props) => {
  const [selectedSecret, setSelectedSecret] = useState<null | SECRET>(null);
  const { data: userProjects } = useQuery(getProjectsByUserIdQuery());

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const inViewRef = useOnInView(
    (inView, entry) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    {
      threshold: 0.5,
      triggerOnce: true,
    },
  );

  const handleEditSelect = (secret: SECRET) => {
    setSelectedSecret(secret);
    setEditOpen(true);
  };

  const handleDeleteSelect = (secret: SECRET) => {
    setSelectedSecret(secret);
    setDeleteOpen(true);
  };

  const updateSecret = useUpdateSecretFavourite();

  const updateSecretFunc = (secret: SECRET) => {
    updateSecret.mutate({
      _id: secret._id,
      favourite: !secret.favourite,
    });
  };

  return (
    <>
      <main className="space-y-2">
        {isHeader && (
          <>
            <div className="flex justify-between items-center">
              <p className="px-2">Secrets</p>
              <Link to={"/secrets"}>
                <Button variant={"outline"}>View All</Button>
              </Link>
            </div>
            <Separator />
          </>
        )}

        {secretsArr.length === 0 && <div>No Secret yet.</div>}

        {secretsArr.length > 0 &&
          secretsArr.map((secret, i) => {
            const project = userProjects?.find(
              (p) => p._id === secret.projectId,
            );

            return (
              <SingleSecretComponent
                key={secret._id}
                secret={secret}
                project={project}
                i={i}
                handleEditSelect={handleEditSelect}
                handleDeleteSelect={handleDeleteSelect}
                updateSecretFunc={updateSecretFunc}
              />
            );
          })}

        {isFetchingNextPage && <Loading hScreen={false} />}
        {hasNextPage && !isFetchingNextPage && <div ref={inViewRef} />}

        <AlertDialog open={editOpen} onOpenChange={setEditOpen}>
          {selectedSecret && editOpen && (
            <CreateSecret
              isUpdate={true}
              onClose={() => setEditOpen(false)}
              secret={selectedSecret}
            />
          )}
        </AlertDialog>

        <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          {selectedSecret && deleteOpen && (
            <DeleteSecret
              onClose={() => setDeleteOpen(false)}
              secret={selectedSecret}
            />
          )}
        </AlertDialog>
      </main>
    </>
  );
};

export default SecretComponent;
