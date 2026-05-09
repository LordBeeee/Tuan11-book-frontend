import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookById } from "../api/bookApi";
import { checkout } from "../api/orderApi";

function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadBook = async () => {
      const res = await getBookById(id);
      setBook(res.data);
    };
    loadBook();
  }, [id]);

  const handleCheckout = async () => {
    await checkout({
      items: [
        {
          bookId: Number(id),
          quantity: Number(quantity),
        },
      ],
    });

    alert("Thanh toán thành công");
    navigate("/");
  };

  if (!book) return <p>Đang tải...</p>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold">Thanh toán</h1>

        <p><b>Sách:</b> {book.title}</p>
        <p><b>Tác giả:</b> {book.author}</p>
        <p><b>Giá:</b> {book.price} VNĐ</p>
        <p><b>Còn lại:</b> {book.quantity}</p>

        <input
          type="number"
          min="1"
          max={book.quantity}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="mt-5 w-full rounded-xl border px-4 py-3"
        />

        <p className="mt-4 text-xl font-bold">
          Tổng tiền: {book.price * quantity} VNĐ
        </p>

        <button
          onClick={handleCheckout}
          className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-white hover:bg-emerald-700"
        >
          Thanh toán
        </button>
      </div>
    </div>
  );
}

export default Checkout;