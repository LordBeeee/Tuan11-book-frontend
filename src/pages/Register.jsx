import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Mật khẩu nhập lại không khớp");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        username: form.username,
        password: form.password,
      });

      setSuccess("Đăng ký thành công");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      setError("Đăng ký thất bại. Tài khoản có thể đã tồn tại");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-4xl font-bold text-slate-800">
          Đăng ký
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Tạo tài khoản người dùng
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-100 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-xl bg-green-100 px-4 py-3 text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Tài khoản
            </label>
            <input
              type="text"
              name="username"
              placeholder="Nhập tài khoản"
              value={form.username}
              onChange={handleChange}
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
              name="password"
              placeholder="Nhập mật khẩu"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Nhập lại mật khẩu
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full rounded-xl bg-emerald-600 py-3 font-semibold text-white hover:bg-emerald-700">
            Đăng ký
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-slate-600">Đã có tài khoản? </span>
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;