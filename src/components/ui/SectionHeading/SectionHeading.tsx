import type { ReactNode } from 'react'
import styles from './SectionHeading.module.css'

export default function SectionHeading({
  as: Tag = 'h2',
  children,
}: {
  as?: 'h1' | 'h2'
  children: ReactNode
}) {
  return <Tag className={styles.title}>{children}</Tag>
}
