import type { ReactNode } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface CheckOutButtonProps {
  disabled?: boolean;
  onClick?: () => void | Promise<void>;
  className?: string;
  children?: ReactNode;
}

export function CheckoutButton({
  disabled,
  onClick,
  className,
  children = "Checkout",
}: CheckOutButtonProps) {
  
  return (
    
        <Button
          type="submit"
          role="link"
          disabled={disabled}
          onClick={onClick}
          className={className}
        >
          {children}
        </Button>
    
  );
}
