import { Navbar } from './Components/Navbar/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import { Shop } from './Pages/Shop';
import { ShopCategory } from './Pages/ShopCategory';
import { Cart } from './Pages/Cart';
import Product  from './Pages/Product';
import LogingSingup from './Pages/LogingSingup'
import Loging from './Pages/Loging';
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/Frontend_Assets/banner_mens.png'
import women_banner from './Components/Assets/Frontend_Assets/banner_women.png'
import kid_banner from './Components/Assets/Frontend_Assets/banner_kids.png'
import ProfilePage from './Pages/ProfilePage';
import CompanyPage from './Pages/CompanyPage';
import OfficesPage from './Pages/OfficesPage';
import AboutPage from './Pages/AboutPage';
import ContactPage from './Pages/ContactPage';
import CheckoutPage from './Components/Checkout/CheckoutPage';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<ShopCategory banner={men_banner} category="men"/>}/>
          <Route path='/womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
          <Route path="product" element={<Product/>}>
          <Route path=':productId' element={<Product/>}/></Route>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/CheckoutPage' element={<CheckoutPage/>}/>
          <Route path='/singup' element={<LogingSingup/>}/>
          <Route path="/logins" element={<Loging />} />
          <Route path='/profile' element={<ProfilePage />}/>
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/offices" element={<OfficesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

