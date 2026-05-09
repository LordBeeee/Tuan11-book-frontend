// import { useEffect, useState } from "react";
// import { createBook, getBookById, updateBook } from "../api/bookApi";
// import { useNavigate, useParams, Link } from "react-router-dom";

// function BookForm() {
//   const [book, setBook] = useState({
//     title: "",
//     author: "",
//     category: "",
//     publisher: "",
//     publishedYear: "",
//     quantity: "",
//     description: "",
//     imageUrl: "",
//   });

//   const navigate = useNavigate();
//   const { id } = useParams();
//   const role = localStorage.getItem("role");

//   useEffect(() => {
//     if (id) loadBook();
//   }, [id]);

//   const loadBook = async () => {
//     const res = await getBookById(id);
//     setBook(res.data);
//   };

//   const handleChange = (e) => {
//     setBook({ ...book, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const data = {
//       title: book.title,
//       author: book.author,
//       category: book.category,
//       publisher: book.publisher,
//       publishedYear: Number(book.publishedYear),
//       quantity: Number(book.quantity),
//       description: book.description,
//       imageUrl: book.imageUrl,
//     };

//     if (id) {
//       await updateBook(id, data);
//       alert("Cập nhật thành công");
//     } else {
//       await createBook(data);
//       alert("Thêm sách thành công");
//     }

//     navigate("/");
//   };
//   if (role === "bookkeeper") {
//     return (
//       <div className="min-h-screen bg-slate-100 py-10">
//         <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg">
//           <h2 className="mb-8 text-center text-4xl font-bold text-slate-800">
//             {id ? "Cập nhật sách" : "Thêm sách"}
//           </h2>

//           <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
//             <input
//               name="title"
//               placeholder="Tên sách"
//               value={book.title}
//               onChange={handleChange}
//               required
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="author"
//               placeholder="Tác giả"
//               value={book.author}
//               onChange={handleChange}
//               required
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="category"
//               placeholder="Thể loại"
//               value={book.category}
//               onChange={handleChange}
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="publisher"
//               placeholder="Nhà xuất bản"
//               value={book.publisher}
//               onChange={handleChange}
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="publishedYear"
//               placeholder="Năm xuất bản"
//               value={book.publishedYear}
//               onChange={handleChange}
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="quantity"
//               placeholder="Số lượng"
//               value={book.quantity}
//               onChange={handleChange}
//               className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <input
//               name="imageUrl"
//               placeholder="Link ảnh"
//               value={book.imageUrl}
//               onChange={handleChange}
//               className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <textarea
//               name="description"
//               placeholder="Mô tả"
//               value={book.description}
//               onChange={handleChange}
//               rows="5"
//               className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />

//             <div className="md:col-span-2 flex gap-3">
//               <button
//                 type="submit"
//                 className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
//               >
//                 {id ? "Cập nhật" : "Thêm mới"}
//               </button>

//               <Link to="/">
//                 <button
//                   type="button"
//                   className="rounded-xl bg-slate-500 px-6 py-3 font-medium text-white hover:bg-slate-600"
//                 >
//                   Quay lại
//                 </button>
//               </Link>
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   }
// }

// export default BookForm;
import { useEffect, useState } from "react";
import { createBook, getBookById, updateBook } from "../api/bookApi";
import { useNavigate, useParams, Link } from "react-router-dom";

function BookForm() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
    quantity: "",
    coverImage: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (id) loadBook();
  }, [id]);

  const loadBook = async () => {
    const res = await getBookById(id);
    setBook(res.data);
  };

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      title: book.title,
      author: book.author,
      price: Number(book.price),
      quantity: Number(book.quantity),
      coverImage: book.coverImage,
    };

    if (id) {
      await updateBook(id, data);
      alert("Cập nhật thành công");
    } else {
      await createBook(data);
      alert("Thêm sách thành công");
    }

    navigate("/");
  };

  if (role !== "ADMIN") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <h2 className="mb-4 text-3xl font-bold text-red-600">
            Bạn không có quyền truy cập
          </h2>
          <Link to="/">
            <button className="rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-slate-800">
              Quay lại
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg">
        <h2 className="mb-8 text-center text-4xl font-bold text-slate-800">
          {id ? "Cập nhật sách" : "Thêm sách"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <input
            name="title"
            placeholder="Tên sách"
            value={book.title}
            onChange={handleChange}
            required
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            name="author"
            placeholder="Tác giả"
            value={book.author}
            onChange={handleChange}
            required
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            name="price"
            type="number"
            placeholder="Giá"
            value={book.price}
            onChange={handleChange}
            required
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            name="quantity"
            type="number"
            placeholder="Số lượng"
            value={book.quantity}
            onChange={handleChange}
            required
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            name="coverImage"
            placeholder="Link ảnh bìa"
            value={book.coverImage}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <div className="md:col-span-2 flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
            >
              {id ? "Cập nhật" : "Thêm mới"}
            </button>

            <Link to="/">
              <button
                type="button"
                className="rounded-xl bg-slate-500 px-6 py-3 font-medium text-white hover:bg-slate-600"
              >
                Quay lại
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;