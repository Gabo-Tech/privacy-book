import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50 min-h-11 px-4',
  {
    variants: {
      variant: {
        default:
          'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.45)] hover:bg-cyan-400',
        outline:
          'border border-cyan-400/50 bg-slate-950/60 text-cyan-200 hover:bg-cyan-500/20',
        ghost: 'text-cyan-100 hover:bg-cyan-500/15',
        danger:
          'bg-red-600 text-red-50 shadow-[0_0_20px_rgba(220,38,38,0.35)] hover:bg-red-500',
        matrix:
          'bg-lime-400 text-slate-900 shadow-[0_0_20px_rgba(163,230,53,0.35)] hover:bg-lime-300',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-10 rounded-md px-4',
        lg: 'h-12 rounded-md px-6 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
