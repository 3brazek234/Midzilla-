import React, { useState } from "react";
import { useModal } from "@/context/ModalContext";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaMars,
  FaGlobe,
} from "react-icons/fa";
import { apiCLient } from "@/lib/api-client";
import {
  REGISTER_API,
  SEND_OTP_API,
  SMS_APP_KEY,
  SMS_AUTH_KEY,
} from "@/utils/constants";
import styles from "./RegisterModal.module.css";
import { toast, ToastContainer } from "react-toastify";

const RegisterModal = () => {
  const { modal, closeModal, openModal } = useModal();
  const { isRTL } = useLanguage();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "male",
    country: "",
  });

  const isVisible = modal === "register";

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError("");
  };
const sendOTP = async (phone, otpCode) => {
  try {
    const message = isRTL
      ? `رمز التحقق الخاص بك هو: ${otpCode}`
      : `Your verification code is: ${otpCode}`;

    const params = new URLSearchParams();
    params.append("appkey", "0f49bdae-7f33-4cbc-a674-36b10dc4be4a");
    params.append("authkey", "ytuCW4d3ljpURtKQtzePxtht1JuZ1BMgUcuUZUsODn6zkO703e");
    params.append("to", phone);
    params.append("message", message);
    params.append("sandbox", "false");

    // طباعة البيانات المرسلة
    console.log("OTP Request Params:", params.toString());

    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    };

    const response = await fetch("https://www.quickly-app.store/api/create-message", requestOptions);

    // طباعة استجابة الـ fetch (Status + Headers)
    

    // تحقق من حالة HTTP
    if (!response.ok) {
      const errorBody = await response.text(); // نطبع الـ response كـ text لو فيه HTML أو رسالة غير JSON
      console.error("Server Error Response:", errorBody);
      throw new Error(`Request failed with status ${response.status}`);
    }

    // تحويل الاستجابة لـ JSON
    const result = await response.json();

    // طباعة النتيجة
    console.log("OTP API Result:", result);

    // تحقق من محتوى الـ response
    if (result.message_status === "Success") {
      toast.success("تم ارسال رمز التحقق الى رقم هاتفك");
      openModal("otp");
    }

    if (!result.status) {
      throw new Error(result.message || "Failed to send OTP");
    }

    return true;

  } catch (error) {
    console.error("Failed to send OTP:", error);
    throw error; // تقدر ترجعه أو تتعامل معاه برا الفنكشن
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.first_name || !formData.last_name) {
      setError(
        isRTL ? "يرجى إدخال الاسم الكامل" : "Please enter your full name"
      );
      return;
    }
    if (!formData.email) {
      setError(
        isRTL ? "يرجى إدخال البريد الإلكتروني" : "Please enter your email"
      );
      return;
    }
    if (!formData.phone) {
      setError(
        isRTL ? "يرجى إدخال رقم الهاتف" : "Please enter your phone number"
      );
      return;
    }
    if (!formData.password) {
      setError(isRTL ? "يرجى إدخال كلمة المرور" : "Please enter a password");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError(isRTL ? "كلمات المرور غير متطابقة" : "Passwords do not match");
      return;
    }
    if (!formData.country) {
      setError(isRTL ? "يرجى اختيار الدولة" : "Please select your country");
      return;
    }
    try {
      setLoading(true);
      setError("");
      // Prepare the registration data as JSON
      const jsonData = JSON.stringify({
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        gender: formData.gender,
        country: formData.country,
      });
      // Set proper headers for JSON content
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      // Make the registration API call with JSON data
      const response = await apiCLient.post(REGISTER_API, jsonData, config);

      if (response.data.status) {
        const { customer, otp } = response.data.data;

        // إرسال OTP
        await sendOTP(customer.phone, otp);

        // إغلاق المودال
        closeModal();

        // رسالة نجاح
        alert(
          isRTL
            ? "تم إرسال رمز التحقق إلى رقم هاتفك"
            : "Verification code has been sent to your phone"
        );

        // تخزين المستخدم
        if (register) {
          await register(customer);
        }
      } else {
        setError(
          response.data.message ||
            (isRTL ? "فشل التسجيل" : "Registration failed")
        );
      }
    } catch (err) {
      // Handle API errors
      const errorMessage =
        err.response?.data?.message ||
        (isRTL ? "حدث خطأ أثناء التسجيل" : "Registration failed");
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const switchToLogin = () => {
    closeModal();
    openModal("login");
  };

  // List of countries - you can expand this list
  const countries = [
    "مصر",
    "السعودية",
    "الإمارات",
    "الكويت",
    "البحرين",
    "عمان",
    "قطر",
    "العراق",
    "الأردن",
    "لبنان",
    "المغرب",
    "تونس",
    "الجزائر",
    // Add more countries as needed
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <div className={`${styles.overlay} center`} onClick={closeModal}>
          <div
            className={`${styles.modal} ${
              isRTL ? styles.rtl : ""
            } glass-effect`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={closeModal}
              aria-label={isRTL ? "إغلاق" : "Close"}
            >
              <FaTimes />
            </button>

            <div className={styles.content}>
              <h2 className={styles.title}>
                {isRTL ? "إنشاء حساب جديد" : "Create New Account"}
              </h2>

              {error && <div className={styles.error}>{error}</div>}

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaUser className={styles.inputIcon} />
                      <input
                        type="text"
                        placeholder={isRTL ? "الاسم الأول" : "First Name"}
                        value={formData.first_name}
                        onChange={(e) =>
                          handleInputChange("first_name", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaUser className={styles.inputIcon} />
                      <input
                        type="text"
                        placeholder={isRTL ? "اسم العائلة" : "Last Name"}
                        value={formData.last_name}
                        onChange={(e) =>
                          handleInputChange("last_name", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaEnvelope className={styles.inputIcon} />
                      <input
                        type="email"
                        placeholder={isRTL ? "البريد الإلكتروني" : "Email"}
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaPhone className={styles.inputIcon} />
                      <input
                        type="tel"
                        placeholder={isRTL ? "رقم الهاتف" : "Phone Number"}
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaLock className={styles.inputIcon} />
                      <input
                        type="password"
                        placeholder={isRTL ? "كلمة المرور" : "Password"}
                        value={formData.password}
                        onChange={(e) =>
                          handleInputChange("password", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaLock className={styles.inputIcon} />
                      <input
                        type="password"
                        placeholder={
                          isRTL ? "تأكيد كلمة المرور" : "Confirm Password"
                        }
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          handleInputChange("confirmPassword", e.target.value)
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaMars className={styles.inputIcon} />
                      <select
                        value={formData.gender}
                        onChange={(e) =>
                          handleInputChange("gender", e.target.value)
                        }
                        className={styles.select}
                      >
                        <option value="male">{isRTL ? "ذكر" : "Male"}</option>
                        <option value="female">
                          {isRTL ? "أنثى" : "Female"}
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <div className={styles.inputWithIcon}>
                      <FaGlobe className={styles.inputIcon} />
                      <select
                        value={formData.country}
                        onChange={(e) =>
                          handleInputChange("country", e.target.value)
                        }
                        className={styles.select}
                      >
                        <option value="">
                          {isRTL ? "اختر الدولة" : "Select Country"}
                        </option>
                        {countries.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`${styles.submitButton} ${
                    loading ? styles.loading : ""
                  }`}
                  disabled={loading}
                >
                  {loading
                    ? isRTL
                      ? "جاري التسجيل..."
                      : "Registering..."
                    : isRTL
                    ? "تسجيل"
                    : "Register"}
                </button>
              </form>

              <p className={styles.switchText}>
                {isRTL ? "لديك حساب بالفعل؟" : "Already have an account?"}{" "}
                <button className={styles.switchButton} onClick={switchToLogin}>
                  {isRTL ? "تسجيل الدخول" : "Login"}
                </button>
              </p>
            </div>
          </div>
          <ToastContainer position="top-center" />
        </div>
      )}
    </AnimatePresence>
  );
};

export default RegisterModal;
