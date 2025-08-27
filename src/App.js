import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "../../product-management/src/components/ProductList";
import ProductDetail from "../../product-management/src/components/ProductDetail";
import ProductForm from "../../product-management/src/components/ProductForm";
import ProductEdit from "../../product-management/src/components/ProductEdit";

function App() {
  return (
      <Router>
        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/products/add" element={<ProductForm />} />
            <Route path="/products/:id/edit" element={<ProductEdit />} />
          </Routes>
        </div>
      </Router>
  );
}

export default App;
