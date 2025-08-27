import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function ProductEdit() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/products/${id}`).then((res) => {
            setTitle(res.data.title);
            setPrice(res.data.price);
            setDescription(res.data.description);
        });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !price || !description.trim()) {
            alert("Vui lòng nhập đầy đủ Tên, Giá và Mô tả.");
            return;
        }

        try {
            await api.put(`/products/${id}`, {
                title: title.trim(),
                price: String(price).trim(),
                description: description.trim(),
            });

            alert("Cập nhật sản phẩm thành công!");
            navigate("/products");
        } catch (err) {
            console.error(err);
            alert("Có lỗi xảy ra khi cập nhật. Vui lòng thử lại.");
        }
    };

    return (
        <div>
            <h4>Sửa sản phẩm</h4>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Tên sản phẩm</label>
                    <input
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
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
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">Cập nhật</button>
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

export default ProductEdit;
