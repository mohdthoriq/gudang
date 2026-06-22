'use client';

import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import { PencilLineIcon, Trash2Icon } from "lucide-react";
import { ModelDeleteDialog } from "./model-detail-delete-dialog";
import { useRouter } from "next/navigation";
import { ModelFormDialog } from "./model-detail-form-dialog";
import { useModelMutation } from "../hooks/use-model-detail-mutation";
import { ModelData } from "@/types/domain/model";

interface ModelDetailRowActionsProps {
    model: ModelData
}

export function ModelDetailRowActions({ model }: ModelDetailRowActionsProps) {
    const router = useRouter();
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

    const { deleteMutation } = useModelMutation()

    const handleConfirmDelete = async () => {
        await deleteMutation.mutateAsync(model.id);
        setIsDeleteDialogOpen(false);
        router.push('/model'); // Redirect ke halaman daftar model setelah hapus
    }

    return (
        <>
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant='ghost'
                        className='data-[state=open]:bg-muted flex h-8 w-8 p-0'
                    >
                        <DotsVerticalIcon className='h-5 w-5' />
                        <span className='sr-only'>Buka menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end' className='w-[160px]'>
                    <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                        <PencilLineIcon className='mr-2 h-4 w-4' /> Ubah
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => setIsDeleteDialogOpen(true)}
                        className='text-destructive focus:text-destructive focus:bg-destructive/10'
                    >
                        <Trash2Icon className='mr-2 h-4 w-4' /> Hapus
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <ModelFormDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                currentRowId={model.id}
            />

            <ModelDeleteDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
            model={model}
            onConfirm={handleConfirmDelete}
            />
        </>
    )
}
