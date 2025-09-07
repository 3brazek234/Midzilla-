import React, { useState, useRef, useEffect } from "react";
import { useModal } from "@/context/ModalContext";
import { useLanguage } from "@/context/LanguageContext";
import { AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { apiCLient } from "@/lib/api-client";
import {
  VERIFY_OTP_API,
  SEND_OTP_API,
  SMS_APP_KEY,
  SMS_AUTH_KEY,
} from "@/utils/constants";
import styles from "./otpModal.module.css";

export default function OtpModal() {
  const { modal, modalData, closeModal } = useModal();
  const { isRTL } = useLanguage();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const inputRefs = useRef([]);

  const isVisible = modal === "otp";
  const { phoneNumber, customerId, expiresAt } = modalData || {};

  useEffect(() => {
    if (isVisible && inputRefs.current[0]) {
      inputRefs.current[0].focus();

      // Set initial countdown timer
      if (expiresAt) {
        const expiryTime = new Date(expiresAt).getTime();
        const now = new Date().getTime();
        const initialTimeLeft = Math.max(
          0,
          Math.floor((expiryTime - now) / 1000)
        );
        setTimeLeft(initialTimeLeft);
      }
    }
  }, [isVisible, expiresAt]);

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleChange = (index, value) => {
    if (value.length > 1) {
      value = value[value.length - 1];
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // Move to previous input on backspace if current input is empty
      inputRefs.current[index - 1].focus();
    }
  };

  const resendOTP = async () => {
    try {
      setResendLoading(true);
      setError("");

      const smsData = {
        app_key: SMS_APP_KEY,
        auth_key: SMS_AUTH_KEY,
        to: phoneNumber,
        message: "Your new verification code will be sent",
        sandbox: false,
      };

      await apiCLient.post(SEND_OTP_API, smsData);

      // Reset countdown timer (10 minutes = 600 seconds)
      setTimeLeft(600);
    } catch (error) {
      setError(
        isRTL
          ? "فشل إرسال رمز التحقق. يرجى المحاولة مرة أخرى"
          : "Failed to send verification code. Please try again"
      );
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setError(isRTL ? "يرجى إدخال جميع الأرقام" : "Please enter all digits");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await apiCLient.post(VERIFY_OTP_API, {
        customer_id: customerId,
        otp: otpString,
      });

      if (response.data.status) {
        closeModal();
        // You might want to trigger a success callback or redirect here
      } else {
        setError(
          response.data.message ||
            (isRTL ? "رمز التحقق غير صحيح" : "Invalid verification code")
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (isRTL ? "فشل التحقق من الرمز" : "Failed to verify code")
      );
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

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
                {isRTL ? "أدخل رمز التحقق" : "Enter Verification Code"}
              </h2>

              <p className={styles.description}>
                {isRTL
                  ? `لقد أرسلنا رمز التحقق إلى ${phoneNumber}`
                  : `We've sent a verification code to ${phoneNumber}`}
              </p>

              {error && <div className={styles.error}>{error}</div>}

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.otpInputs}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className={styles.otpInput}
                      required
                      disabled={loading}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className={`${styles.submitButton} ${
                    loading ? styles.loading : ""
                  }`}
                  disabled={loading || resendLoading}
                >
                  {loading
                    ? isRTL
                      ? "جاري التحقق..."
                      : "Verifying..."
                    : isRTL
                    ? "تحقق"
                    : "Verify"}
                </button>

                <div className={styles.resendSection}>
                  {timeLeft > 0 ? (
                    <p>
                      {isRTL
                        ? `يمكنك طلب رمز جديد خلال ${formatTime(timeLeft)}`
                        : `You can request a new code in ${formatTime(
                            timeLeft
                          )}`}
                    </p>
                  ) : (
                    <>
                      <p>
                        {isRTL ? "لم تستلم الرمز؟" : "Didn't receive the code?"}
                      </p>
                      <button
                        type="button"
                        className={styles.resendButton}
                        onClick={resendOTP}
                        disabled={resendLoading || timeLeft > 0}
                      >
                        {resendLoading
                          ? isRTL
                            ? "جاري إعادة الإرسال..."
                            : "Resending..."
                          : isRTL
                          ? "إعادة إرسال الرمز"
                          : "Resend Code"}
                      </button>
                    </>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
