import React, { JSX } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Button from './Button';

export default function DialogDemo(): JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="ghost">Open dialog</Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-lg">
          <Dialog.Title className="text-lg font-semibold">Demo dialog</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-slate-500">This is an accessible dialog using Radix + Tailwind.</Dialog.Description>
          <div className="mt-4 flex justify-end">
            <Dialog.Close asChild>
              <Button>Close</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
