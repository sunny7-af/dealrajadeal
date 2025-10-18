import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProgressStepsProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export const ProgressSteps = ({ steps, currentStep, className }: ProgressStepsProps) => {
  return (
    <div className={cn("flex items-center justify-center w-full gap-2", className)}>
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          {/* Step circle */}
          <motion.div
            initial={false}
            animate={{
              backgroundColor: index <= currentStep ? "hsl(var(--accent))" : "hsl(var(--muted))",
              scale: index === currentStep ? 1.2 : 1,
            }}
            className={cn(
              "w-3 h-3 rounded-full flex items-center justify-center text-xs font-bold",
              index <= currentStep ? "text-white" : "text-muted-foreground"
            )}
          >
            {index <= currentStep && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            )}
          </motion.div>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div className="w-12 mx-2 h-0.5 bg-muted">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: index < currentStep ? 1 : 0,
                }}
                style={{ originX: 0 }}
                className="h-full bg-accent"
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};