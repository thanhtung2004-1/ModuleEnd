import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function ProductList() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get("/products").then(res => setProducts(res.data));
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            try {
                await api.delete(`/products/${id}`);
                setProducts(products.filter((p) => p.id !== id));
                alert("Xóa sản phẩm thành công!");
            } catch (err) {
                console.error(err);
                alert("Có lỗi xảy ra khi xóa. Vui lòng thử lại.");
            }
        }
    };

    return (
        <div>
            <h3>Danh sách sản phẩm</h3>
            <button
                className="btn btn-success mb-2"
                onClick={() => navigate("/products/add")}
            >
                Thêm mới
            </button>
            <table className="table table-bordered">
                <thead>
                <tr>
                    <th>#</th>
                    <th>Tên sản phẩm</th>
                    <th>Mô tả</th>
                    <th>Giá</th>
                    <th>Hành động</th>
                </tr>
                </thead>
                <tbody>
                {products.map((p, idx) => (
                    <tr key={p.id}>
                        <td>{idx + 1}</td>
                        <td>
                            <Link to={`/products/${p.id}`}>{p.title}</Link>
                        </td>
                        <td>{p.description}</td>
                        <td>{Number(p.price).toLocaleString()} VND</td>
                        <td>
                            <button
                                className="btn btn-danger btn-sm me-2"
                                onClick={() => handleDelete(p.id)}
                            >
                                Xóa
                            </button>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => navigate(`/products/${p.id}/edit`)}
                            >
                                Sửa
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList;
