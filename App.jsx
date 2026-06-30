import React, { useState, useEffect } from 'react';

// Main App Component
const AngelsnBratsApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [showLoginModal, setShowLoginModal] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  // Fetch menu
  useEffect(() => {
    if (currentPage === 'menu' || currentPage === 'order') {
      fetchMenu();
    }
  }, [currentPage]);

  const fetchMenu = async () => {
    try {
      const response = await fetch(`${API_URL}/menu`);
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });
      const data = await response.json();
      if (data.token) {
        setUser(data.user);
        localStorage.setItem('token', data.token);
        setShowLoginModal(false);
        setLoginData({ email: '', password: '' });
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    setCurrentPage('home');
  };

  // Add to Cart
  const addToCart = (item) => {
    const existingItem = cart.find(c => c._id === item._id);
    if (existingItem) {
      setCart(cart.map(c => 
        c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Remove from Cart
  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item._id !== itemId));
  };

  // Update Cart Quantity
  const updateCartQuantity = (itemId, quantity) => {
    if (quantity === 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item => 
        item._id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  // Calculate Cart Total
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={styles.appContainer}>
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        user={user}
        setShowLoginModal={setShowLoginModal}
        handleLogout={handleLogout}
        cartItemCount={cart.length}
      />

      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          loginData={loginData}
          setLoginData={setLoginData}
          handleLogin={handleLogin}
        />
      )}

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'menu' && <MenuPage menuItems={menuItems} onAddToCart={addToCart} />}
      {currentPage === 'reservation' && <ReservationPage user={user} setShowLoginModal={setShowLoginModal} />}
      {currentPage === 'order' && (
        <OrderPage 
          user={user} 
          menuItems={menuItems} 
          cart={cart}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onUpdateQuantity={updateCartQuantity}
          cartTotal={cartTotal}
          setShowLoginModal={setShowLoginModal}
        />
      )}
      {currentPage === 'play-area' && <PlayAreaPage user={user} setShowLoginModal={setShowLoginModal} />}
    </div>
  );
};

// Navigation Component
const Navigation = ({ currentPage, setCurrentPage, user, setShowLoginModal, handleLogout, cartItemCount }) => (
  <nav style={styles.nav}>
    <div style={styles.navContainer}>
      <div style={styles.logo} onClick={() => setCurrentPage('home')}>
        🎪 Angels n Brats
      </div>
      <div style={styles.navLinks}>
        <NavLink label="Home" page="home" currentPage={currentPage} onClick={() => setCurrentPage('home')} />
        <NavLink label="Menu" page="menu" currentPage={currentPage} onClick={() => setCurrentPage('menu')} />
        <NavLink label="Reserve Table" page="reservation" currentPage={currentPage} onClick={() => setCurrentPage('reservation')} />
        <NavLink label="Play Area" page="play-area" currentPage={currentPage} onClick={() => setCurrentPage('play-area')} />
        <NavLink label="Order" page="order" currentPage={currentPage} onClick={() => setCurrentPage('order')} />
      </div>
      <div style={styles.navRight}>
        {user ? (
          <>
            <span style={styles.userGreeting}>Hi, {user.name}!</span>
            <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button style={styles.loginBtn} onClick={() => setShowLoginModal(true)}>Login</button>
        )}
      </div>
    </div>
  </nav>
);

const NavLink = ({ label, page, currentPage, onClick }) => (
  <a 
    style={{
      ...styles.navLink,
      ...(currentPage === page ? styles.navLinkActive : {})
    }}
    onClick={onClick}
  >
    {label}
  </a>
);

// Login Modal
const LoginModal = ({ onClose, loginData, setLoginData, handleLogin }) => (
  <div style={styles.modal}>
    <div style={styles.modalContent}>
      <button style={styles.closeBtn} onClick={onClose}>✕</button>
      <h2 style={{ marginBottom: '1.5rem' }}>Login to Your Account</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={loginData.email}
          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={loginData.password}
          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.submitBtn}>Login</button>
      </form>
    </div>
  </div>
);

// Home Page
const HomePage = () => (
  <div>
    <section style={styles.hero}>
      <div style={styles.heroContent}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Welcome to Angels n Brats</h1>
        <p style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>A playful cafe where kids play, families dine, and memories are made</p>
      </div>
    </section>

    <section style={styles.featuresSection}>
      <div style={styles.featuresGrid}>
        <FeatureCard icon="🎮" title="Dedicated Play Area" desc="Safe, supervised play space" />
        <FeatureCard icon="🌆" title="Rooftop Terrace" desc="Dine with a beautiful view" />
        <FeatureCard icon="👨‍🍳" title="Quality Cuisine" desc="Food that delights everyone" />
        <FeatureCard icon="🏪" title="Premium Location" desc="At Good Earth City Center" />
      </div>
    </section>

    <section style={styles.infoSection}>
      <h2 style={styles.sectionTitle}>Visit Us Today</h2>
      <div style={styles.infoGrid}>
        <InfoCard title="📍 Location" content="Shop 227, Good Earth City Centre, Sector 50, Gurgaum" />
        <InfoCard title="🕐 Hours" content="12:00 PM - 10:00 PM (Daily)" />
        <InfoCard title="📞 Phone" content="+91 9321 085516" />
        <InfoCard title="💰 Price Range" content="₹400 - ₹1,200 per person" />
      </div>
    </section>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div style={styles.featureCard}>
    <div style={{ fontSize: '3rem' }}>{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

const InfoCard = ({ title, content }) => (
  <div style={styles.infoCard}>
    <h3>{title}</h3>
    <p>{content}</p>
  </div>
);

// Menu Page
const MenuPage = ({ menuItems, onAddToCart }) => {
  const categories = ['All', 'Pizza', 'Burger', 'Salad', 'Beverage', 'Dessert'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.pageTitle}>Our Menu</h1>
      
      <div style={styles.categoryFilter}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              ...styles.categoryBtn,
              ...(selectedCategory === cat ? styles.categoryBtnActive : {})
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.menuGrid}>
        {filteredItems.map(item => (
          <MenuItem key={item._id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

const MenuItem = ({ item, onAddToCart }) => (
  <div style={styles.menuItem}>
    <div style={styles.menuItemImage}>{item.category === 'Pizza' ? '🍕' : item.category === 'Burger' ? '🍔' : item.category === 'Salad' ? '🥗' : item.category === 'Beverage' ? '☕' : '🍰'}</div>
    <h3>{item.name}</h3>
    <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.description}</p>
    <div style={styles.menuItemFooter}>
      <span style={styles.price}>₹{item.price}</span>
      <button style={styles.addBtn} onClick={() => onAddToCart(item)}>Add</button>
    </div>
  </div>
);

// Reservation Page
const ReservationPage = ({ user, setShowLoginModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    specialRequests: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', date: '', time: '19:00', guests: '2', specialRequests: '' });
      }
    } catch (error) {
      console.error('Reservation error:', error);
    }
  };

  if (submitted) {
    return (
      <div style={styles.successMessage}>
        <h2>✓ Reservation Confirmed!</h2>
        <p>We've received your reservation. Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.pageTitle}>Reserve Your Table</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="time"
          value={formData.time}
          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          style={styles.input}
          required
        />
        <select
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
          style={styles.input}
          required
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
        </select>
        <textarea
          placeholder="Special Requests (Optional)"
          value={formData.specialRequests}
          onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
          style={styles.textarea}
          rows="4"
        />
        <button type="submit" style={styles.submitBtn}>Confirm Reservation</button>
      </form>
    </div>
  );
};

// Play Area Booking Page
const PlayAreaPage = ({ user, setShowLoginModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    startTime: '12:00',
    durationHours: '1',
    childrenCount: '1'
  });
  const [submitted, setSubmitted] = useState(false);

  const pricePerHour = 399;
  const totalPrice = parseInt(formData.durationHours) * pricePerHour;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/play-area-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, totalPrice })
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', email: '', date: '', startTime: '12:00', durationHours: '1', childrenCount: '1' });
      }
    } catch (error) {
      console.error('Play area booking error:', error);
    }
  };

  if (submitted) {
    return (
      <div style={styles.successMessage}>
        <h2>✓ Play Area Booking Confirmed!</h2>
        <p>Your play area booking has been confirmed. Socks are mandatory!</p>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.pageTitle}>Book Play Area</h1>
      <div style={styles.playAreaInfo}>
        <p><strong>₹{pricePerHour}</strong> per hour + taxes</p>
        <p>Operating Hours: 12:00 PM - 9:00 PM</p>
        <p style={{ color: '#FF6B6B', fontWeight: 'bold' }}>✓ Socks are mandatory!</p>
      </div>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Child's Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="tel"
          placeholder="Contact Number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          style={styles.input}
          required
        />
        <input
          type="time"
          value={formData.startTime}
          onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
          style={styles.input}
          required
        />
        <select
          value={formData.durationHours}
          onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
          style={styles.input}
          required
        >
          {[1, 2, 3, 4, 5].map(h => <option key={h} value={h}>{h} Hour{h > 1 ? 's' : ''}</option>)}
        </select>
        <select
          value={formData.childrenCount}
          onChange={(e) => setFormData({ ...formData, childrenCount: e.target.value })}
          style={styles.input}
          required
        >
          {[1, 2, 3, 4, 5].map(c => <option key={c} value={c}>{c} Child{c > 1 ? 'ren' : ''}</option>)}
        </select>
        <div style={styles.priceDisplay}>
          <span>Total Price:</span>
          <span style={styles.priceHighlight}>₹{totalPrice} + taxes</span>
        </div>
        <button type="submit" style={styles.submitBtn}>Confirm Booking</button>
      </form>
    </div>
  );
};

// Order Page
const OrderPage = ({ user, menuItems, cart, onAddToCart, onRemoveFromCart, onUpdateQuantity, cartTotal, setShowLoginModal }) => {
  const [orderType, setOrderType] = useState('dine-in');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    address: ''
  });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map(item => ({ menuItemId: item._id, quantity: item.quantity, price: item.price })),
          totalPrice: cartTotal,
          orderType,
          phone: formData.phone,
          address: formData.address
        })
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ phone: '', address: '' });
      }
    } catch (error) {
      console.error('Order error:', error);
    }
  };

  if (submitted) {
    return (
      <div style={styles.successMessage}>
        <h2>✓ Order Placed Successfully!</h2>
        <p>Your order has been received. We'll prepare it shortly!</p>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.pageTitle}>Place Your Order</h1>
      
      <div style={styles.orderLayout}>
        <div style={styles.orderMenu}>
          <h2>Select Items</h2>
          <div style={styles.menuGrid}>
            {menuItems.map(item => (
              <MenuItem key={item._id} item={item} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>

        <div style={styles.orderSummary}>
          <h2>Order Summary</h2>
          
          <div style={styles.orderTypeSelector}>
            {['dine-in', 'takeaway', 'delivery'].map(type => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                style={{
                  ...styles.orderTypeBtn,
                  ...(orderType === type ? styles.orderTypeBtnActive : {})
                }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {cart.length === 0 ? (
            <p style={{ color: '#999', textAlign: 'center', padding: '2rem 0' }}>Add items to your cart</p>
          ) : (
            <>
              <div style={styles.cartItems}>
                {cart.map(item => (
                  <div key={item._id} style={styles.cartItem}>
                    <div>
                      <h4>{item.name}</h4>
                      <p>₹{item.price}</p>
                    </div>
                    <div style={styles.quantityControl}>
                      <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}>+</button>
                    </div>
                    <div>
                      <p>₹{item.price * item.quantity}</p>
                      <button style={styles.removeBtn} onClick={() => onRemoveFromCart(item._id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={styles.cartTotal}>
                <span>Total:</span>
                <span style={styles.totalAmount}>₹{cartTotal}</span>
              </div>

              <form onSubmit={handlePlaceOrder} style={styles.orderForm}>
                <input
                  type="tel"
                  placeholder="Contact Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={styles.input}
                  required
                />
                {orderType === 'delivery' && (
                  <textarea
                    placeholder="Delivery Address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    style={styles.textarea}
                    required
                  />
                )}
                <button type="submit" style={styles.placeOrderBtn}>Place Order - ₹{cartTotal}</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles
const styles = {
  appContainer: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f8f5f1',
    color: '#2c3e50',
    minHeight: '100vh',
  },
  nav: {
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 5%',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  logo: {
    fontSize: '1.8rem',
    fontWeight: '700',
    cursor: 'pointer',
    color: '#2D5A7B',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
  },
  navLink: {
    textDecoration: 'none',
    color: '#2c3e50',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.3s',
  },
  navLinkActive: {
    color: '#FF6B6B',
    borderBottom: '2px solid #FF6B6B',
    paddingBottom: '0.5rem',
  },
  navRight: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  userGreeting: {
    fontWeight: '500',
  },
  loginBtn: {
    padding: '0.7rem 1.5rem',
    backgroundColor: '#FF6B6B',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background 0.3s',
  },
  logoutBtn: {
    padding: '0.7rem 1.5rem',
    backgroundColor: '#e0e0e0',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background 0.3s',
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    width: '90%',
    maxWidth: '400px',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
  },
  hero: {
    background: 'linear-gradient(135deg, #2D5A7B 0%, #1E3A52 100%)',
    color: 'white',
    padding: '6rem 5%',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  featuresSection: {
    padding: '4rem 5%',
    backgroundColor: 'white',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  featureCard: {
    backgroundColor: '#f8f5f1',
    padding: '2rem',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'transform 0.3s',
  },
  infoSection: {
    padding: '4rem 5%',
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    color: '#2D5A7B',
    marginBottom: '3rem',
    textAlign: 'center',
    fontWeight: '700',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  infoCard: {
    backgroundColor: '#f0f4f8',
    padding: '2rem',
    borderRadius: '10px',
  },
  pageContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 5%',
    backgroundColor: 'white',
  },
  pageTitle: {
    fontSize: '2.5rem',
    color: '#2D5A7B',
    marginBottom: '2rem',
    textAlign: 'center',
    fontWeight: '700',
  },
  categoryFilter: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  categoryBtn: {
    padding: '0.7rem 1.5rem',
    border: '2px solid #FFB984',
    backgroundColor: 'white',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s',
  },
  categoryBtnActive: {
    backgroundColor: '#FFB984',
    color: 'white',
  },
  menuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '2rem',
  },
  menuItem: {
    backgroundColor: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    padding: '1.5rem',
    textAlign: 'center',
    transition: 'all 0.3s',
    cursor: 'pointer',
  },
  menuItemImage: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  menuItemFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#FF6B6B',
  },
  addBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#FF6B6B',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background 0.3s',
  },
  form: {
    maxWidth: '600px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  input: {
    padding: '0.9rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'inherit',
  },
  textarea: {
    padding: '0.9rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  submitBtn: {
    padding: '1rem',
    backgroundColor: '#FF6B6B',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  successMessage: {
    maxWidth: '600px',
    margin: '5rem auto',
    padding: '3rem',
    backgroundColor: '#e8f5e9',
    borderRadius: '12px',
    textAlign: 'center',
    borderLeft: '4px solid #4caf50',
  },
  playAreaInfo: {
    backgroundColor: '#fff3e0',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  priceDisplay: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
    backgroundColor: '#f0f4f8',
    borderRadius: '8px',
    fontWeight: '600',
  },
  priceHighlight: {
    color: '#FF6B6B',
    fontSize: '1.2rem',
  },
  orderLayout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
  },
  orderMenu: {
    minHeight: '400px',
  },
  orderSummary: {
    backgroundColor: '#f8f5f1',
    padding: '1.5rem',
    borderRadius: '12px',
    height: 'fit-content',
    position: 'sticky',
    top: '100px',
  },
  orderTypeSelector: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  orderTypeBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: 'white',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s',
  },
  orderTypeBtnActive: {
    backgroundColor: '#FF6B6B',
    color: 'white',
    borderColor: '#FF6B6B',
  },
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  cartItem: {
    backgroundColor: 'white',
    padding: '1rem',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
  },
  quantityControl: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  removeBtn: {
    padding: '0.3rem 0.6rem',
    backgroundColor: '#ffebee',
    color: '#FF6B6B',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.75rem',
  },
  cartTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '1.1rem',
    marginBottom: '1rem',
  },
  totalAmount: {
    color: '#FF6B6B',
  },
  orderForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  placeOrderBtn: {
    padding: '1rem',
    backgroundColor: '#2D5A7B',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'background 0.3s',
    fontSize: '1rem',
  },
};

export default AngelsnBratsApp;
