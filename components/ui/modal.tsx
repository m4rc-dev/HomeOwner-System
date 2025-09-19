"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const modalVariants = cva("fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4", {
  variants: {
    position: {
      center: "items-center",
      top: "items-start pt-10",
    },
  },
  defaultVariants: {
    position: "center",
  },
})

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof modalVariants> {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: React.ReactNode
  position?: "center" | "top"
}

export function Modal({ isOpen, onClose, title, description, children, position, className, ...props }: ModalProps) {
  const [isClosing, setIsClosing] = React.useState(false)

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose()
      }
    }

    if (isOpen) {
      document.body.style.overflow = "hidden"
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.body.style.overflow = "auto"
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 200)
  }

  if (!isOpen) return null

  return (
    <div
      className={cn(modalVariants({ position }), isClosing ? "animate-fadeOut" : "animate-fadeIn", className)}
      onClick={handleClose}
      {...props}
    >
      <div
        className={cn(
          "relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-lg",
          isClosing ? "animate-scaleOut" : "animate-scaleIn",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 h-8 w-8 rounded-full"
          onClick={handleClose}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
        {title && <h2 className="mb-2 text-xl font-semibold">{title}</h2>}
        {description && <p className="mb-4 text-sm text-muted-foreground">{description}</p>}
        {children}
      </div>
    </div>
  )
}
