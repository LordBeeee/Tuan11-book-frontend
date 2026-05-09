// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getAllBooks } from "../api/bookApi";

// function Login() {
//   const [username, setUsername] = useState("student");
//   const [password, setPassword] = useState("123456");
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const getRole = (username) => {
//     if (username === "bookkeeper") return "bookkeeper";
//     if (username === "student") return "student";
//     return "";
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     localStorage.setItem("username", username);
//     localStorage.setItem("password", password);
//     localStorage.setItem("role", getRole(username));

//     try {
//       await getAllBooks();
//       navigate("/");
//     } catch (err) {
//       localStorage.removeItem("username");
//       localStorage.removeItem("password");
//       localStorage.removeItem("role");
//       setError("Sai tài khoản hoặc mật khẩu");
//     }
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
//       <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
//         <h1 className="mb-2 text-center text-4xl font-bold text-slate-800">
//           Đăng nhập
//         </h1>

//         <p className="mb-8 text-center text-slate-500">
//           Hệ thống quản lý thư viện
//         </p>

//         {error && (
//           <div className="mb-4 rounded-xl bg-red-100 px-4 py-3 text-red-700">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-5">
//           <div>
//             <label className="mb-2 block font-medium text-slate-700">
//               Tài khoản
//             </label>
//             <select
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             >
//               <option value="student">student</option>
//               <option value="bookkeeper">bookkeeper</option>
//             </select>
//           </div>

//           <div>
//             <label className="mb-2 block font-medium text-slate-700">
//               Mật khẩu
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
//             />
//           </div>

//           <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
//             Đăng nhập
//           </button>
//         </form>

//         <div className="mt-6 rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
//           <p>
//             <b>student</b> / 123456: xem, tìm kiếm
//           </p>
//           <p>
//             <b>bookkeeper</b> / 123456: thêm, sửa, xóa
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllBooks } from "../api/bookApi";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const getRole = (username) => {
    if (username === "admin") return "ADMIN";
    return "USER";
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    localStorage.setItem("role", getRole(username));

    try {
      await getAllBooks();
      navigate("/");
    } catch (err) {
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      localStorage.removeItem("role");
      setError("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-4xl font-bold text-slate-800">
          Đăng nhập
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Website bán sách
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-100 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Tài khoản
            </label>
            <input
              type="text"
              placeholder="Nhập tài khoản"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Mật khẩu
            </label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
            Đăng nhập
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-slate-600">Chưa có tài khoản? </span>
          <Link
            to="/register"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Đăng ký
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;