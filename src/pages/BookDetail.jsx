// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { getBookById } from "../api/bookApi";

// function BookDetail() {
//   const { id } = useParams();
//   const [book, setBook] = useState(null);

//   useEffect(() => {
//     loadBook();
//   }, []);

//   const loadBook = async () => {
//     const res = await getBookById(id);
//     setBook(res.data);
//   };

//   if (!book) {
//     return <p className="p-10 text-center">Đang tải...</p>;
//   }

//   return (
//     <div className="min-h-screen bg-slate-100 py-10">
//       <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-lg">
//         <h2 className="mb-8 text-center text-4xl font-bold text-slate-800">
//           Chi tiết sách
//         </h2>

//         <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
//           <div>
//             <img
//               src={book.imageUrl}
//               alt={book.title}
//               className="h-[420px] w-full rounded-2xl object-cover shadow"
//             />
//           </div>

//           <div className="space-y-4 text-lg text-slate-700">
//             <p><span className="font-bold">ID:</span> {book.id}</p>
//             <p><span className="font-bold">Tên sách:</span> {book.title}</p>
//             <p><span className="font-bold">Tác giả:</span> {book.author}</p>
//             <p><span className="font-bold">Thể loại:</span> {book.category}</p>
//             <p><span className="font-bold">Nhà xuất bản:</span> {book.publisher}</p>
//             <p><span className="font-bold">Năm xuất bản:</span> {book.publishedYear}</p>
//             <p><span className="font-bold">Số lượng:</span> {book.quantity}</p>
//             <p><span className="font-bold">Mô tả:</span> {book.description}</p>

//             <Link to="/">
//               <button className="mt-4 rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-slate-800">
//                 Quay lại
//               </button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BookDetail;
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookById } from "../api/bookApi";

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const role = localStorage.getItem("role");

  useEffect(() => {
    loadBook();
  }, []);

  const loadBook = async () => {
    const res = await getBookById(id);
    setBook(res.data);
  };

  if (!book) {
    return <p className="p-10 text-center">Đang tải...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-lg">
        <h2 className="mb-8 text-center text-4xl font-bold text-slate-800">
          Chi tiết sách
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <img
              src={book.coverImage}
              alt={book.title}
              className="h-[420px] w-full rounded-2xl object-cover shadow"
            />
          </div>

          <div className="space-y-4 text-lg text-slate-700">
            <p><span className="font-bold">ID:</span> {book.id}</p>
            <p><span className="font-bold">Tên sách:</span> {book.title}</p>
            <p><span className="font-bold">Tác giả:</span> {book.author}</p>
            <p><span className="font-bold">Giá:</span> {book.price?.toLocaleString()} VNĐ</p>
            <p><span className="font-bold">Số lượng:</span> {book.quantity}</p>

            <div className="flex gap-3">
              <Link to="/">
                <button className="mt-4 rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-slate-800">
                  Quay lại
                </button>
              </Link>

              {role === "USER" && (
                <Link to={`/checkout/${book.id}`}>
                  <button className="mt-4 rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700">
                    Mua sách
                  </button>
                </Link>
              )}

              {role === "ADMIN" && (
                <Link to={`/edit/${book.id}`}>
                  <button className="mt-4 rounded-xl bg-amber-500 px-6 py-3 text-white hover:bg-amber-600">
                    Sửa
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;