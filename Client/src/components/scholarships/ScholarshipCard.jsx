import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, DollarSign, MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const ScholarshipCard = ({ scholarship }) => {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(amount);
    };
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };
    const isDeadlineSoon = () => {
        const deadline = new Date(scholarship.deadline);
        const today = new Date();
        const daysUntil = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysUntil <= 14 && daysUntil > 0;
    };
    return (<Card className="group hover:shadow-lg transition-all duration-300 hover:border-accent/50 overflow-hidden">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="gold" className="text-xs">
                {scholarship.category}
              </Badge>
              {isDeadlineSoon() && (<Badge variant="destructive" className="text-xs">
                  Deadline Soon
                </Badge>)}
            </div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">
              {scholarship.title}
            </h3>
            <p className="text-sm text-muted-foreground">{scholarship.organization}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-accent">
              {formatCurrency(scholarship.amount)}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {scholarship.description}
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4 text-accent"/>
            <span>{formatDate(scholarship.deadline)}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 text-accent"/>
            <span>{scholarship.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4 text-accent"/>
            <span>{scholarship.slots} slots</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="w-4 h-4 text-accent"/>
            <span>Per recipient</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-border">
        <Button variant="default" className="w-full group/btn" asChild>
          <Link to={`/scholarship/${scholarship.id}`}>
            View Details
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform"/>
          </Link>
        </Button>
      </CardFooter>
    </Card>);
};
export default ScholarshipCard;
