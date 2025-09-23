import React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "../../lib/utils";

// Card Components
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}
    {...props}
  />
));
Card.displayName = "Card";

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const NotFound = () => {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center p-6">
        <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Not Found</h2>
        <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
      </CardContent>
    </Card>
  );
};

export { Card, CardContent, NotFound };
export default NotFound;