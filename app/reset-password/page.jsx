"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

const ResetPasswordPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");
  const userId = searchParams.get("id");

  const [state, setState] = useState({
    password: "",
    confirmPassword: "",
    showPassword: false,
    loading: false,
  });

  const handleChange = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  if (!token || !userId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <p>Invalid reset link ❌</p>
      </div>
    );
  }

  const handleReset = async (e) => {
    e.preventDefault();

    if (state.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (state.password !== state.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setState({ ...state, loading: true });

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, id: userId, newPassword: state.password }),
      });

      const data = await res.json();
      if (data.ok) {
        toast.success("Password reset successful 🎉");
        setTimeout(() => router.push("/signin"), 1500);
      } else {
        toast.error(data.error || "Failed to reset password ❌");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong 🚨");
    } finally {
      setState({ ...state, loading: false });
    }
  };


  return (
    <div className="flex justify-center items-center min-h-screen relative w-full overflow-hidden font-[Poppins] bg-black">
      {/* Background spheres */}
      <div
        className="sphere absolute w-[250px] h-[250px] top-[10%] left-[25%] rounded-full opacity-80 animate-[float_15s_infinite_ease-in-out]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, var(--rv-admin-bg-color) 0%, var(--rv-admin-bg-color) 100%)",
        }}
      />
      <div
        className="sphere absolute w-[180px] h-[180px] bottom-[15%] right-[15%] rounded-full opacity-80 animate-[float_15s_infinite_ease-in-out]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #00ffcc 0%, #0099ff 100%)",
          animationDelay: "3s",
        }}
      />
      <div
        className="sphere absolute w-[120px] h-[120px] top-[80%] left-[20%] rounded-full opacity-80 animate-[float_15s_infinite_ease-in-out]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #ffcc00 0%, #ff6600 100%)",
          animationDelay: "6s",
        }}
      />

      <div
        className="relative z-10 w-[90%] max-w-[450px] p-6 rounded-2xl border border-white/10 shadow-[0_0px_20px_rgba(31,38,135,0.2)] bg-black/30 backdrop-blur-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-[var(--rv-admin-bg-color)] bg-clip-text text-transparent mb-2">
            Reset Password
          </h1>
          <p className="text-white opacity-80"> Reset Password to your account</p>
        </div>
        <form onSubmit={handleReset} className="space-y-4">
          {["password", "confirmPassword"].map((field, idx) => (
            <div key={idx}>
              <div className="flex items-center mb-2 text-white opacity-80 text-sm">
                <FaLock className="mr-2" />
                <label htmlFor={field}>
                  {field === "password" ? "New Password" : "Confirm Password"}
                </label>
              </div>
              <div className="relative">
                <input
                  type={state.showPassword ? "text" : "password"}
                  id={field}
                  name={field}
                  value={state[field]}
                  onChange={handleChange}
                  className="w-full rounded-full px-5 py-3 pr-10 bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:shadow-[0_0_10px_rgba(255,255,255,0.2)] transition"
                  placeholder={field === "password" ? "Enter new password" : "Confirm password"}
                  required
                />
                <button
                  type="button"
                  onClick={() => setState({ ...state, showPassword: !state.showPassword })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300"
                >
                  {state.showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          ))}
          <button
            type="submit"
            disabled={state.loading}
            className="w-full py-3 rounded-full bg-[var(--rv-admin-bg-color)] text-white font-semibold tracking-wider shadow-lg transition"
          >
            {state.loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default ResetPasswordPage;
