import Footer from '../Footer';

export default function FooterExample() {
  return (
    <div className="bg-background">
      <div className="h-64 bg-card/20 flex items-center justify-center text-muted-foreground">
        Content above footer
      </div>
      <Footer />
    </div>
  );
}