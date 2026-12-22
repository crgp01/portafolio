import type { ComponentProps } from 'react'
import clsx from 'clsx'
import styles from './IconButton.module.css'

type Props = ComponentProps<'button'> & { 'aria-label': string }

export default function IconButton({ className, ...props }: Props) {
  return (
    <button
      type="button"
      className={clsx(styles.button, className)}
      {...props}
    />
  )
}
