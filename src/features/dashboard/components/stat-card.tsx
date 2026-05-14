import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const StatCard = ({ label, value, icon, variant = "primary", subText }: any) => {
  const variants = {
    primary: "border-l-primary bg-card",
    error: "border-l-destructive bg-card",
    secondary: "border-l-secondary bg-card",
  };

  return (
    <Card className={cn("border-l-4 shadow-sm", variants[variant as keyof typeof variants])}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
          <span className="material-symbols-outlined text-muted-foreground/50">{icon}</span>
        </div>
        <h3 className="text-3xl font-bold text-foreground">{value}</h3>
        {subText && <p className="text-xs text-muted-foreground mt-2">{subText}</p>}
      </CardContent>
    </Card>
  );
};