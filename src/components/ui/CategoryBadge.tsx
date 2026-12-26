import { Shield, Puzzle, Wrench, FileText, GraduationCap, Code2, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const styles: Record<string, { icon: typeof Shield; className: string }> = {
  'Privacy & Security': { icon: Shield, className: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  'Browser Extensions': { icon: Puzzle, className: 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300' },
  'How-To Guides': { icon: Wrench, className: 'bg-amber-50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' },
  'Android & PDF': { icon: FileText, className: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300' },
  'Study Smarter': { icon: GraduationCap, className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
  'Developer Notes': { icon: Code2, className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
}

export function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const style = styles[category] ?? { icon: BookOpen, className: 'bg-primary-50 text-primary-700' }
  const Icon = style.icon
  return (
    <span className={cn('inline-flex items-center justify-center rounded-xl w-10 h-10 flex-shrink-0', style.className, className)} aria-hidden="true">
      <Icon className="w-5 h-5" />
    </span>
  )
}

export default function CategoryBadge({ category, className }: { category: string; className?: string }) {
  const style = styles[category] ?? { icon: BookOpen, className: 'bg-primary-50 text-primary-700' }
  const Icon = style.icon
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full', style.className, className)}>
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      {category}
    </span>
  )
}
