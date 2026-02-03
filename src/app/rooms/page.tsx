import Header from '@/components/Header/Header';
import Rooms from '@/components/Rooms/Rooms';
import Footer from '@/components/Footer/Footer';

export default function RoomsPage() {
    return (
        <>
            <Header />
            <main style={{ paddingTop: '80px' }}>
                <Rooms />
            </main>
            <Footer />
        </>
    );
}
