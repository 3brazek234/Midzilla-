import React, { useEffect, useCallback, useState } from "react";
import { useModal } from "@/context/ModalContext";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaTimes,
  FaEnvelope,
  FaPhone,
  FaTicketAlt,
  FaHistory,
  FaCog,
  FaSignOutAlt,
  FaPen,
  FaCheck,
  FaTimes as FaTimesCircle,
  FaLock,
} from "react-icons/fa";
import { AnimatePresence } from "framer-motion";
import styles from "./ProfileModal.module.css";

const ProfileModal = () => {
  const { modal, closeModal, openModal } = useModal();
  const { user, logout, updateProfile } = useAuth();
  const { isRTL, t } = useLanguage();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    gender: "",
    country: "",
  });
  const [error, setError] = useState("");

  const isVisible = modal === "profile";

  // Initialize edited data when modal opens
  useEffect(() => {
    if (isVisible && user) {
      setEditedData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
        phone: user.phone || "",
        gender: user.gender || "",
        country: user.country || "",
      });
    }
  }, [isVisible, user]);

  // Handle ESC key
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape" && isVisible) {
        if (isEditing) {
          setIsEditing(false);
          setEditedData({
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            email: user.email || "",
            phone: user.phone || "",
            gender: user.gender || "",
            country: user.country || "",
          });
        } else {
          closeModal();
        }
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, [isVisible, closeModal, isEditing, user]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVisible]);

  const handleNavigation = useCallback(
    (path) => {
      closeModal();
      navigate(path);
    },
    [closeModal, navigate]
  );

  const handleLogout = useCallback(() => {
    logout();
    closeModal();
  }, [logout, closeModal]);

  const handleEditToggle = () => {
    if (isEditing) {
      setIsEditing(false);
      setEditedData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
        phone: user.phone || "",
        gender: user.gender || "",
        country: user.country || "",
      });
      setError("");
    } else {
      setIsEditing(true);
    }
  };

  const handleInputChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError("");
  };

  const handleSaveChanges = async () => {
    try {
      const result = await updateProfile(editedData);
      if (result.success) {
        setIsEditing(false);
        setError("");
      } else {
        setError(result.error || t.profile.updateFailed);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
      setError(t.profile.updateError || "Failed to update profile");
    }
  };

  const handleResetPassword = () => {
    closeModal();
    openModal("resetPassword");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className={`${styles.overlay} center`} onClick={closeModal}>
          <div
            className={`${styles.modal} ${
              isRTL ? styles.rtl : ""
            } glass-effect gpu-accelerated column`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className={styles.closeBtn}
              onClick={closeModal}
              aria-label={isRTL ? "إغلاق" : "Close"}
            >
              <FaTimes />
            </button>

            {/* Edit Button */}
            <button
              className={`${styles.editBtn} ${isEditing ? styles.editing : ""}`}
              onClick={handleEditToggle}
              aria-label={
                isEditing
                  ? isRTL
                    ? "إلغاء"
                    : "Cancel"
                  : isRTL
                  ? "تعديل"
                  : "Edit"
              }
            >
              {isEditing ? <FaTimesCircle /> : <FaPen />}
            </button>

            {/* Content */}
            <div className={styles.content}>
              {/* User Avatar & Basic Info */}
              <div className={`${styles.userSection} center column`}>
                <div className={styles.avatarContainer}>
                  <div className={`${styles.avatarPlaceholder} center`}>
                    <FaUser className={styles.avatarIcon} />
                  </div>
                </div>
                {isEditing ? (
                  <div className={styles.nameInputs}>
                    <input
                      type="text"
                      className={styles.nameInput}
                      value={editedData.first_name}
                      onChange={(e) =>
                        handleInputChange("first_name", e.target.value)
                      }
                      placeholder={isRTL ? "الاسم الأول" : "First Name"}
                    />
                    <input
                      type="text"
                      className={styles.nameInput}
                      value={editedData.last_name}
                      onChange={(e) =>
                        handleInputChange("last_name", e.target.value)
                      }
                      placeholder={isRTL ? "اسم العائلة" : "Last Name"}
                    />
                  </div>
                ) : (
                  <h3 className={styles.userName}>{`${user?.first_name || ""} ${
                    user?.last_name || ""
                  }`}</h3>
                )}
              </div>

              {/* User Information */}
              <div className={styles.infoSection}>
                <div className={`${styles.infoItem} row`}>
                  <FaEnvelope className={styles.infoIcon} />
                  <div className={styles.infoDetails}>
                    <span className={styles.infoLabel}>
                      {isRTL ? "البريد الإلكتروني" : "Email"}
                    </span>
                    {isEditing ? (
                      <input
                        type="email"
                        className={styles.infoInput}
                        value={editedData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder={isRTL ? "البريد الإلكتروني" : "Email"}
                      />
                    ) : (
                      <span className={styles.infoValue}>{user?.email}</span>
                    )}
                  </div>
                </div>

                <div className={`${styles.infoItem} row`}>
                  <FaPhone className={styles.infoIcon} />
                  <div className={styles.infoDetails}>
                    <span className={styles.infoLabel}>
                      {isRTL ? "رقم الهاتف" : "Phone Number"}
                    </span>
                    {isEditing ? (
                      <input
                        type="tel"
                        className={styles.infoInput}
                        value={editedData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder={isRTL ? "رقم الهاتف" : "Phone Number"}
                      />
                    ) : (
                      <span className={styles.infoValue}>{user?.phone}</span>
                    )}
                  </div>
                </div>

                {/* Additional Fields */}
                <div className={`${styles.infoItem} row`}>
                  <div className={styles.infoDetails}>
                    <span className={styles.infoLabel}>
                      {isRTL ? "الجنس" : "Gender"}
                    </span>
                    {isEditing ? (
                      <select
                        className={styles.infoInput}
                        value={editedData.gender}
                        onChange={(e) =>
                          handleInputChange("gender", e.target.value)
                        }
                      >
                        <option value="">
                          {isRTL ? "اختر الجنس" : "Select Gender"}
                        </option>
                        <option value="male">{isRTL ? "ذكر" : "Male"}</option>
                        <option value="female">
                          {isRTL ? "أنثى" : "Female"}
                        </option>
                      </select>
                    ) : (
                      <span className={styles.infoValue}>
                        {user?.gender === "male"
                          ? isRTL
                            ? "ذكر"
                            : "Male"
                          : user?.gender === "female"
                          ? isRTL
                            ? "أنثى"
                            : "Female"
                          : ""}
                      </span>
                    )}
                  </div>
                </div>

                <div className={`${styles.infoItem} row`}>
                  <div className={styles.infoDetails}>
                    <span className={styles.infoLabel}>
                      {isRTL ? "البلد" : "Country"}
                    </span>
                    {isEditing ? (
                      <input
                        type="text"
                        className={styles.infoInput}
                        value={editedData.country}
                        onChange={(e) =>
                          handleInputChange("country", e.target.value)
                        }
                        placeholder={isRTL ? "البلد" : "Country"}
                      />
                    ) : (
                      <span className={styles.infoValue}>{user?.country}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && <div className={styles.error}>{error}</div>}

              {/* Save Changes Button - Only shown when editing */}
              {isEditing && (
                <div className={styles.saveSection}>
                  <button
                    className={`${styles.saveBtn} row`}
                    onClick={handleSaveChanges}
                  >
                    <FaCheck className={styles.saveIcon} />
                    <span>{isRTL ? "حفظ التغييرات" : "Save Changes"}</span>
                  </button>
                </div>
              )}

              {/* Navigation Links - Hidden when editing */}
              {!isEditing && (
                <>
                  <div className={styles.linksSection}>
                    <button
                      className={`${styles.linkItem} btn-secondary row`}
                      onClick={() => handleNavigation("/tickets")}
                    >
                      <FaTicketAlt className={styles.linkIcon} />
                      <span>{isRTL ? "التذاكر" : "Tickets"}</span>
                    </button>

                    <button
                      className={`${styles.linkItem} btn-secondary row`}
                      onClick={() => handleNavigation("/orders")}
                    >
                      <FaHistory className={styles.linkIcon} />
                      <span>{isRTL ? "طلباتي" : "My Orders"}</span>
                    </button>

                    <button
                      className={`${styles.linkItem} btn-secondary row`}
                      onClick={() => handleNavigation("/settings")}
                    >
                      <FaCog className={styles.linkIcon} />
                      <span>{isRTL ? "الإعدادات" : "Settings"}</span>
                    </button>

                    <button
                      className={`${styles.linkItem} btn-secondary row`}
                      onClick={handleResetPassword}
                    >
                      <FaLock className={styles.linkIcon} />
                      <span>
                        {isRTL ? "تغيير كلمة المرور" : "Reset Password"}
                      </span>
                    </button>
                  </div>

                  {/* Logout Button - Hidden when editing */}
                  <div className={styles.logoutSection}>
                    <button
                      className={`${styles.logoutBtn} row`}
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt className={styles.logoutIcon} />
                      <span>{isRTL ? "تسجيل الخروج" : "Logout"}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProfileModal;
