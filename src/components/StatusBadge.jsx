import { LESSON_STATUS_LABELS } from '../logic/lessons.js'

const VARIANTS = { scheduled: 'primary', completed: 'success', cancelled: 'secondary' }

export default function StatusBadge({ status }) {
  return <span className={`badge text-bg-${VARIANTS[status] ?? 'light'}`}>{LESSON_STATUS_LABELS[status] ?? status}</span>
}
