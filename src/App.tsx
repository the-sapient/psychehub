import { useState } from 'react';
import { Product } from './types';
import { PRODUCTS_DATA } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MysteriousPsychologyProductView } from './components/MysteriousPsychologyProductView';
import { JoinModal } from './components/JoinModal';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  const psychologyProduct = PRODUCTS_DATA['mysterious-psychology'];

  const handleCheckout = (prod: Product) => {
    if (prod.link) {
      window.open(prod.link, '_blank', 'noopener,noreferrer');
    } else {
      setCheckoutProduct(prod);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-bonewhite selection:bg-embergold selection:text-obsidian font-sans">
      
      {/* Fixed Top Navbar */}
      <Navbar
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={() => handleCheckout(psychologyProduct)}
      />

      {/* Main Single-View Mysterious Psychology Landing Page */}
      <main>
        <MysteriousPsychologyProductView
          product={psychologyProduct}
          onSwitchView={() => {}}
          onOpenCheckout={handleCheckout}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenCheckout={() => handleCheckout(psychologyProduct)}
      />

      {/* Join Community Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        product={checkoutProduct}
        isOpen={!!checkoutProduct}
        onClose={() => setCheckoutProduct(null)}
      />

    </div>
  );
}

