import type { ComponentProps } from 'react'
import clsx from 'clsx'
import styles from './Input.module.css'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={clsx(styles.field, className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={clsx(styles.field, styles.message, className)}
      {...props}
    />
  )
}
