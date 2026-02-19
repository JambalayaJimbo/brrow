import React, { JSX } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import Button from './Button';

export default function DropdownDemo(): JSX.Element {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost">Menu ▾</Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content className="min-w-[160px] rounded-md bg-white dark:bg-slate-900 p-2 shadow-lg">
          <DropdownMenu.Item className="px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md cursor-pointer">Profile</DropdownMenu.Item>
          <DropdownMenu.Item className="px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md cursor-pointer">Settings</DropdownMenu.Item>
          <DropdownMenu.Separator className="my-1 h-px bg-slate-100 dark:bg-slate-800" />
          <DropdownMenu.Item className="px-3 py-2 text-sm text-red-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md cursor-pointer">Sign out</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
