import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  X, 
  ArrowDown, 
  Plus, 
  Minus, 
  Check,
  Truck,
  RotateCw,
  Info,
  Tag,
  Star,
  MessageSquare
} from 'lucide-react';

const CLOTHING_DATABASE = [
  {
    id: 1,
    name: 'Silk Belted Trench',
    category: 'coats',
    price: 24500,
    rating: 4.9,
    badge: 'CLASSIC',
    image: '/trench.png',
    description: 'Fluid silk blend trench coat featuring matching waist tie, notch lapels, and deep side welt pockets.'
  },
  {
    id: 2,
    name: 'Cashmere Mockneck Sweater',
    category: 'knitwear',
    price: 18500,
    rating: 4.8,
    badge: 'ESSENTIAL',
    image: '/sweater.png',
    description: 'Exquisite mockneck knit crafted from 100% fine Mongolian cashmere. Premium warmth in oatmeal hue.'
  },
  {
    id: 3,
    name: 'Pleated Wide-Leg Trouser',
    category: 'tailoring',
    price: 12500,
    rating: 4.6,
    badge: 'LIMITED',
    image: '/trouser.png',
    description: 'High-waisted tailoring trouser in fluid wool crepe. Structured front pleats with back welt pockets.'
  },
  {
    id: 4,
    name: 'Minimalist Leather Boot',
    category: 'footwear',
    price: 28000,
    rating: 4.7,
    badge: 'NEW SELECTION',
    image: '/boot.png',
    description: 'Sleek ankle boot in supple calfskin leather with square toe structure and stacked leather heel.'
  },
  {
    id: 5,
    name: 'Tailored Linen Blazer',
    category: 'tailoring',
    price: 21000,
    rating: 4.8,
    badge: 'HOT SELECTION',
    image: '/blazer.png',
    description: 'Unstructured summer jacket in heavy Belgian linen. Clean single-button closure and classic drape.'
  },
  {
    id: 6,
    name: 'Ribbed Mercerized Tee',
    category: 'knitwear',
    price: 6500,
    rating: 4.5,
    badge: 'ESSENTIAL',
    image: '/tee.png',
    description: 'Superfine ribbed knit spun from premium mercerized cotton for a refined luster and structured drape.'
  }
];

const LOOKBOOK_SLIDES = [
  {
    image: '/lookbook1.png',
    title: 'The Tailored Edit',
    caption: 'Fluid, unstructured tailoring designed for transient seasons and lightweight premium layering.'
  },
  {
    image: '/lookbook2.png',
    title: 'Mongolian Cashmere',
    caption: 'Ethically sourced, textured mocknecks crafted with refined drape and exceptional warmth.'
  }
];

export default function App() {
  const [products, setProducts] = useState(CLOTHING_DATABASE);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('default');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Custom Size selection state per product card
  const [selectedSizes, setSelectedSizes] = useState({
    1: 'Bespoke Fit',
    2: 'Medium',
    3: 'Medium',
    4: 'UK 9',
    5: 'Bespoke Fit',
    6: 'Medium'
  });

  // Promo Code State
  const [promoInput, setPromoInput] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromoName, setAppliedPromoName] = useState('');
  const [promoErrorMsg, setPromoErrorMsg] = useState('');

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' or 'card'
  const [paymentDetail, setPaymentDetail] = useState('');
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatusText, setSyncStatusText] = useState('Preparing billing session...');
  const [isSuccess, setIsSuccess] = useState(false);

  // Live Order Tracking State
  const [trackingStep, setTrackingStep] = useState(2); // 1 to 5
  const [trackingId] = useState('BD-884029-IN');
  const [orderReference] = useState('DS-2026-9481');

  // Lookbook Modal State
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [currentLookbookIndex, setCurrentLookbookIndex] = useState(0);

  // Product Reviews State
  const [selectedDetailProduct, setSelectedDetailProduct] = useState(null); // Active product in modal
  const [reviews, setReviews] = useState({
    1: [
      { author: 'Vikram Mehta', rating: 5, comment: 'Exceptional drape. The silk blend feels incredibly premium and lightweight.', date: '2026-05-12' },
      { author: 'Ananya Roy', rating: 5, comment: 'Perfect bespoke tailored fit. Worth every rupee.', date: '2026-05-04' }
    ],
    2: [
      { author: 'Kabir Dev', rating: 5, comment: 'Extremely soft Mongolian cashmere. Keeps warm yet highly breathable.', date: '2026-05-21' }
    ],
    3: [
      { author: 'Pooja Nair', rating: 4, comment: 'Flattering high-waisted pleats. Trousers have a lovely linen drape.', date: '2026-05-18' }
    ]
  });

  // Review Form Input State
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  // Cart actions
  const addToCart = (product) => {
    const size = selectedSizes[product.id] || 'Bespoke Fit';
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id && item.selectedSize === size);
      if (existingItem) {
        return prevCart.map((item) =>
          (item.id === product.id && item.selectedSize === size) ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, selectedSize: size }];
    });
  };

  const updateQuantity = (productId, size, amount) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === productId && item.selectedSize === size) {
            const nextQty = item.quantity + amount;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const formattedCode = promoInput.trim().toUpperCase();
    if (formattedCode === 'DSHOP20') {
      setDiscountPercent(20);
      setAppliedPromoName('DSHOP20 (20% OFF)');
      setPromoErrorMsg('');
      setPromoInput('');
    } else if (formattedCode === 'FESTIVE10') {
      setDiscountPercent(10);
      setAppliedPromoName('FESTIVE10 (10% OFF)');
      setPromoErrorMsg('');
      setPromoInput('');
    } else {
      setPromoErrorMsg('Invalid coupon code sequence.');
    }
  };

  const handleRemovePromo = () => {
    setDiscountPercent(0);
    setAppliedPromoName('');
    setPromoErrorMsg('');
  };

  // Add review dynamically and recalculate average rating
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;

    const newRev = {
      author: newReviewAuthor,
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0]
    };

    const targetReviews = reviews[selectedDetailProduct.id] || [];
    const updatedReviewsList = [...targetReviews, newRev];

    setReviews(prev => ({
      ...prev,
      [selectedDetailProduct.id]: updatedReviewsList
    }));

    // Calculate new average rating
    const totalRating = updatedReviewsList.reduce((sum, r) => sum + r.rating, 0);
    const newAverage = parseFloat((totalRating / updatedReviewsList.length).toFixed(1));

    // Update products array
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === selectedDetailProduct.id ? { ...p, rating: newAverage } : p
      )
    );

    // Reset Form
    setNewReviewAuthor('');
    setNewReviewRating(5);
    setNewReviewComment('');
  };

  // Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = (cartSubtotal * discountPercent) / 100;
  const cartFinalTotal = cartSubtotal - discountAmount;

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === 'price-asc') return a.price - b.price;
      if (sortOption === 'price-desc') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      return 0; // default (no sorting)
    });

  // Handle fake integration checkout flow
  const handleNextStep = () => {
    if (!email || !address || !paymentDetail) {
      alert('Please fill out all order parameters.');
      return;
    }
    setCheckoutStep(2);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setSyncProgress(currentProgress);
      
      if (currentProgress < 30) {
        setSyncStatusText('Initiating secure gateway corridor...');
      } else if (currentProgress < 60) {
        setSyncStatusText(paymentMethod === 'upi' ? 'Verifying Virtual Payment Address (VPA)...' : 'Validating card credentials...');
      } else if (currentProgress < 90) {
        setSyncStatusText('Allocating items at tailoring atelier...');
      } else {
        setSyncStatusText('Payment authorized. Generating order confirmation.');
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
      }
    }, 120);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    // Reset live order tracking simulation step
    setTrackingStep(2);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutStep(1);
    setSyncProgress(0);
    setIsSuccess(false);
    // Reset discount after purchase
    handleRemovePromo();
  };

  // Simulate updating tracking step
  const simulateTrackingUpdate = () => {
    setTrackingStep(prev => (prev < 5 ? prev + 1 : 1));
  };

  return (
    <>
      {/* Background Lights */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>
      <div className="grid-overlay"></div>

      {/* Header */}
      <header className="main-header">
        <div className="header-container">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            DShop
          </div>
          <nav className="nav-links">
            <a href="#catalog-section" className={selectedCategory === 'all' ? 'active' : ''} onClick={() => setSelectedCategory('all')}>Collections</a>
            <a href="#catalog-section" className={selectedCategory === 'coats' ? 'active' : ''} onClick={() => setSelectedCategory('coats')}>Coats</a>
            <a href="#catalog-section" className={selectedCategory === 'knitwear' ? 'active' : ''} onClick={() => setSelectedCategory('knitwear')}>Knitwear</a>
            <a href="#catalog-section" className={selectedCategory === 'tailoring' ? 'active' : ''} onClick={() => setSelectedCategory('tailoring')}>Tailoring</a>
          </nav>
          <div className="header-actions">
            <div className="search-bar">
              <Search className="search-icon" />
              <input 
                type="text" 
                placeholder="Search collection..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="store-container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <div className="badge">L'ATELIER DShop // SPRING SUM 26</div>
            <h1>THE ELEGANCE OF <span>MINIMALISM</span></h1>
            <p>A curated capsule of premium, unstructured, and refined silhouettes. Tailored in high-quality wool, linen, and silk.</p>
            <div className="hero-cta">
              <button 
                className="btn btn-primary"
                onClick={() => document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Capsule <ArrowDown className="btn-icon" />
              </button>
              <button className="btn btn-secondary" onClick={() => setIsLookbookOpen(true)}>Seasonal Lookbook</button>
            </div>
          </div>
          <div className="hero-visual">
            <img 
              src="/hero.png" 
              alt="DShop Luxury Atelier" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog-section" className="catalog-section">
          <div className="catalog-header">
            <h2>THE CURRENT COLLECTION</h2>
            <p>Made to measure details & fabrics</p>
          </div>

          <div className="catalog-toolbar">
            <div className="filter-group">
              <button 
                className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Specs
              </button>
              <button 
                className={`filter-tab ${selectedCategory === 'coats' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('coats')}
              >
                Coats
              </button>
              <button 
                className={`filter-tab ${selectedCategory === 'knitwear' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('knitwear')}
              >
                Knitwear
              </button>
              <button 
                className={`filter-tab ${selectedCategory === 'tailoring' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('tailoring')}
              >
                Tailoring
              </button>
            </div>

            <div className="sort-group">
              <label>Sort Index:</label>
              <select 
                className="custom-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="default">Default Catalog</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating Index</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="product-grid">
            {filteredProducts.map((product) => {
              return (
                <div className="product-card" key={product.id}>
                  <div>
                    <span className="card-badge">{product.badge}</span>
                    <div className="card-image-placeholder" style={{ cursor: 'pointer' }} onClick={() => setSelectedDetailProduct(product)}>
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    </div>
                    <div className="product-details">
                      <h3 style={{ cursor: 'pointer' }} onClick={() => setSelectedDetailProduct(product)}>{product.name}</h3>
                      <p>{product.description}</p>
                    </div>

                    {/* Live Star Ratings Display */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', color: 'var(--accent-gold)' }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star 
                            key={s} 
                            size={12} 
                            fill={Math.round(product.rating) >= s ? 'var(--accent-gold)' : 'none'} 
                          />
                        ))}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {product.rating} Index ({reviews[product.id]?.length || 0} reviews)
                      </span>
                    </div>

                    {/* Sizing Selector Feature */}
                    <div style={{ margin: '0.8rem 0 1rem 0', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>
                        Select Atelier Fit:
                      </span>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {product.category === 'footwear' ? (
                          ['UK 8', 'UK 9', 'UK 10'].map((sz) => (
                            <button
                              key={sz}
                              className={`qty-btn`}
                              style={{ 
                                borderRadius: '4px', 
                                width: 'auto', 
                                padding: '0.2rem 0.6rem', 
                                height: 'auto',
                                fontSize: '0.75rem',
                                background: selectedSizes[product.id] === sz ? 'var(--accent-gold)' : 'transparent',
                                color: selectedSizes[product.id] === sz ? 'var(--bg-deep)' : '#fff',
                                borderColor: selectedSizes[product.id] === sz ? 'var(--accent-gold)' : 'rgba(197, 168, 128, 0.2)'
                              }}
                              onClick={() => handleSizeChange(product.id, sz)}
                            >
                              {sz}
                            </button>
                          ))
                        ) : (
                          ['Small', 'Medium', 'Large', 'Bespoke Fit'].map((sz) => (
                            <button
                              key={sz}
                              className={`qty-btn`}
                              style={{ 
                                borderRadius: '4px', 
                                width: 'auto', 
                                padding: '0.2rem 0.6rem', 
                                height: 'auto',
                                fontSize: '0.75rem',
                                background: selectedSizes[product.id] === sz ? 'var(--accent-gold)' : 'transparent',
                                color: selectedSizes[product.id] === sz ? 'var(--bg-deep)' : '#fff',
                                borderColor: selectedSizes[product.id] === sz ? 'var(--accent-gold)' : 'rgba(197, 168, 128, 0.2)'
                              }}
                              onClick={() => handleSizeChange(product.id, sz)}
                            >
                              {sz}
                            </button>
                          ))
                        )}
                      </div>
                    </div>

                  </div>
                  <div className="card-bottom" style={{ borderTop: '1px solid rgba(197, 168, 128, 0.08)', paddingTop: '0.8rem' }}>
                    <div className="price">₹{product.price.toLocaleString('en-IN')}</div>
                    <button className="add-cart-btn" onClick={() => addToCart(product)}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Cart Drawer */}
      <div className={`cart-backdrop ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Shopping Bag</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
              No garments loaded.
            </div>
          ) : (
            cart.map((item) => {
              return (
                <div className="cart-item" key={`${item.id}-${item.selectedSize}`}>
                  <div className="cart-item-image" style={{ overflow: 'hidden' }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginBottom: '0.1rem' }}>
                      Size: {item.selectedSize}
                    </div>
                    <div className="item-price">₹{item.price.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.selectedSize, -1)}>
                      <Minus size={10} />
                    </button>
                    <span className="qty-val">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.selectedSize, 1)}>
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            {/* Promo Code Form Area */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <input 
                type="text" 
                placeholder="PROMO CODE (DSHOP20 / FESTIVE10)" 
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{ 
                  flex: 1, 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(197, 168, 128, 0.15)', 
                  color: '#fff', 
                  padding: '0.5rem', 
                  fontSize: '0.75rem',
                  outline: 'none'
                }} 
              />
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
              >
                Apply
              </button>
            </form>

            {promoErrorMsg && (
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', display: 'block', marginBottom: '0.4rem' }}>
                {promoErrorMsg}
              </span>
            )}

            {appliedPromoName && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Tag size={12} /> {appliedPromoName}
                </span>
                <button 
                  type="button" 
                  onClick={handleRemovePromo}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', cursor: 'pointer' }}
                >
                  [Remove]
                </button>
              </div>
            )}

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>

            {discountAmount > 0 && (
              <div className="summary-row" style={{ color: 'var(--accent-gold)' }}>
                <span>Coupon Discount</span>
                <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="summary-row text-dim">
              <span>Tailoring & Indian Shipping</span>
              <span>COMPLIMENTARY</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total-row">
              <span>Total Investment</span>
              <span>₹{cartFinalTotal.toLocaleString('en-IN')}</span>
            </div>
            <button 
              className="btn btn-primary btn-block"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            >
              Initialize Luxury Checkout
            </button>
          </div>
        )}
      </aside>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="checkout-backdrop">
          <div className="checkout-modal-content" style={{ width: isSuccess ? '550px' : '500px' }}>
            <div className="modal-header">
              <h3>Secure Checkout Portal</h3>
              <button className="close-btn" onClick={handleCloseCheckout}>
                <X size={20} />
              </button>
            </div>

            {!isSuccess ? (
              <>
                <div className="checkout-steps">
                  <span className={`step ${checkoutStep === 1 ? 'active' : ''}`}>1. Shipping Info</span>
                  <span className={`step ${checkoutStep === 2 ? 'active' : ''}`}>2. Verification</span>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="checkout-form">
                  {checkoutStep === 1 ? (
                    <>
                      <div className="form-group">
                        <label>Atelier Signature (Email)</label>
                        <input 
                          type="email" 
                          required 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@dshop.in"
                        />
                      </div>
                      <div className="form-group">
                        <label>Delivery Destination (Address)</label>
                        <input 
                          type="text" 
                          required 
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Bandra West, Mumbai, Maharashtra" 
                        />
                      </div>
                      <div className="form-group">
                        <label>Payment Mode</label>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                          <button 
                            type="button" 
                            className={`btn ${paymentMethod === 'upi' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => { setPaymentMethod('upi'); setPaymentDetail(''); }}
                            style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                          >
                            UPI (GPay / PhonePe)
                          </button>
                          <button 
                            type="button" 
                            className={`btn ${paymentMethod === 'card' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => { setPaymentMethod('card'); setPaymentDetail(''); }}
                            style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                          >
                            Credit / Debit Card
                          </button>
                        </div>
                        <input 
                          type="text" 
                          required 
                          value={paymentDetail}
                          onChange={(e) => setPaymentDetail(e.target.value)}
                          placeholder={paymentMethod === 'upi' ? 'yourname@okhdfcbank' : 'XXXX-XXXX-XXXX-XXXX'} 
                        />
                      </div>
                      <button 
                        type="button" 
                        className="btn btn-primary btn-block"
                        onClick={handleNextStep}
                      >
                        Authorize & Proceed
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="sync-progress-container">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${syncProgress}%` }}></div>
                        </div>
                        <p className="sync-status">{syncStatusText} ({syncProgress}%)</p>
                      </div>
                      {syncProgress >= 100 && (
                        <button type="submit" className="btn btn-primary btn-block">
                          Confirm Secure Order
                        </button>
                      )}
                    </>
                  )}
                </form>
              </>
            ) : (
              <div className="success-display">
                <div className="success-icon-wrap">
                  <Check size={28} style={{ color: 'var(--accent-gold)' }} />
                </div>
                <h4>Garment Order Successful</h4>
                
                {/* Immersive Order Tracking Panel Upgrade */}
                <div style={{ 
                  width: '100%', 
                  background: 'rgba(255, 255, 255, 0.01)', 
                  border: '1px solid rgba(197, 168, 128, 0.12)', 
                  padding: '1.2rem', 
                  borderRadius: '6px',
                  textAlign: 'left',
                  margin: '0.5rem 0'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', fontSize: '0.8rem' }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Order ID: </span>
                      <span style={{ color: '#fff', fontWeight: '600' }}>{orderReference}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Tracking ID: </span>
                      <span style={{ color: 'var(--accent-gold)', fontWeight: '600' }}>{trackingId}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem' }}>
                    <Truck size={16} style={{ color: 'var(--accent-gold)' }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#fff' }}>
                      Status: {trackingStep === 1 ? 'Order Registered' :
                               trackingStep === 2 ? 'Atelier Fabric Allocation' :
                               trackingStep === 3 ? 'Bespoke Tailoring & Stitching' :
                               trackingStep === 4 ? 'Inspected by Master Tailor' :
                               'Handed over to Blue Dart India'}
                    </span>
                  </div>

                  {/* Visual Timeline Stepper */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '0 0.2rem' }}>
                    {/* Stepper bar line background */}
                    <div style={{ position: 'absolute', top: '10px', left: 0, right: 0, height: '2px', background: 'rgba(197, 168, 128, 0.1)', zIndex: 1 }}></div>
                    <div style={{ position: 'absolute', top: '10px', left: 0, width: `${(trackingStep - 1) * 25}%`, height: '2px', background: 'var(--accent-gold)', zIndex: 2, transition: 'width 0.4s ease' }}></div>

                    {[1, 2, 3, 4, 5].map((st) => (
                      <div key={st} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3, width: '20%' }}>
                        <div style={{ 
                          width: '22px', 
                          height: '22px', 
                          borderRadius: '50%', 
                          background: trackingStep >= st ? 'var(--accent-gold)' : 'var(--bg-deep)', 
                          border: trackingStep >= st ? '1px solid var(--accent-gold)' : '1px solid rgba(197, 168, 128, 0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.65rem',
                          color: trackingStep >= st ? 'var(--bg-deep)' : 'var(--text-muted)',
                          fontWeight: '700',
                          transition: 'all 0.3s ease'
                        }}>
                          {trackingStep > st ? '✓' : st}
                        </div>
                        <span style={{ fontSize: '0.6rem', color: trackingStep >= st ? '#fff' : 'var(--text-muted)', textAlign: 'center', marginTop: '0.4rem', letterSpacing: '0.5px' }}>
                          {st === 1 ? 'Registered' :
                           st === 2 ? 'Fabric' :
                           st === 3 ? 'Tailoring' :
                           st === 4 ? 'Checked' :
                           'Shipped'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Simulate Tracking Button */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '0.8rem', borderTop: '1px solid rgba(197, 168, 128, 0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      <Info size={12} />
                      <span>Simulate real-time partner update</span>
                    </div>
                    <button 
                      type="button" 
                      className="btn btn-secondary" 
                      onClick={simulateTrackingUpdate}
                      style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', gap: '0.4rem' }}
                    >
                      <RotateCw size={12} /> Update Status
                    </button>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Your premium custom sizing has been registered successfully. Destination delivery: {address}. Insured dispatch managed by Blue Dart Express India.
                </p>
                <button className="btn btn-secondary btn-block" style={{ marginTop: '0.5rem' }} onClick={handleCloseCheckout}>
                  Return to Storefront
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lookbook Modal */}
      {isLookbookOpen && (
        <div className="checkout-backdrop" style={{ zIndex: 400 }}>
          <div className="checkout-modal-content" style={{ width: '600px', maxWidth: '95%', padding: '2rem' }}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'var(--font-title)', letterSpacing: '2px', textTransform: 'uppercase' }}>Seasonal Lookbook</h3>
              <button className="close-btn" onClick={() => setIsLookbookOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div style={{ 
              position: 'relative', 
              height: '420px', 
              background: '#070709', 
              border: '1px solid rgba(197, 168, 128, 0.15)', 
              marginTop: '1rem', 
              overflow: 'hidden' 
            }}>
              <img 
                src={LOOKBOOK_SLIDES[currentLookbookIndex].image} 
                alt={LOOKBOOK_SLIDES[currentLookbookIndex].title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <div style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0, 
                background: 'linear-gradient(transparent, rgba(15, 15, 18, 0.95))', 
                padding: '2rem 1.5rem', 
                textAlign: 'center' 
              }}>
                <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', color: '#fff', marginBottom: '0.4rem', fontWeight: '300', letterSpacing: '1px' }}>
                  {LOOKBOOK_SLIDES[currentLookbookIndex].title}
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                  {LOOKBOOK_SLIDES[currentLookbookIndex].caption}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem' }}>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.5rem 1.2rem', fontSize: '0.75rem', letterSpacing: '1.5px' }}
                onClick={() => setCurrentLookbookIndex((prev) => (prev === 0 ? LOOKBOOK_SLIDES.length - 1 : prev - 1))}
              >
                Previous
              </button>
              <span style={{ fontSize: '0.85rem', letterSpacing: '1px', color: 'var(--text-muted)' }}>
                {currentLookbookIndex + 1} / {LOOKBOOK_SLIDES.length}
              </span>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.5rem 1.2rem', fontSize: '0.75rem', letterSpacing: '1.5px' }}
                onClick={() => setCurrentLookbookIndex((prev) => (prev === LOOKBOOK_SLIDES.length - 1 ? 0 : prev + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Details & Interactive Review Modal Feature */}
      {selectedDetailProduct && (
        <div className="checkout-backdrop" style={{ zIndex: 450 }}>
          <div className="checkout-modal-content" style={{ width: '700px', maxWidth: '95%', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div className="modal-header">
              <h3 style={{ fontFamily: 'var(--font-title)', letterSpacing: '1.5px' }}>Atelier Details</h3>
              <button className="close-btn" onClick={() => setSelectedDetailProduct(null)}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem', marginTop: '1rem' }}>
              <div>
                <div style={{ border: '1px solid rgba(197, 168, 128, 0.15)', height: '260px', overflow: 'hidden' }}>
                  <img 
                    src={selectedDetailProduct.image} 
                    alt={selectedDetailProduct.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                <h4 style={{ fontFamily: 'var(--font-title)', marginTop: '1rem', color: '#fff', fontWeight: '400' }}>
                  {selectedDetailProduct.name}
                </h4>
                <div style={{ color: 'var(--accent-gold)', fontSize: '1.25rem', marginTop: '0.4rem', fontFamily: 'var(--font-body)' }}>
                  ₹{selectedDetailProduct.price.toLocaleString('en-IN')}
                </div>
              </div>

              <div>
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1.5px', marginBottom: '0.4rem' }}>
                  Garment Specification
                </h5>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                  {selectedDetailProduct.description}
                </p>

                {/* Reviews Section */}
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1.5px', marginBottom: '0.8rem', borderTop: '1px solid rgba(197, 168, 128, 0.1)', paddingTop: '1rem' }}>
                  Customer Dialog ({reviews[selectedDetailProduct.id]?.length || 0})
                </h5>

                <div style={{ maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
                  {(!reviews[selectedDetailProduct.id] || reviews[selectedDetailProduct.id].length === 0) ? (
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No statements logged yet. Be the first to catalog your feedback.</span>
                  ) : (
                    reviews[selectedDetailProduct.id].map((rev, i) => (
                      <div key={i} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.03)', paddingBottom: '0.6rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff' }}>{rev.author}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                        </div>
                        <div style={{ display: 'flex', color: 'var(--accent-gold)', marginBottom: '0.3rem' }}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={10} fill={rev.rating >= s ? 'var(--accent-gold)' : 'none'} />
                          ))}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>"{rev.comment}"</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Review Form */}
                <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', borderTop: '1px solid rgba(197, 168, 128, 0.1)', paddingTop: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px' }}>
                    Submit Customer Signature
                  </span>
                  
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text" 
                      required 
                      placeholder="Your Name" 
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      style={{ flex: 1, background: 'transparent', border: '1px solid rgba(197, 168, 128, 0.2)', padding: '0.5rem', color: '#fff', fontSize: '0.8rem', outline: 'none' }}
                    />
                    
                    {/* Star Rating input */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', padding: '0 0.5rem', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
                      {[1, 2, 3, 4, 5].map((st) => (
                        <Star 
                          key={st} 
                          size={14} 
                          fill={newReviewRating >= st ? 'var(--accent-gold)' : 'none'} 
                          style={{ cursor: 'pointer', color: 'var(--accent-gold)' }}
                          onClick={() => setNewReviewRating(st)}
                        />
                      ))}
                    </div>
                  </div>

                  <textarea 
                    required 
                    placeholder="Provide bespoke fit details..." 
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    rows={2}
                    style={{ background: 'transparent', border: '1px solid rgba(197, 168, 128, 0.2)', padding: '0.5rem', color: '#fff', fontSize: '0.8rem', outline: 'none', resize: 'none', fontFamily: 'var(--font-body)' }}
                  />

                  <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem', fontSize: '0.75rem', justifyContent: 'center' }}>
                    Submit Feedback
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="main-footer">
        <p>&copy; 2026 DShop COUTURE INDIA. COMPLIMENTARY INSURED PAN-INDIA SHIPPING.</p>
      </footer>
    </>
  );
}
