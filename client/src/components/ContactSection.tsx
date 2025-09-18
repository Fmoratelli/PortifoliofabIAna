import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Mail, Calendar } from 'lucide-react';

export default function ContactSection() {
  const handleWhatsAppClick = () => {
    // todo: remove mock functionality - replace with actual WhatsApp number
    console.log('WhatsApp contact clicked');
    window.open('https://wa.me/1234567890?text=Hi%20fab[IA]na!%20I\'d%20love%20to%20discuss%20a%20project%20with%20you.', '_blank');
  };

  const handleEmailClick = () => {
    // todo: remove mock functionality - replace with actual email
    console.log('Email contact clicked');
    window.open('mailto:hello@fabiana.com?subject=Project%20Inquiry', '_blank');
  };

  const handleCalendarClick = () => {
    // todo: remove mock functionality - replace with actual calendar booking
    console.log('Calendar booking clicked');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-br from-primary/5 via-chart-2/5 to-chart-3/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Let's Connect and Create Something Meaningful
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Ready to transform your digital presence? Let's discuss your vision and create something extraordinary together.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border group">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-8 h-8 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-foreground mb-2">WhatsApp</h3>
                <p className="text-sm text-muted-foreground mb-4">Quick chat about your project</p>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white"
                  data-testid="button-whatsapp"
                >
                  Message Now
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border group">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-foreground mb-2">Email</h3>
                <p className="text-sm text-muted-foreground mb-4">Detailed project discussion</p>
                <Button 
                  onClick={handleEmailClick}
                  variant="outline"
                  className="border-blue-400 text-blue-400 hover:bg-blue-400/10"
                  data-testid="button-email"
                >
                  Send Email
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/50 backdrop-blur-sm border-card-border group">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-foreground mb-2">Schedule Call</h3>
                <p className="text-sm text-muted-foreground mb-4">30-min strategy session</p>
                <Button 
                  onClick={handleCalendarClick}
                  variant="outline"
                  className="border-purple-400 text-purple-400 hover:bg-purple-400/10"
                  data-testid="button-calendar"
                >
                  Book Meeting
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Primary CTA */}
          <div className="text-center">
            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="bg-gradient-to-r from-primary to-chart-2 text-primary-foreground font-bold px-8 py-4 text-lg shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
              data-testid="button-primary-contact"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Your Project Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}