import type { ReactNode, ReactElement } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import styles from './Dialog.module.css'

type DialogProps = {
  trigger: ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title: string
  children: ReactNode
}

function Dialog({
  trigger,
  open,
  onOpenChange,
  title,
  children,
}: DialogProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={styles.overlay} />

        <DialogPrimitive.Content className={styles.content}>
          <header className={styles.header}>
            <span aria-hidden="true" className={styles.title}>{title}</span>
            <DialogPrimitive.Close className={styles.close}>
              Cerrar <X size={18} aria-hidden="true" />
            </DialogPrimitive.Close>
          </header>

          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

Dialog.Title = DialogPrimitive.Title
Dialog.Description = DialogPrimitive.Description

export default Dialog
