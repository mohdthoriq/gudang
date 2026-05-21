'use client'

import { useGlobalDialogStore } from "@/stores/global-dialog-store"
import type { ModelData } from "../hooks/use-model-form-query"
import { useModelsForm } from "../hooks/use-model-form"
import { CheckCircle2Icon, Loader2 } from "lucide-react"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FormShortcutButton } from "@/components/forms/form-shortcut-button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

type ModelsFormContentProps = {
    currentRow?: ModelData | null
    onSuccess?: (data: ModelData) => void
    isModal?:boolean
}

export function ModelsFormContent({
    currentRow,
    onSuccess,
    isModal
}:ModelsFormContentProps){
    const { openDialog } = useGlobalDialogStore()

    // Uncomment ini nanti jika hook-nya sudah ada
    // const { data: groups } = useGroupsQuery()
    // const { data: categories } = useCategoriesQuery()
  
    // Mock data sementara agar tidak error saat di-copy paste
    const groups = { data: [{ id: '1', name: 'Group A' }] }
    const categories = { data: [{ id: '1', name: 'Category X' }] }


    const { form, onSubmit, isSubmitting, errorMessage } = useModelsForm({
        currentRow,
        onSuccess
    })
    
return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem className='md:col-span-2'>
                <FormLabel>Nama Model</FormLabel>
                <FormControl>
                  <Input placeholder='Masukkan nama model' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='groupId'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Grup</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Pilih grup' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {groups?.data.map((group: any) => (
                      <SelectItem key={group.id} value={group.id}>
                        {group.name}
                      </SelectItem>
                    ))}
                    <SelectSeparator />
                    <FormShortcutButton
                      title='Tambah Grup Baru'
                      onClick={() =>
                        openDialog('group-form', {
                          onSuccess: (data: ModelData) => {
                            if (data?.id) {
                              field.onChange(data.id)
                            }
                          },
                        })
                      }
                    />
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='categoryId'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Pilih kategori' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories?.data.map((category: any) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                    <SelectSeparator />
                    <FormShortcutButton
                      title='Tambah Kategori Baru'
                      onClick={() =>
                        openDialog('category-form', {
                          onSuccess: (data: any) => {
                            if (data?.id) {
                              field.onChange(data.id)
                            }
                          },
                        })
                      }
                    />
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

        </div>

        {errorMessage && (
          <Alert variant='destructive' className='w-full'>
            <CheckCircle2Icon />
            <AlertTitle>Perhatian!</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        <div className='flex justify-end space-x-2 pt-4'>
          {!isModal && (
            <Button
              type='button'
              variant='outline'
              onClick={() => history.back()}
            >
              Batal
            </Button>
          )}
          <Button type='submit' disabled={isSubmitting}>
            {isSubmitting && <Loader2 className='h-4 w-4 mr-2 animate-spin' />}
            {isSubmitting
              ? 'Menyimpan...'
              : currentRow
                ? 'Update Model'
                : 'Simpan Model'}
          </Button>
        </div>
      </form>
    </Form>
  )

}