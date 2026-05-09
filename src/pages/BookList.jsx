// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { deleteBook, getAllBooks, searchBooks } from "../api/bookApi";

// function BookList() {
//   const [books, setBooks] = useState([]);
//   const [keyword, setKeyword] = useState("");
//   const role = localStorage.getItem("role");

//   const loadBooks = async () => {
//     try {
//       const res = await getAllBooks();
//       setBooks(res.data);
//     } catch (error) {
//       console.error("Lỗi loadBooks:", error);
//     }
//   };

//   useEffect(() => {
//     loadBooks();
//   }, []);

//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Bạn có chắc muốn xóa sách này?");
//     if (!confirmDelete) return;
//     await deleteBook(id);
//     loadBooks();
//   };

//   const handleSearch = async () => {
//     if (!keyword.trim()) {
//       loadBooks();
//       return;
//     }
//     const res = await searchBooks(keyword);
//     setBooks(res.data);
//   };

//   return (
//     <div className="min-h-screen bg-slate-100 py-10">
//       <div className="mx-auto max-w-7xl px-4">
//         <div className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
//           <h1 className="mb-6 text-center text-5xl font-bold text-slate-800">
//             Quản lý sách
//           </h1>
//           <div className="mb-4 flex justify-center gap-3 text-sm">
//             <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">
//               Đang đăng nhập: <b>{localStorage.getItem("username")}</b> - Role:{" "}
//               <b>{role}</b>
//             </span>

//             <button
//               onClick={() => {
//                 localStorage.clear();
//                 window.location.href = "/login";
//               }}
//               className="rounded-full bg-red-500 px-4 py-2 text-white hover:bg-red-600"
//             >
//               Đăng xuất
//             </button>
//           </div>
//           <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-center">
//             <input
//               type="text"
//               placeholder="Tìm theo tên, tác giả, thể loại..."
//               value={keyword}
//               onChange={(e) => setKeyword(e.target.value)}
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 md:w-96"
//             />
//             <button
//               onClick={handleSearch}
//               className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
//             >
//               Tìm kiếm
//             </button>
//             <button
//               onClick={loadBooks}
//               className="rounded-xl bg-slate-600 px-5 py-3 font-medium text-white hover:bg-slate-700"
//             >
//               Tải lại
//             </button>
//             {/* <Link to="/add">
//               <button className="rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700">
//                 Thêm sách
//               </button>
//             </Link> */}
//             {role == "bookkeeper" && (
//               <Link to="/add">
//                 <button className="rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700">
//                   Thêm sách
//                 </button>
//               </Link>
//             )}
//           </div>
//         </div>

//         <div className="overflow-x-auto rounded-3xl bg-white shadow-lg">
//           <table className="min-w-full text-sm">
//             <thead className="bg-slate-800 text-white">
//               <tr>
//                 <th className="px-4 py-4 text-left">ID</th>
//                 <th className="px-4 py-4 text-left">Ảnh</th>
//                 <th className="px-4 py-4 text-left">Tên sách</th>
//                 <th className="px-4 py-4 text-left">Tác giả</th>
//                 <th className="px-4 py-4 text-left">Thể loại</th>
//                 <th className="px-4 py-4 text-left">NXB</th>
//                 <th className="px-4 py-4 text-left">Năm XB</th>
//                 <th className="px-4 py-4 text-left">Số lượng</th>
//                 <th className="px-4 py-4 text-left">Chức năng</th>
//               </tr>
//             </thead>
//             <tbody>
//               {books.length > 0 ? (
//                 books.map((book) => (
//                   <tr
//                     key={book.id}
//                     className="border-b border-slate-200 hover:bg-slate-50"
//                   >
//                     <td className="px-4 py-4 font-medium">{book.id}</td>
//                     <td className="px-4 py-4">
//                       <img
//                         src={book.imageUrl}
//                         alt={book.title}
//                         className="h-24 w-20 rounded-lg object-cover shadow"
//                       />
//                     </td>
//                     <td className="px-4 py-4 font-semibold text-slate-800">
//                       {book.title}
//                     </td>
//                     <td className="px-4 py-4">{book.author}</td>
//                     <td className="px-4 py-4">
//                       <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
//                         {book.category}
//                       </span>
//                     </td>
//                     <td className="px-4 py-4">{book.publisher}</td>
//                     <td className="px-4 py-4">{book.publishedYear}</td>
//                     <td className="px-4 py-4">{book.quantity}</td>
//                     <td className="px-4 py-4">
//                       <div className="flex flex-col gap-2">
//                         <Link to={`/books/${book.id}`}>
//                           <button className="w-full rounded-lg bg-sky-500 px-3 py-2 text-white hover:bg-sky-600">
//                             Xem
//                           </button>
//                         </Link>
//                         {/* <Link to={`/edit/${book.id}`}>
//                           <button className="w-full rounded-lg bg-amber-500 px-3 py-2 text-white hover:bg-amber-600">
//                             Sửa
//                           </button>
//                         </Link>
//                         <button
//                           onClick={() => handleDelete(book.id)}
//                           className="w-full rounded-lg bg-rose-500 px-3 py-2 text-white hover:bg-rose-600"
//                         >
//                           Xóa
//                         </button> */}
//                         {role === "bookkeeper" && (
//                           <>
//                             <Link to={`/edit/${book.id}`}>
//                               <button className="w-full rounded-lg bg-amber-500 px-3 py-2 text-white hover:bg-amber-600">
//                                 Sửa
//                               </button>
//                             </Link>

//                             <button
//                               onClick={() => handleDelete(book.id)}
//                               className="w-full rounded-lg bg-rose-500 px-3 py-2 text-white hover:bg-rose-600"
//                             >
//                               Xóa
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan="9"
//                     className="px-4 py-10 text-center text-slate-500"
//                   >
//                     Không có dữ liệu sách
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BookList;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBook, getAllBooks, searchBooks } from "../api/bookApi";

function BookList() {
  const [books, setBooks] = useState([]);
  const [keyword, setKeyword] = useState("");
  const role = localStorage.getItem("role");

  const loadBooks = async () => {
    try {
      const res = await getAllBooks();
      setBooks(res.data);
    } catch (error) {
      console.error("Lỗi loadBooks:", error);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa sách này?");
    if (!confirmDelete) return;

    await deleteBook(id);
    loadBooks();
  };

  const handleSearch = async () => {
    if (!keyword.trim()) {
      loadBooks();
      return;
    }

    const res = await searchBooks(keyword);
    setBooks(res.data);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 rounded-3xl bg-white p-6 shadow-lg">
          <h1 className="mb-6 text-center text-5xl font-bold text-slate-800">
            Website bán sách
          </h1>

          <div className="mb-4 flex justify-center gap-3 text-sm">
            <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-700">
              Đang đăng nhập: <b>{localStorage.getItem("username")}</b> - Role:{" "}
              <b>{role}</b>
            </span>

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              className="rounded-full bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Đăng xuất
            </button>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-center">
            <input
              type="text"
              placeholder="Tìm theo tên sách..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 md:w-96"
            />

            <button
              onClick={handleSearch}
              className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              Tìm kiếm
            </button>

            <button
              onClick={loadBooks}
              className="rounded-xl bg-slate-600 px-5 py-3 font-medium text-white hover:bg-slate-700"
            >
              Tải lại
            </button>

            {role === "ADMIN" && (
              <Link to="/add">
                <button className="rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700">
                  Thêm sách
                </button>
              </Link>
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl bg-white shadow-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="px-4 py-4 text-left">ID</th>
                <th className="px-4 py-4 text-left">Ảnh</th>
                <th className="px-4 py-4 text-left">Tên sách</th>
                <th className="px-4 py-4 text-left">Tác giả</th>
                <th className="px-4 py-4 text-left">Giá</th>
                <th className="px-4 py-4 text-left">Số lượng</th>
                <th className="px-4 py-4 text-left">Chức năng</th>
              </tr>
            </thead>

            <tbody>
              {books.length > 0 ? (
                books.map((book) => (
                  <tr
                    key={book.id}
                    className="border-b border-slate-200 hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-medium">{book.id}</td>

                    <td className="px-4 py-4">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-24 w-20 rounded-lg object-cover shadow"
                      />
                    </td>

                    <td className="px-4 py-4 font-semibold text-slate-800">
                      {book.title}
                    </td>

                    <td className="px-4 py-4">{book.author}</td>

                    <td className="px-4 py-4 font-semibold text-emerald-700">
                      {book.price?.toLocaleString()} VNĐ
                    </td>

                    <td className="px-4 py-4">{book.quantity}</td>

                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-2">
                        <Link to={`/books/${book.id}`}>
                          <button className="w-full rounded-lg bg-sky-500 px-3 py-2 text-white hover:bg-sky-600">
                            Xem
                          </button>
                        </Link>

                        {role === "USER" && (
                          <Link to={`/checkout/${book.id}`}>
                            <button className="w-full rounded-lg bg-emerald-500 px-3 py-2 text-white hover:bg-emerald-600">
                              Mua
                            </button>
                          </Link>
                        )}

                        {role === "ADMIN" && (
                          <>
                            <Link to={`/edit/${book.id}`}>
                              <button className="w-full rounded-lg bg-amber-500 px-3 py-2 text-white hover:bg-amber-600">
                                Sửa
                              </button>
                            </Link>

                            <button
                              onClick={() => handleDelete(book.id)}
                              className="w-full rounded-lg bg-rose-500 px-3 py-2 text-white hover:bg-rose-600"
                            >
                              Xóa
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    Không có dữ liệu sách
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BookList;