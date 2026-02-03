import Header from '@/components/Header/Header';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function ContactPage() {
    return (
        <>
            <Header />
            <main style={{ paddingTop: '80px' }}>
                <Contact />
            </main>
            <Footer />
        </>
    );
}
