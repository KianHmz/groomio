import { Toaster as SonnerToaster } from "sonner";

interface ToasterProps {}

export const Toaster = (props: ToasterProps) => {
  return (
    <SonnerToaster
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "rounded-lg! border! shadow-lg! backdrop-blur-md! bg-background/95! text-foreground! gap-3! p-5!",
          success:
            "border-green-500/50! bg-green-50/95! text-green-900! dark:border-green-500/40! dark:bg-green-950/90! dark:text-green-100! [&_[data-icon]]:text-green-600! dark:[&_[data-icon]]:text-green-400!",
          error:
            "border-red-500/50! bg-red-50/95! text-red-900! dark:border-red-500/40! dark:bg-red-950/90! dark:text-red-100! [&_[data-icon]]:text-red-600! dark:[&_[data-icon]]:text-red-400!",
          warning:
            "border-amber-500/50! bg-amber-50/95! text-amber-900! dark:border-amber-500/40! dark:bg-amber-950/90! dark:text-amber-100! [&_[data-icon]]:text-amber-600! dark:[&_[data-icon]]:text-amber-400!",
          info: "border-blue-500/50! bg-blue-50/95! text-blue-900! dark:border-blue-500/40! dark:bg-blue-950/90! dark:text-blue-100! [&_[data-icon]]:text-blue-600! dark:[&_[data-icon]]:text-blue-400!",
          loading:
            "border-muted-foreground/30! bg-muted/95! text-muted-foreground!",
          title: "font-semibold! text-sm!",
          description: "text-xs! opacity-80!",
          actionButton:
            "bg-primary! text-primary-foreground! rounded-md! px-3! py-1! text-xs! font-medium!",
          cancelButton:
            "bg-muted! text-muted-foreground! rounded-md! px-3! py-1! text-xs! font-medium!",
          closeButton:
            "bg-background! border-border! text-foreground! hover:bg-muted!",
        },
      }}
      {...props}
    />
  );
};

export default Toaster;
