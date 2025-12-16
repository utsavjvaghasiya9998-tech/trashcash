import React, { useState } from "react";
import loginanimation from "../assets/sign-up-animation.svg";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaKey, FaLeaf } from "react-icons/fa";

function LoginPage() {
    return (
        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 font-sans">
            <MainLogin />
        </div>
    );
}

const MainLogin = () => {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    /* --------------------------------
            LOGIN WITH PASSWORD
    -------------------------------- */
    const handleLogin = async () => {
        setMessage("");

        if (!form.email || !form.password) {
            setMessage("Please enter email & password.");
            return;
        }

        try {
            const response = await fetch("http://localhost:4000/api/auth/user-login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Invalid credentials.");
                return;
            }

            // Save user session
            localStorage.setItem("user", JSON.stringify(data.user));

            setMessage("Login successful!");

            setTimeout(() => {
                navigate("/home");
            }, 500);

        } catch (error) {
            console.log(error);
            setMessage("Login failed. Please try again.");
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 py-10 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-center gap-16 md:gap-40">

                {/* LEFT ANIMATION */}
                <div className="relative w-[380px] hover:scale-105 transition-all duration-700 ease-out">
                    <img src={loginanimation} alt="Login Animation" className="drop-shadow-xl" />
                    <FaLeaf
                        className="absolute top-3 right-4 text-green-500 animate-bounce"
                        size={35}
                    />
                </div>

                {/* RIGHT FORM CARD */}
                <div className="bg-white/90 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-green-200 w-[380px] animate-slideUp">
                    <h1 className="text-3xl font-extrabold text-[#0b3d2e] text-center mb-6">
                        Login 🌿
                    </h1>

                    <form className="space-y-5">

                        {/* EMAIL */}
                        <div>
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600" />
                                <input
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    className="w-full mt-1 pl-11 pr-3 py-2 rounded-lg border border-green-300 shadow-md focus:ring-2 focus:ring-green-600"
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="text-sm font-medium text-gray-700">Password</label>
                            <div className="relative">
                                <FaKey className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600" />
                                <input
                                    name="password"
                                    type="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    className="w-full mt-1 pl-11 pr-3 py-2 rounded-lg border border-green-300 shadow-md focus:ring-2 focus:ring-green-600"
                                />
                            </div>
                        </div>

                        {/* LOGIN BUTTON */}
                        <button
                            type="button"
                            onClick={handleLogin}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-semibold shadow-md hover:shadow-emerald-300 transition-all"
                        >
                            Login
                        </button>

                        {/* NAVIGATE TO SIGNUP */}
                        <p className="text-center text-sm mt-3">
                            Don’t have an account?{" "}
                            <span
                                className="text-green-700 font-semibold cursor-pointer"
                                onClick={() => navigate("/signup")}
                            >
                                Signup
                            </span>
                        </p>
                    </form>

                    {message && (
                        <p className="mt-4 text-center font-medium text-red-500 animate-pulse">
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LoginPage;
