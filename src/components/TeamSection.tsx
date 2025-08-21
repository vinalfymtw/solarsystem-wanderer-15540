import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

// Import team avatars
import avatarAkbar from '@/assets/avatar-akbar.png';
import avatarRaffa from '@/assets/avatar-raffa.png';
import avatarRaditya from '@/assets/avatar-raditya.png';
import avatarVino from '@/assets/avatar-vino.png';

interface TeamMember {
  name: string;
  instagram: string;
  avatar: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Akbar',
    instagram: '@akbar_galaxy',
    avatar: avatarAkbar,
  },
  {
    name: 'Raffa',
    instagram: '@raffa_cosmos',
    avatar: avatarRaffa,
  },
  {
    name: 'Raditya',
    instagram: '@raditya_stellar',
    avatar: avatarRaditya,
  },
  {
    name: 'Vino',
    instagram: '@vino_nebula',
    avatar: avatarVino,
  },
];

const TeamSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-t from-space-dark to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Us
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Meet the passionate astronomers and developers who brought this solar system 
            exploration experience to life. We're dedicated to making space science 
            accessible and engaging for everyone.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <Card 
              key={member.name}
              className="card-elegant text-center group hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              <CardContent className="p-6">
                <div className="relative mb-4">
                  <div className="w-20 h-20 md:w-24 md:h-24 mx-auto rounded-full overflow-hidden ring-4 ring-border/20 group-hover:ring-space-glow/50 transition-all duration-300">
                    <img
                      src={member.avatar}
                      alt={`${member.name}'s avatar`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-space-glow/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-space-glow transition-colors duration-300">
                  {member.name}
                </h3>
                
                <p className="text-muted-foreground text-sm font-mono bg-muted/30 px-3 py-1 rounded-full">
                  {member.instagram}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Follow us on Instagram for more amazing space content and updates!
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;