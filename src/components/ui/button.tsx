import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                primary: 'bg-primary-blue-500 text-gray-50 ',
                secondary: 'bg-gray-500 text-secondary-blue-500 ',
                tertiary: 'bg-greys-50 text-greys-600 text-muted-foreground'
            },
            size: {
                small: 'w-[82px] h-[36px] rounded-[12px] border-2 pt-[10px] pb-[10px] pl-[20px] pr-[20px] gap-[10px] text-sm flex items-center justify-center',
                medium: 'w-[96px] h-[40px] rounded-[12px] pt-[10px] pb-[10px] pl-[24px] pr-[24px] gap-[10px] text-base flex items-center justify-center', // ← update later with Figma specs
                large: 'w-[108px] h-[48px] rounded-[12px] border-2 pt-[12px] pb-[12px] pl-[24px] pr-[24px] gap-[10px] text-lg flex items-center justify-center' // ← update later with Figma specs
            }
        },
        defaultVariants: {
            variant: 'primary',
            size: 'medium'
        }
    }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
        <Comp
            className={cn(buttonVariants({ variant, size }), className)}
            ref={ref}
            {...props}
        />
    )
})
Button.displayName = 'Button'

export { Button, buttonVariants }
