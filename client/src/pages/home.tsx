import logoPath from "@assets/niche+transparent+PNG+dark-02-01_1765307659095.webp";

export default function Home() {
  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center bg-white p-8"
      data-testid="home-page"
    >
      <img
        src={logoPath}
        alt="Niche Capital"
        className="max-w-xs sm:max-w-sm md:max-w-md object-contain"
        data-testid="img-logo"
      />
      
      <a
        href="mailto:contact@niche-cap.com"
        className="mt-8 text-lg font-medium text-black/70 tracking-wide transition-all duration-200 hover:text-black hover:underline"
        data-testid="link-contact"
      >
        Contact
      </a>
    </div>
  );
}
