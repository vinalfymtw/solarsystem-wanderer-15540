import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PlanetSliderProps {
  currentIndex: number;
  totalBodies: number;
  onPrevious: () => void;
  onNext: () => void;
  bodyNames: string[];
}

const PlanetSlider: React.FC<PlanetSliderProps> = ({
  currentIndex,
  totalBodies,
  onPrevious,
  onNext,
  bodyNames,
}) => {
  return (
    <div className="flex items-center justify-center space-x-4 p-6">
      <Button
        variant="outline"
        size="lg"
        onClick={onPrevious}
        className="bg-card/80 backdrop-blur-sm border-border/50 hover:bg-accent/80 transition-all duration-300"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Previous
      </Button>

      <div className="flex items-center space-x-2 px-6">
        {Array.from({ length: totalBodies }).map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-space-glow shadow-lg shadow-space-glow/50 scale-125'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
          />
        ))}
      </div>

      <Button
        variant="outline"
        size="lg"
        onClick={onNext}
        className="bg-card/80 backdrop-blur-sm border-border/50 hover:bg-accent/80 transition-all duration-300"
      >
        Next
        <ChevronRight className="w-5 h-5 ml-1" />
      </Button>
    </div>
  );
};

export default PlanetSlider;