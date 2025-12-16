import React, { useEffect, useState } from "react";
import signupanimation from "../assets/sign-up-animation.svg";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaKey,
  FaLeaf,
  FaUser,
  FaPhoneAlt,
  FaRedo,
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

/* ================= VALIDATION HELPERS ================= */
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidPassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);

const isValidPhone = (phone) =>
  /^[1-9][0-9]{9}$/.test(phone); // ❌ cannot start with 0

const isValidName = (name) =>
  /^[A-Za-z ]{3,}$/.test(name);

const isValidOtp = (otp) =>
  /^[0-9]{6}$/.test(otp);

function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-200 to-lime-200 font-sans">
      <Toaster position="top-right" />
      <MainSection />
    </div>
  );
}

const MainSection = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [timer, setTimer] = useState(60);

  const navigate = useNavigate();

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!isOtpSent || timer === 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [isOtpSent, timer]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= SEND / RESEND OTP ================= */
  const sendOtp = async (isResend = false) => {
    if (!isValidName(form.name)) {
      toast.error("Name must be at least 3 letters");
      return;
    }
    if (!isValidPhone(form.phone)) {
      toast.error("Enter valid 10-digit mobile number (cannot start with 0)");
      return;
    }
    if (!isValidEmail(form.email)) {
      toast.error("Enter a valid email address");
      return;
    }
    if (!isValidPassword(form.password)) {
      toast.error(
        "Password must be 8+ chars with uppercase, lowercase, number & special character"
      );
      return;
    }

    try {
      setLoadingOtp(true);
      toast.loading(isResend ? "Resending OTP..." : "Sending OTP...", {
        id: "otp",
      });

      const response = await fetch("http://localhost:4000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.dismiss("otp");

        if (data.message === "User already exists. Please login.") {
          toast.error(data.message);
          setTimeout(() => navigate("/login"), 1000);
          return;
        }

        toast.error(data.message || "Failed to send OTP");
        return;
      }

      setIsOtpSent(true);
      setTimer(60);
      toast.success("OTP sent successfully", { id: "otp" });
    } catch {
      toast.error("Something went wrong", { id: "otp" });
    } finally {
      setLoadingOtp(false);
      toast.dismiss("otp");
    }
  };

  /* ================= VERIFY OTP ================= */
  const handleSignUp = async () => {
    if (!isValidOtp(otp)) {
      toast.error("OTP must be 6 digits");
      return;
    }

    try {
      toast.loading("Verifying OTP...", { id: "verify" });

      const response = await fetch("http://localhost:4000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          otp,
          name: form.name,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Invalid OTP", { id: "verify" });
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Signup successful 🎉", { id: "verify" });
      setTimeout(() => navigate("/login"), 500);
    } catch {
      toast.error("Verification failed", { id: "verify" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-10">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-40">

        {/* LEFT */}
        <div className="relative w-[380px] hover:scale-105 transition-all duration-700">
          <img src={signupanimation} alt="Signup" className="drop-shadow-2xl" />
          <FaLeaf className="absolute top-3 right-4 text-green-700 animate-bounce" size={35} />
        </div>

        {/* RIGHT CARD */}
        <div className="bg-gradient-to-br from-green-200 via-emerald-300 to-lime-300
                        p-10 rounded-3xl shadow-2xl border border-green-500/40 w-[380px]">

          <h1 className="text-3xl font-extrabold text-green-900 text-center mb-6">
            Create Your Account ♻
          </h1>

          <form className="space-y-5">

            <Input
              icon={<FaUser />}
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <Input
              icon={<FaPhoneAlt />}
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "phone",
                    value: e.target.value.replace(/\D/g, "").slice(0, 10),
                  },
                })
              }
            />

            <Input
              icon={<FaKey />}
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />

            <Input
              icon={<FaEnvelope />}
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />

            {!isOtpSent && (
              <button
                type="button"
                onClick={() => sendOtp(false)}
                disabled={loadingOtp}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl font-semibold text-white transition-all border-2
                ${
                  loadingOtp
                    ? "bg-green-400 border-green-600 cursor-not-allowed"
                    : "bg-green-800 border-green-900 hover:bg-green-900 hover:border-green-950 shadow-xl"
                }`}
              >
                {loadingOtp && (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                )}
                Send OTP
              </button>
            )}

            {isOtpSent && (
              <>
                <Input
                  icon={<FaKey />}
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                />

                <button
                  type="button"
                  onClick={handleSignUp}
                  className="w-full bg-emerald-800 border-2 border-emerald-900 hover:bg-emerald-900 text-white py-2 rounded-xl font-semibold shadow-xl"
                >
                  Verify & Continue
                </button>

                <button
                  type="button"
                  disabled={timer > 0}
                  onClick={() => sendOtp(true)}
                  className={`w-full flex items-center justify-center gap-2 text-sm font-semibold mt-2
                  ${
                    timer > 0
                      ? "text-green-700 cursor-not-allowed"
                      : "text-green-900 hover:underline"
                  }`}
                >
                  <FaRedo />
                  {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </button>
              </>
            )}
          </form>

          <p className="text-center text-sm mt-4 text-green-900">
            Already have an account?{" "}
            <span
              className="font-semibold cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

/* ================= INPUT COMPONENT ================= */
const Input = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-800">
      {icon}
    </span>
    <input
      {...props}
      className="w-full mt-1 pl-11 pr-3 py-2 rounded-xl
                 border border-green-600/40
                 bg-green-50/70
                 text-green-900 placeholder-green-700
                 shadow-sm focus:ring-2 focus:ring-green-800 focus:border-green-800"
    />
  </div>
);

export default SignupPage;
