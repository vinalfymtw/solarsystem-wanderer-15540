import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PlanetFacts {
  diameter: string;
  distance: string;
  dayLength: string;
  yearLength: string;
  interestingFact: string;
}

interface PlanetCardProps {
  name: string;
  facts: PlanetFacts;
  isActive: boolean;
}

const PlanetCard: React.FC<PlanetCardProps> = ({ name, facts, isActive }) => {
  return (
    <Card 
      className={`card-elegant w-full max-w-2xl mx-auto transition-all duration-500 ${
        isActive ? 'scale-105 ring-2 ring-space-planet-glow shadow-2xl' : 'scale-95 opacity-60'
      }`}
    >
      <CardHeader className="text-center">
        <CardTitle className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          {name}
        </CardTitle>
        <CardDescription className="text-muted-foreground text-lg">
          Explore the wonders of {name}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-muted-foreground">Diameter:</span>
              <Badge variant="secondary" className="font-mono">
                {facts.diameter}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-muted-foreground">Distance:</span>
              <Badge variant="secondary" className="font-mono text-xs">
                {facts.distance}
              </Badge>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-muted-foreground">Day Length:</span>
              <Badge variant="secondary" className="font-mono">
                {facts.dayLength}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-muted-foreground">Year Length:</span>
              <Badge variant="secondary" className="font-mono text-xs">
                {facts.yearLength}
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-lg bg-gradient-to-r from-accent/20 to-muted/20 border border-border/50">
          <h4 className="font-semibold text-foreground mb-2">Did you know?</h4>
          <p className="text-muted-foreground leading-relaxed">
            {facts.interestingFact}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlanetCard;