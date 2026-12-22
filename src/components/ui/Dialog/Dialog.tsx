import type { ReactNode } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import styles from './Dialog.module.css'

type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  children: ReactNode
}

function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: DialogProps) {
  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={styles.overlay}
        />

        <DialogPrimitive.Content
          className={styles.content}
        >
          <header className={styles.header}>
            <DialogPrimitive.Title
              className={styles.title}
            >
              {title}
            </DialogPrimitive.Title>

            <DialogPrimitive.Close
              className={styles.close}
              aria-label="Cerrar"
            >
              <X size={24} />
            </DialogPrimitive.Close>
          </header>

          <DialogPrimitive.Description
            className={styles.description}
          >
            {description}
          </DialogPrimitive.Description>

          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export default Dialog