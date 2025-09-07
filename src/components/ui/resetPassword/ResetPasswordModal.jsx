import React, { useState } from "react";
import { useModal } from "@/context/ModalContext";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { FaTimes, FaEnvelope, FaLock, FaKey } from "react-icons/fa";
import { AnimatePresence } from "framer-motion";
import styles from "./ResetPasswordModal.module.css";

const STEPS = {
  INITIAL: "INITIAL",
  OTP_VERIFICATION: "OTP_VERIFICATION",
  NEW_PASSWORD: "NEW_PASSWORD",
};

const ResetPasswordModal = () => {
  const { modal, closeModal } = useModal();
  const { isRTL } = useLanguage();
  const { user, sendOTP, resetPassword } = useAuth();
  const [step, setStep] = useState(STEPS.INITIAL);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [receivedOtp, setReceivedOtp] = useState("");

  const isVisible = modal === "resetPassword";

  // Reset modal state when closing
  const resetModalState = () => {
    setStep(STEPS.INITIAL);
    setOtp(["", "", "", "", "", ""]);
    setPassword("");
    setConfirmPassword("");
    setError("");
    setLoading(false);
    setReceivedOtp("");
  };

  // Reset state when modal closes
  React.useEffect(() => {
    if (!isVisible) {
      resetModalState();
    }
  }, [isVisible]);

  const handleSendOTP = async () => {
    if (!user?.email) {
      setError(
        isRTL ? "البريد الإلكتروني غير متوفر" : "Email is not available"
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      const result = await sendOTP(user.email);
      if (result.success) {
        setReceivedOtp(result.otp);
        setStep(STEPS.OTP_VERIFICATION);
      }
    } catch (err) {
      setError(
        isRTL ? "فشل في إرسال رمز التحقق" : "Failed to send verification code"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOTPChange = (index, value) => {
    if (value.length > 1) return; // Prevent multiple digits
    const newOTP = [...otp];
    newOTP[index] = value;
    setOtp(newOTP);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOTPKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) {
      setError(
        isRTL
          ? "يرجى إدخال رمز التحقق كاملاً"
          : "Please enter the complete verification code"
      );
      return;
    }

    if (otpString !== receivedOtp) {
      setError(isRTL ? "رمز التحقق غير صحيح" : "Invalid verification code");
      return;
    }

    setStep(STEPS.NEW_PASSWORD);
  };

  const handleUpdatePassword = async () => {
    if (!user?.email) {
      setError(
        isRTL ? "البريد الإلكتروني غير متوفر" : "Email is not available"
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(isRTL ? "كلمات المرور غير متطابقة" : "Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError(
        isRTL
          ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل"
          : "Password must be at least 8 characters"
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      const result = await resetPassword({
        email: user.email,
        otp: receivedOtp,
        password: password,
      });

      if (result.success) {
        resetModalState();
        closeModal();
      }
    } catch (err) {
      setError(
        isRTL ? "فشل في تحديث كلمة المرور" : "Failed to update password"
      );
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case STEPS.INITIAL:
        return (
          <div className={styles.stepContent}>
            <FaEnvelope className={styles.stepIcon} />
            <h3 className={styles.stepTitle}>
              {isRTL ? "إعادة تعيين كلمة المرور" : "Reset Password"}
            </h3>
            <p className={styles.stepDescription}>
              {isRTL
                ? "سنرسل رمز تحقق إلى بريدك الإلكتروني"
                : "We will send a verification code to your email"}
            </p>
            <div className={styles.emailDisplay}>
              <span>{user?.email}</span>
            </div>
            <button
              className={`${styles.actionButton} ${
                loading ? styles.loading : ""
              }`}
              onClick={handleSendOTP}
              disabled={loading}
            >
              {isRTL ? "إرسال رمز التحقق" : "Send Verification Code"}
            </button>
          </div>
        );

      case STEPS.OTP_VERIFICATION:
        return (
          <div className={styles.stepContent}>
            <FaKey className={styles.stepIcon} />
            <h3 className={styles.stepTitle}>
              {isRTL ? "أدخل رمز التحقق" : "Enter Verification Code"}
            </h3>
            <p className={styles.stepDescription}>
              {isRTL
                ? "تم إرسال رمز التحقق إلى بريدك الإلكتروني"
                : "A verification code has been sent to your email"}
            </p>
            <div className={styles.otpContainer}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOTPChange(index, e.target.value)}
                  onKeyDown={(e) => handleOTPKeyDown(index, e)}
                  className={styles.otpInput}
                />
              ))}
            </div>
            <button
              className={`${styles.actionButton} ${
                loading ? styles.loading : ""
              }`}
              onClick={handleVerifyOTP}
              disabled={loading}
            >
              {isRTL ? "تحقق من الرمز" : "Verify Code"}
            </button>
          </div>
        );

      case STEPS.NEW_PASSWORD:
        return (
          <div className={styles.stepContent}>
            <FaLock className={styles.stepIcon} />
            <h3 className={styles.stepTitle}>
              {isRTL ? "أدخل كلمة المرور الجديدة" : "Enter New Password"}
            </h3>
            <div className={styles.passwordInputs}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRTL ? "كلمة المرور الجديدة" : "New Password"}
                className={styles.passwordInput}
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={isRTL ? "تأكيد كلمة المرور" : "Confirm Password"}
                className={styles.passwordInput}
              />
            </div>
            <button
              className={`${styles.actionButton} ${
                loading ? styles.loading : ""
              }`}
              onClick={handleUpdatePassword}
              disabled={loading}
            >
              {isRTL ? "تحديث كلمة المرور" : "Update Password"}
            </button>
          </div>
        );
    }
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

            {error && <div className={styles.error}>{error}</div>}
            {renderStepContent()}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResetPasswordModal;
