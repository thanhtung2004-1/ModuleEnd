import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function ProductForm() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !price || !description.trim()) {
            alert("Vui lòng nhập đầy đủ Tên, Giá và Mô tả.");
            return;
        }

        try {
            await api.post("/products", {
                title: title.trim(),
                price: String(price).trim(),
                description: description.trim(),
            });

            alert("Thêm sản phẩm thành công!");
            navigate("/products");
        } catch (err) {
            console.error(err);
            alert("Có lỗi xảy ra khi thêm sản phẩm. Vui lòng thử lại.");
        }
    };

    return (
        <div>
            <h4>Thêm sản phẩm</h4>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Tên sản phẩm</label>
                    <input
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="VD: iPhone 12"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Giá (VND)</label>
                    <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="VD: 20000000"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Mô tả</label>
                    <textarea
                        className="form-control"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Mô tả ngắn gọn về sản phẩm"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">Thêm</button>
                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/products")}
                >
                    Trở lại
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
