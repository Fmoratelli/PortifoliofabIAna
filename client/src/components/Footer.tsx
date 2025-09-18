export default function Footer() {
  return (
    <footer className="py-10 border-t border-border bg-card/30">
      <div className="container mx-auto px-6 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} fab<span className="text-primary">[IA]</span>na. Crafted with creativity & AI.
        </p>
      </div>
    </footer>
  );
}