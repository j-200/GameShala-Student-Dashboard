import Header from '../components/Header';
import Hero from '../components/Hero';
import ClassSelection from '../components/ClassSelection';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <ClassSelection />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                  <i className="fas fa-graduation-cap text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    EduQuest
                  </h3>
                  <p className="text-xs text-muted-foreground">Empowering Rural Education</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Making quality STEM education accessible to rural students through gamified learning experiences.
                Learn offline, play online, achieve everywhere.
              </p>
              
              {/* Online Status */}
              <div className="flex items-center space-x-2">
                <div className="flex h-3 w-3 rounded-full bg-green-400"></div>
                <span className="text-sm text-muted-foreground">Online - All features available</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#classes" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Browse Classes
                </a>
                <a href="/dashboard" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  View Progress
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Help & Support
                </a>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">For Educators</h4>
              <div className="space-y-2">
                <a href="/teacher" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Teacher Dashboard
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Class Management
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Progress Reports
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <p className="text-sm text-muted-foreground">
                © 2024 EduQuest. Built with ❤️ for rural education.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <span className="text-sm text-muted-foreground">Connect:</span>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}