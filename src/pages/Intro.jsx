import { Link } from "react-router-dom";

function Intro() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="max-w-3xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <h1 className="mb-4 text-5xl font-bold text-slate-800">
          Ứng dụng quản lý thư viện
        </h1>

        <p className="mb-8 text-lg text-slate-600">
          Hệ thống hỗ trợ quản lý sách, xem chi tiết, tìm kiếm sách theo tên,
          tác giả hoặc thể loại. Người quản lý có thể thêm, sửa và xóa sách.
        </p>

        <Link to="/login">
          <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700">
            Đăng nhập
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Intro;