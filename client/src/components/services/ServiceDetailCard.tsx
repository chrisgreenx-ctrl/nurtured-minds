import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, LucideIcon } from "lucide-react";

interface ServiceDetailCardProps {
  serviceTitle: string;
  description: string;
  entails: string[];
  intendedFor: string;
  icon?: LucideIcon;
}

export default function ServiceDetailCard({
  serviceTitle,
  description,
  entails,
  intendedFor,
  icon: IconComponent,
}: ServiceDetailCardProps) {
  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <CardHeader>
        <div className="flex items-start gap-3">
          {IconComponent && (
            <IconComponent className="h-6 w-6 text-secondary mt-1" />
          )}
          <CardTitle className="text-xl md:text-2xl font-semibold text-primary">
            {serviceTitle}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 px-6 pb-6">
        <p className="text-muted-foreground leading-relaxed">{description}</p>

        <div>
          <h4 className="text-lg font-medium text-foreground mb-2">
            What it Entails:
          </h4>
          <ul className="space-y-1.5 list-none pl-0">
            {entails.map((item, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-medium text-foreground mb-2">
            Intended For:
          </h4>
          <p className="text-muted-foreground">{intendedFor}</p>
        </div>
      </CardContent>
    </Card>
  );
}
