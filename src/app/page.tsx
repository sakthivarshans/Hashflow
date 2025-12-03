import Header from '@/components/header';
import Footer from '@/components/footer';
import MainSection from '@/components/main-section';
import SecondaryNav from '@/components/secondary-nav';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <SecondaryNav />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-16">
        <MainSection />
      </main>
      <Footer />
    </div>
  );
}
