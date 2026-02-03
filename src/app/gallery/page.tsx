import Header from '@/components/Header/Header';
import Gallery from '@/components/Gallery/Gallery';
import Footer from '@/components/Footer/Footer';

export default function GalleryPage() {
    return (
        <>
            <Header />
            <main style={{ paddingTop: '80px' }}>
                <Gallery />
            </main>
            <Footer />
        </>
    );
}
