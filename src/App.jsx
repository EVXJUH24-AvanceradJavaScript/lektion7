import {
  BrowserRouter,
  Link,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import "./App.css";
import { useState } from "react";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="product/:id" element={<ProductPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Layout() {
  const [input, setInput] = useState("/");
  const navigate = useNavigate();
  const location = useLocation();

  console.log(location);

  const onClick = () => {
    navigate(input);
  };

  return (
    <div>
      <nav>
        <Link to="/" className={location.pathname === "/" ? "active-link" : ""}>
          Home
        </Link>
        <Link
          to="/about"
          className={location.pathname === "/about" ? "active-link" : ""}
        >
          About
        </Link>
        <Link
          to="/contact"
          className={location.pathname === "/contact" ? "active-link" : ""}
        >
          Contact Us
        </Link>
      </nav>

      <input value={input} onChange={(event) => setInput(event.target.value)} />
      <button onClick={onClick}>Navigate</button>

      {/* Rendera den aktiva sidan / routen */}
      <Outlet />

      <footer>Footer</footer>
    </div>
  );
}

function HomePage() {
  return (
    <div>
      <ul>
        {["pannkakor", "glass", "godis"].map((product) => (
          <li>
            <Link to={"/product/" + product}>Product {product}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutPage() {
  return <div>About page</div>;
}

function ContactPage() {
  return <div>Contact page</div>;
}

function ServicesPage() {
  return <div>Services page</div>;
}

function ProductPage() {
  const params = useParams();

  console.log(params);

  return <div>Product: {params.id}</div>;
}

export default App;
