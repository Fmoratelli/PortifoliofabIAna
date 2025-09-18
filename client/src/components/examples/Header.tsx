import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-32 p-8">
        <h1 className="text-2xl font-bold text-foreground">Header Example</h1>
        <p className="text-muted-foreground">Scroll to see the header effect</p>
        <div className="h-screen bg-card rounded-lg mt-8 flex items-center justify-center">
          <p className="text-foreground">Scroll content to test header behavior</p>
        </div>
      </div>
    </div>
  );
}