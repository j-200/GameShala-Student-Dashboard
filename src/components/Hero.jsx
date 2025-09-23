import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Link } from 'wouter';
import { Rocket, PlayCircle, Smartphone, WifiOff, Trophy } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-in-up">
          {/* Hero Badge */}
          <Badge variant="secondary" className="mb-8 bg-card/50 text-muted-foreground">
            <i className="fas fa-star text-yellow-400 mr-2"></i>
            Trusted by 10,000+ Students
            <i className="fas fa-sparkles text-primary ml-2"></i>
          </Badge>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-green-400 bg-clip-text text-transparent">
              Welcome to
            </span>
            <br />
            <span className="text-foreground">EduQuest</span>
            <span className="inline-block ml-4">
              <i className="fas fa-gamepad text-primary animate-pulse"></i>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Learn STEM subjects through{' '}
            <span className="text-primary font-semibold">interactive games</span>,
            earn <span className="text-green-400 font-semibold">badges</span>,
            and unlock your potential with our{' '}
            <span className="text-accent font-semibold">gamified learning platform</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <Link href="/classes">
              <Button
                size="lg"
                className="group relative bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300"
                data-testid="button-start-learning"
              >
                <Rocket className="mr-3 h-5 w-5 group-hover:animate-bounce" />
                Start Learning Journey
              </Button>
            </Link>

            <Button
              variant="outline"
              size="lg"
              className="group border-2 border-border bg-card/50 hover:bg-accent hover:border-accent transition-all duration-300"
              data-testid="button-watch-demo"
            >
              <PlayCircle className="mr-3 h-5 w-5 text-primary group-hover:text-white" />
              Watch Demo
            </Button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                <Smartphone className="h-6 w-6 text-primary" />
              </div>
              <span className="font-medium">Mobile First</span>
            </div>

            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400/20">
                <WifiOff className="h-6 w-6 text-green-400" />
              </div>
              <span className="font-medium">Works Offline</span>
            </div>

            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                <Trophy className="h-6 w-6 text-accent" />
              </div>
              <span className="font-medium">Earn Rewards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <i className="fas fa-atom text-4xl text-primary/30"></i>
      </div>
      <div className="absolute top-40 right-16 animate-float-delayed">
        <i className="fas fa-calculator text-3xl text-accent/30"></i>
      </div>
      <div className="absolute bottom-32 left-16 animate-float">
        <i className="fas fa-flask text-3xl text-green-400/30"></i>
      </div>
      <div className="absolute bottom-20 right-12 animate-float-delayed">
        <i className="fas fa-microscope text-4xl text-yellow-400/30"></i>
      </div>
    </section>
  );
}
