import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/products/${id}`).then(res => setProduct(res.data));
    }, [id]);

    if (!product) return <p>Đang tải...</p>;

    return (
        <div>
            <h4>Chi tiết sản phẩm</h4>
            <div className="card p-3">
                <p><strong>Tên sản phẩm:</strong> {product.title}</p>
                <p><strong>Mô tả:</strong> {product.description}</p>
                <p><strong>Giá:</strong> {Number(product.price).toLocaleString()} VND</p>
                <button className="btn btn-secondary" onClick={() => navigate("/products")}>
                    Trở lại
                </button>
            </div>
        </div>
    );
}

export default ProductDetail;
