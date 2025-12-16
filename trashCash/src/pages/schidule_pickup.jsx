import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Pickup_svg from "../assets/Schidule_pickup_svg.svg";
import { FaLeaf } from "react-icons/fa6";
import { toast } from "react-hot-toast";

function SchedulePickupForm() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState(null);
  const [isLocating, setIsLocating] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    weight: "",
    remarks: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  /* ================= AUTH ================= */
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      navigate("/signup");
      return;
    }

    const user = JSON.parse(savedUser);
    setFormData((prev) => ({
      ...prev,
      name: user.name,
      email: user.email,
      phone: user.phone,
    }));
  }, [navigate]);

  /* ================= GET CURRENT LOCATION ================= */
const getCurrentLocation = async () => {
  if (!navigator.geolocation) {
    toast.error("Geolocation not supported");
    return;
  }

  setIsLocating(true);

  // 🔒 Check permission state FIRST
  try {
    if (navigator.permissions) {
      const status = await navigator.permissions.query({ name: "geolocation" });

      if (status.state === "denied") {
        toast.error(
          "Location is blocked permanently. Enable it from browser settings 🔒"
        );
        setIsLocating(false);
        return;
      }
    }
  } catch (e) {
    console.warn("Permission API not available");
  }

  // ✅ Try normal getCurrentPosition
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      await handleSuccess(position);
    },
    async (error) => {
      console.warn("getCurrentPosition failed, trying watchPosition", error);

      // 🔁 FALLBACK: watchPosition (works when getCurrentPosition fails)
      const watchId = navigator.geolocation.watchPosition(
        async (position) => {
          navigator.geolocation.clearWatch(watchId);
          await handleSuccess(position);
        },
        (err) => {
          setIsLocating(false);
          showGeoError(err);
        },
        { enableHighAccuracy: true }
      );
    },
    {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 0,
    }
  );
};

const handleSuccess = async (position) => {
  const { latitude, longitude } = position.coords;
  setCoords({ latitude, longitude });

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
    );
    const data = await res.json();

    const address = [
      data.address?.suburb,
      data.address?.city || data.address?.town,
      data.address?.state,
      data.address?.country,
    ]
      .filter(Boolean)
      .join(", ");

    setLocation(address || data.display_name);
    toast.success("Location fetched 📍");
  } catch {
    toast.error("Address fetch failed");
  } finally {
    setIsLocating(false);
  }
};

const showGeoError = (error) => {
  if (error.code === 1)
    toast.error("Location blocked. Enable it from browser 🔒");
  else if (error.code === 2)
    toast.error("Location unavailable. Turn ON GPS");
  else if (error.code === 3)
    toast.error("Location timeout. Try again");
  else toast.error("Location error");

  console.error("Geolocation error:", error);
};


  /* ================= FORM HANDLING ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    let newErrors = {};

    if (!formData.name) newErrors.name = "Name required";
    if (!emailRegex.test(formData.email)) newErrors.email = "Valid email required";
    if (!phoneRegex.test(formData.phone)) newErrors.phone = "Valid phone required";
    if (!formData.weight) newErrors.weight = "Select weight";
    if (!location) newErrors.location = "Location required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await axios.post("http://localhost:4000/api/orders/add", {
        name: formData.name,
        email: formData.email,
        mobileNumber: formData.phone,
        weight: formData.weight,
        remarks: formData.remarks,
        currentLocation: location,
        latitude: coords?.latitude,
        longitude: coords?.longitude,
      });

      toast.success("Pickup scheduled ♻️");
      navigate("/home");
    } catch {
      toast.error("Failed to schedule pickup");
    } finally {
      setIsLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex justify-center items-center px-4 py-10 bg-gradient-to-b from-green-50 via-emerald-50 to-lime-100">
      <div className="w-full max-w-6xl bg-white/60 backdrop-blur-2xl rounded-3xl shadow-xl p-10 flex flex-wrap lg:flex-nowrap gap-12">

        {/* IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img src={Pickup_svg} alt="Pickup" className="max-w-md" />
        </div>

        {/* FORM */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl font-extrabold text-[#0b3d2e] mb-6 flex items-center gap-3">
            <FaLeaf className="text-green-600" /> Schedule Pickup
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {["name", "email", "phone"].map((field) => (
              <input
                key={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={field}
                className="w-full px-4 py-3 rounded-xl border"
              />
            ))}

            <select
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border"
            >
              <option value="">Select Weight</option>
              <option value="1-5 KG">1–5 KG</option>
              <option value="6-10 KG">6–10 KG</option>
              <option value="10+ KG">10+ KG</option>
            </select>

            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              placeholder="Remarks (optional)"
              className="w-full px-4 py-3 rounded-xl border h-24"
            />

            {/* LOCATION BUTTON */}
            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={isLocating}
              className="w-full bg-blue-600 shadow-lg border text-white py-3 rounded-xl"
            >
              {isLocating ? "Fetching Location..." : "📍 Get Current Location"}
            </button>

            {location && (
              <p className="bg-green-100 text-green-700 px-4 py-2 rounded-xl">
                📍 {location}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 text-white py-3 border rounded-xl shadow-lg"
            >
              {isLoading ? "Scheduling..." : "Schedule Pickup"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SchedulePickupForm;
