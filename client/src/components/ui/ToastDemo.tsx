import React, { JSX, useState } from 'react';
import * as Toast from '@radix-ui/react-toast';
import Button from './Button';

export default function ToastDemo(): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <Toast.Provider>
      <div>
        <Button onClick={() => setOpen(true)}>Show toast</Button>
        <Toast.Root open={open} onOpenChange={setOpen} className="fixed bottom-6 right-6 rounded-md bg-white dark:bg-slate-900 p-3 shadow-lg">
          <Toast.Title className="font-semibold">Action complete</Toast.Title>
          <Toast.Description className="text-sm text-slate-500">Your request has finished successfully.</Toast.Description>
          <Toast.Close asChild>
            <button className="mt-2 text-sm text-indigo-600">Dismiss</button>
          </Toast.Close>
        </Toast.Root>
        <Toast.Viewport />
      </div>
    </Toast.Provider>
  );
}
