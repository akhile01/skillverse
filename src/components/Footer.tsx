export function Footer() {
  return (
    <footer className="w-full py-12 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/50 border-t border-foreground/10 bg-background relative z-10">
      <div>
        <span className="font-medium uppercase tracking-widest text-foreground">SkillVerse</span> &copy; {new Date().getFullYear()}
      </div>
      
      <div className="flex items-center gap-6 mt-6 md:mt-0">
        <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
        <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
        <a href="#" className="hover:text-foreground transition-colors">Terms</a>
      </div>
    </footer>
  );
}
