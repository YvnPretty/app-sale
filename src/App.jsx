import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';

// --------- Animations ---------
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

// --------- Styled Components (F21 Style) ---------
const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: white;
  font-family: 'Inter', sans-serif;
`;

const PromoBar = styled.div`
  background: #000;
  color: white;
  text-align: center;
  padding: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: white;
  border-bottom: 1px solid #e5e5e5;
`;

const NavMain = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-family: 'Oswald', sans-serif;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 2px;
  background: black;
  color: white;
  padding: 4px 12px;
  text-transform: uppercase;
  text-decoration: none;
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 32px;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledLink = styled(Link)`
  font-family: 'Oswald', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: black;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  position: relative;
  
  &:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  ${props => props.$active && css`
    text-decoration: underline;
    text-underline-offset: 4px;
    font-weight: 700;
  `}
`;

const Icons = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const IconBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  padding: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UserAvatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #000;
  color: white;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-family: 'Oswald', sans-serif;
`;

const BadgeCount = styled.span`
  position: absolute;
  top: -5px;
  right: -8px;
  background: #d0021b;
  color: white;
  font-size: 10px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
`;

const Hero = styled.section`
  position: relative;
  height: 600px;
  width: 100%;
  background-image: url('/images/hero-banner.png');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.1);
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
`;

const HeroTitle = styled.h1`
  font-size: 64px;
  margin: 0 0 16px 0;
  line-height: 1;
  font-family: 'Oswald', sans-serif;
  
  @media (max-width: 768px) {
    font-size: 42px;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 18px;
  margin: 0 0 32px 0;
  font-weight: 300;
  letter-spacing: 1px;
`;

const CtaButton = styled(Link)`
  background: white;
  color: black;
  border: none;
  padding: 16px 48px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s;
  text-decoration: none;
  display: inline-block;
  font-family: 'Oswald', sans-serif;
  letter-spacing: 1px;
  
  &:hover {
    transform: scale(1.05);
    background: #f2f2f2;
  }
`;

const Section = styled.section`
  max-width: 1440px;
  margin: 60px auto;
  padding: 0 24px;
  width: 100%;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h2`
  font-size: 32px;
  margin: 0;
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ProductCard = styled.div`
  position: relative;
  cursor: pointer;
  group: hover;
  
  &:hover .quick-add {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ImgWrapper = styled.div`
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
  background: #f7f7f7;
`;

const ProductImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
  
  ${ProductCard}:hover & {
    transform: scale(1.05);
  }
`;

const QuickAddBtn = styled.button`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(255,255,255,0.95);
  border: none;
  padding: 14px;
  font-size: 12px;
  font-weight: 700;
  opacity: 0;
  transform: translateY(100%);
  transition: all 0.3s ease;
  cursor: pointer;
  font-family: 'Oswald', sans-serif;
  letter-spacing: 1px;
  
  &:hover {
    background: black;
    color: white;
  }
`;

const ProductInfo = styled.div`
  padding: 12px 0;
  text-align: left;
`;

const ProductTitle = styled.h3`
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 400;
  margin: 0 0 4px 0;
  color: #333;
`;

const ProductPrice = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: black;
`;

const Tag = styled.span`
  position: absolute;
  top: 10px;
  left: 10px;
  background: #d0021b;
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  text-transform: uppercase;
  font-family: 'Oswald', sans-serif;
`;

const Footer = styled.footer`
  background: #f7f7f7;
  padding: 60px 24px 20px;
  margin-top: auto;
`;

const FooterGrid = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  margin-bottom: 60px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FooterTitle = styled.h4`
  font-family: 'Oswald', sans-serif;
  font-size: 14px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 1px;
`;

const FooterLink = styled.a`
  font-size: 13px;
  color: #666;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const Copyright = styled.div`
  text-align: center;
  font-size: 11px;
  color: #999;
  border-top: 1px solid #e5e5e5;
  padding-top: 20px;
`;

// Modal Styles
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: ${fadeIn} 0.3s ease-out;
`;

const ModalContent = styled.div`
  background: white;
  width: 100%;
  max-width: 450px;
  padding: 40px;
  position: relative;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
`;

const InputGroup = styled.div`
  position: relative;
  margin-bottom: 20px;
  text-align: left;
`;

const InputLabel = styled.label`
  position: absolute;
  left: 14px;
  top: ${props => props.$active ? '-10px' : '14px'};
  background: white;
  padding: 0 4px;
  font-size: ${props => props.$active ? '11px' : '14px'};
  color: ${props => props.$error ? '#d0021b' : '#666'};
  transition: all 0.2s ease;
  pointer-events: none;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  border: 1px solid ${props => props.$error ? '#d0021b' : '#ccc'};
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  border-radius: 0;
  
  &:focus {
    border-color: ${props => props.$error ? '#d0021b' : 'black'};
    outline: none;
  }
  
  ${props => props.$error && css`
    animation: ${shake} 0.3s ease-in-out;
  `}
`;

const ErrorMsg = styled.span`
  color: #d0021b;
  font-size: 11px;
  position: absolute;
  bottom: -18px;
  left: 0;
`;

const BlackBtn = styled.button`
  width: 100%;
  background: black;
  color: white;
  padding: 16px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  margin-top: 12px;
  font-family: 'Oswald', sans-serif;
  letter-spacing: 1px;
  
  &:hover {
    opacity: 0.8;
  }
`;

// --------- Data ---------
const SAMPLE_PRODUCTS = [
    { id: 's1', title: 'SMOCK CLASSIC WHITE', price: 399, sku: 'SMK-BL-01', stock: 12, category: 'BEST SELLER', gender: 'mujer', image: '/images/smock-classic.png' },
    { id: 's2', title: 'SMOCK PRO TECH NAVY', price: 549, sku: 'SMK-BL-02', stock: 8, category: 'NEW', gender: 'hombre', image: '/images/smock-pro.png' },
    { id: 's3', title: 'SMOCK KIDS ARTIST', price: 349, sku: 'SMK-KD-01', stock: 15, category: 'KIDS', gender: 'ninos', image: '/images/smock-kids.png' },
    { id: 's4', title: 'SMOCK ECO ORGANIC', price: 499, sku: 'SMK-EC-01', stock: 6, category: 'SUSTAINABLE', gender: 'mujer', image: '/images/smock-eco.png' },
    { id: 's5', title: 'SMOCK DELUXE EDITION', price: 699, sku: 'SMK-DX-01', stock: 4, category: 'PREMIUM', gender: 'hombre', image: '/images/smock-pro.png' },
    { id: 's6', title: 'SMOCK LIMITED PRINT', price: 459, sku: 'SMK-ES-01', stock: 10, category: 'LIMITED', gender: 'mujer', image: '/images/smock-kids.png' },
    { id: 's7', title: 'SMOCK ESSENTIAL GREY', price: 399, sku: 'SMK-GR-01', stock: 20, category: 'BASICS', gender: 'hombre', image: '/images/smock-classic.png' },
    { id: 's8', title: 'SMOCK SURGICAL BLUE', price: 599, sku: 'SMK-SG-01', stock: 5, category: 'PRO', gender: 'mujer', image: '/images/smock-pro.png' },
    // New Products
    { id: 's9', title: 'SMOCK PINK FASHION', price: 649, sku: 'SMK-PK-01', stock: 10, category: 'NEW', gender: 'mujer', image: '/images/smock-women-pink.png' },
    { id: 's10', title: 'SMOCK MEN BLACK ELITE', price: 799, sku: 'SMK-BK-01', stock: 5, category: 'PREMIUM', gender: 'hombre', image: '/images/smock-men-black.png' },
    { id: 's11', title: 'SMOCK KIDS DINO FUN', price: 429, sku: 'SMK-DN-01', stock: 20, category: 'KIDS', gender: 'ninos', image: '/images/smock-kids-dino.png' }
];

// --------- Components ---------

function Navbar({ cartCount, onOpenCart, onOpenLogin, user }) {
    const location = useLocation();

    return (
        <Header>
            <NavMain>
                <NavLinks>
                    <StyledLink to="/mujer" $active={location.pathname === '/mujer'}>MUJER</StyledLink>
                    <StyledLink to="/hombre" $active={location.pathname === '/hombre'}>HOMBRE</StyledLink>
                    <StyledLink to="/ninos" $active={location.pathname === '/ninos'}>NIÑOS</StyledLink>
                    <StyledLink to="/sale" style={{ color: '#d0021b' }}>SALE</StyledLink>
                </NavLinks>

                <Logo to="/">SMOCK SHOP</Logo>

                <Icons>
                    <IconBtn>🔍</IconBtn>
                    <IconBtn onClick={onOpenLogin}>
                        {user ? <UserAvatar>{user.name[0]}</UserAvatar> : '👤'}
                    </IconBtn>
                    <IconBtn onClick={onOpenCart}>
                        🛒
                        {cartCount > 0 && <BadgeCount>{cartCount}</BadgeCount>}
                    </IconBtn>
                </Icons>
            </NavMain>
        </Header>
    );
}

function ProductList({ products, title, addToCart }) {
    return (
        <Section>
            <SectionHeader>
                <Title>{title}</Title>
            </SectionHeader>

            {products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                    No se encontraron productos en esta categoría.
                </div>
            ) : (
                <Grid>
                    {products.map(p => (
                        <ProductCard key={p.id}>
                            <ImgWrapper>
                                <ProductImg src={p.image} alt={p.title} />
                                {['NEW', 'SALE', 'LIMITED'].includes(p.category) && <Tag>{p.category}</Tag>}
                                <QuickAddBtn className="quick-add" onClick={() => addToCart(p)}>
                                    AGREGAR RÁPIDO +
                                </QuickAddBtn>
                            </ImgWrapper>
                            <ProductInfo>
                                <ProductTitle>{p.title}</ProductTitle>
                                <ProductPrice>${p.price.toFixed(2)}</ProductPrice>
                            </ProductInfo>
                        </ProductCard>
                    ))}
                </Grid>
            )}
        </Section>
    );
}

function CategoryPage({ addToCart }) {
    const { category } = useParams();
    const title = category === 'mujer' ? 'COLECCIÓN MUJER' :
        category === 'hombre' ? 'COLECCIÓN HOMBRE' :
            category === 'ninos' ? 'NIÑOS & ESCOLAR' : 'OFERTAS';

    const filtered = category === 'sale'
        ? SAMPLE_PRODUCTS
        : SAMPLE_PRODUCTS.filter(p => p.gender === category);

    return <ProductList products={filtered} title={title} addToCart={addToCart} />;
}

function Home({ addToCart }) {
    return (
        <>
            <Hero>
                <HeroContent>
                    <HeroTitle>NUEVA COLECCIÓN</HeroTitle>
                    <HeroSubtitle>PROFESIONALISMO CON ESTILO</HeroSubtitle>
                    <CtaButton to="/mujer">COMPRAR AHORA</CtaButton>
                </HeroContent>
            </Hero>
            <ProductList products={SAMPLE_PRODUCTS.slice(0, 4)} title="LO MÁS VENDIDO" addToCart={addToCart} />

            <Section style={{ background: '#f7f7f7', padding: '60px 24px', textAlign: 'center' }}>
                <Title style={{ marginBottom: 16 }}>ÚNETE AL CLUB</Title>
                <p style={{ marginBottom: 24 }}>Recibe ofertas exclusivas y novedades.</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, maxWidth: 400, margin: '0 auto' }}>
                    <Input placeholder="Tu correo electrónico" style={{ margin: 0 }} />
                    <BlackBtn style={{ width: 'auto', margin: 0 }}>SUSCRIBIRSE</BlackBtn>
                </div>
            </Section>
        </>
    );
}

function SiteFooter() {
    return (
        <Footer>
            <FooterGrid>
                <FooterCol>
                    <FooterTitle>AYUDA</FooterTitle>
                    <FooterLink href="#">Envíos y Entregas</FooterLink>
                    <FooterLink href="#">Devoluciones</FooterLink>
                    <FooterLink href="#">Preguntas Frecuentes</FooterLink>
                    <FooterLink href="#">Contáctanos</FooterLink>
                </FooterCol>
                <FooterCol>
                    <FooterTitle>EMPRESA</FooterTitle>
                    <FooterLink href="#">Sobre Nosotros</FooterLink>
                    <FooterLink href="#">Carreras</FooterLink>
                    <FooterLink href="#">Responsabilidad Social</FooterLink>
                    <FooterLink href="#">Prensa</FooterLink>
                </FooterCol>
                <FooterCol>
                    <FooterTitle>SÍGUENOS</FooterTitle>
                    <FooterLink href="#">Instagram</FooterLink>
                    <FooterLink href="#">Facebook</FooterLink>
                    <FooterLink href="#">TikTok</FooterLink>
                    <FooterLink href="#">Pinterest</FooterLink>
                </FooterCol>
                <FooterCol>
                    <FooterTitle>LEGAL</FooterTitle>
                    <FooterLink href="#">Términos de Uso</FooterLink>
                    <FooterLink href="#">Política de Privacidad</FooterLink>
                    <FooterLink href="#">Mapa del Sitio</FooterLink>
                </FooterCol>
            </FooterGrid>
            <Copyright>© 2025 SMOCK SHOP. TODOS LOS DERECHOS RESERVADOS. | Developed by prettyvatt00</Copyright>
        </Footer>
    );
}

function LoginModal({ onClose, onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (isRegister && name.length < 2) newErrors.name = 'Ingresa tu nombre completo';
        if (!email.includes('@')) newErrors.email = 'Ingresa un email válido';
        if (password.length < 6) newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onLogin({ name: isRegister ? name : 'Usuario Demo', email });
            onClose();
        }
    };

    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={e => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 30 }}>
                    <Title style={{ fontSize: 24 }}>{isRegister ? 'CREAR CUENTA' : 'INICIAR SESIÓN'}</Title>
                    <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 24, cursor: 'pointer' }}>✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <InputGroup>
                            <Input
                                $error={errors.name}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                onFocus={() => setErrors({ ...errors, name: null })}
                            />
                            <InputLabel $active={name.length > 0} $error={errors.name}>
                                Nombre Completo
                            </InputLabel>
                            {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
                        </InputGroup>
                    )}

                    <InputGroup>
                        <Input
                            $error={errors.email}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setErrors({ ...errors, email: null })}
                        />
                        <InputLabel $active={email.length > 0} $error={errors.email}>
                            Correo Electrónico
                        </InputLabel>
                        {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
                    </InputGroup>

                    <InputGroup>
                        <Input
                            type="password"
                            $error={errors.password}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onFocus={() => setErrors({ ...errors, password: null })}
                        />
                        <InputLabel $active={password.length > 0} $error={errors.password}>
                            Contraseña
                        </InputLabel>
                        {errors.password && <ErrorMsg>{errors.password}</ErrorMsg>}
                    </InputGroup>

                    <BlackBtn type="submit">{isRegister ? 'REGISTRARSE' : 'ENTRAR'}</BlackBtn>

                    <div style={{ marginTop: 20, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {!isRegister && <a href="#" style={{ color: '#666', textDecoration: 'underline' }}>¿Olvidaste tu contraseña?</a>}

                        <button
                            type="button"
                            onClick={() => {
                                setIsRegister(!isRegister);
                                setErrors({});
                            }}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, textDecoration: 'underline' }}
                        >
                            {isRegister ? '¿Ya tienes cuenta? Inicia Sesión' : '¿No tienes cuenta? Regístrate'}
                        </button>
                    </div>
                </form>
            </ModalContent>
        </ModalOverlay>
    );
}

export default function App() {
    const [cart, setCart] = useState([]);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [checkoutStep, setCheckoutStep] = useState('form');

    const addToCart = (prod) => {
        setCart(prev => [...prev, prod]);
    };

    return (
        <Router>
            <Page>
                <PromoBar>
                    ENVÍO GRATIS EN PEDIDOS +$899 | 20% OFF EN TU PRIMERA COMPRA
                </PromoBar>

                <Navbar
                    cartCount={cart.length}
                    onOpenCart={() => setIsCheckoutOpen(true)}
                    onOpenLogin={() => !user && setIsLoginOpen(true)}
                    user={user}
                />

                <Routes>
                    <Route path="/" element={<Home addToCart={addToCart} />} />
                    <Route path="/:category" element={<CategoryPage addToCart={addToCart} />} />
                </Routes>

                <SiteFooter />

                {isLoginOpen && (
                    <LoginModal onClose={() => setIsLoginOpen(false)} onLogin={setUser} />
                )}

                {isCheckoutOpen && (
                    <ModalOverlay onClick={() => setIsCheckoutOpen(false)}>
                        <ModalContent onClick={e => e.stopPropagation()}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                                <Title style={{ fontSize: 24 }}>TU BOLSA ({cart.length})</Title>
                                <button onClick={() => setIsCheckoutOpen(false)} style={{ border: 'none', background: 'transparent', fontSize: 24, cursor: 'pointer' }}>✕</button>
                            </div>

                            {checkoutStep === 'form' ? (
                                <>
                                    <div style={{ maxHeight: 200, overflowY: 'auto', marginBottom: 20, textAlign: 'left' }}>
                                        {cart.map((item, i) => (
                                            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                                                <img src={item.image} width={50} height={60} style={{ objectFit: 'cover' }} />
                                                <div>
                                                    <div style={{ fontSize: 12, fontWeight: 700 }}>{item.title}</div>
                                                    <div style={{ fontSize: 12 }}>${item.price}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <form onSubmit={(e) => {
                                        e.preventDefault();
                                        setCheckoutStep('success');
                                        setCart([]);
                                    }}>
                                        <Input required placeholder="Email" defaultValue={user?.email || ''} />
                                        <Input required placeholder="Nombre" defaultValue={user?.name || ''} />
                                        <Input required placeholder="Dirección" />
                                        <Input required placeholder="Tarjeta" />
                                        <BlackBtn type="submit">PAGAR AHORA</BlackBtn>
                                    </form>
                                </>
                            ) : (
                                <div>
                                    <h3 style={{ fontSize: 40, margin: '0 0 16px' }}>¡LISTO!</h3>
                                    <p>Tu orden ha sido confirmada.</p>
                                    <BlackBtn onClick={() => {
                                        setIsCheckoutOpen(false);
                                        setCheckoutStep('form');
                                    }}>SEGUIR COMPRANDO</BlackBtn>
                                </div>
                            )}
                        </ModalContent>
                    </ModalOverlay>
                )}
            </Page>
        </Router>
    );
}
