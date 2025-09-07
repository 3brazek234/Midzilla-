import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { apiCLient } from "@/lib/api-client";
import {
  LOGIN_API,
  PROFILE_API,
  FORGOT_PASSWORD_API,
  RESET_PASSWORD_API,
} from "@/utils/constants";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing auth on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          // Set token in axios headers
          apiCLient.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${token}`;
          // Fetch user profile
          const response = await apiCLient.get(PROFILE_API);
          if (response.data.status) {
            setUser(response.data.data.customer);
          } else {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
          }
        } catch (error) {
          console.error("Error fetching profile:", error);
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = useCallback(async (credentials) => {
    try {
      setIsLoading(true);
      const response = await apiCLient.post(LOGIN_API, credentials);

      if (response.data.status) {
        // Check if token exists in response
        const token = response.data.data?.token || response.data.token;
        if (!token) {
          return { success: false, error: "No token received from server" };
        }

        // Set token in localStorage and axios headers
        localStorage.setItem("token", token);
        apiCLient.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        // Fetch user profile
        const profileResponse = await apiCLient.get(PROFILE_API);
        if (profileResponse.data.status) {
          const userProfile = profileResponse.data.data.customer;
          setUser(userProfile);
          localStorage.setItem("user", JSON.stringify(userProfile));
          return { success: true, user: userProfile };
        }
        return { success: false, error: "Failed to fetch profile" };
      } else {
        return {
          success: false,
          error: response.data.message || "Login failed",
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error:
          error.response?.data?.message || "Login failed. Please try again.",
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Register function
  const register = useCallback(async (userData) => {
    try {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          userData.name
        )}&background=62b52f&color=fff`,
        joinDate: new Date().toISOString(),
        preferences: {
          notifications: true,
          newsletter: true,
        },
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch (error) {
      console.error("Register error:", error);
      return { success: false, error: "Registration failed" };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Logout function
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete apiCLient.defaults.headers.common["Authorization"];
  }, []);

  // Update user profile
  const updateProfile = useCallback(async (updates) => {
    try {
      const response = await apiCLient.put(PROFILE_API, updates);
      if (response.data.status) {
        const updatedProfile = response.data.data.customer;
        setUser(updatedProfile);
        localStorage.setItem("user", JSON.stringify(updatedProfile));
        return { success: true, user: updatedProfile };
      }
      return {
        success: false,
        error: response.data.message || "Update failed",
      };
    } catch (error) {
      console.error("Update profile error:", error);
      return {
        success: false,
        error: error.response?.data?.message || "Failed to update profile",
      };
    }
  }, []);

  // Send OTP for password reset
  const sendOTP = useCallback(async (email) => {
    try {
      setIsLoading(true);
      const response = await apiCLient.post(FORGOT_PASSWORD_API, { email });

      if (response.data.status) {
        return { success: true, otp: response.data.data.otp };
      }
      throw new Error(response.data.message || "Failed to send OTP");
    } catch (error) {
      console.error("Send OTP error:", error);
      throw new Error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Reset password with OTP
  const resetPassword = useCallback(async (data) => {
    try {
      setIsLoading(true);
      const response = await apiCLient.post(RESET_PASSWORD_API, data);

      if (response.data.status) {
        return { success: true };
      }
      throw new Error(response.data.message || "Failed to reset password");
    } catch (error) {
      console.error("Reset password error:", error);
      throw new Error(
        error.response?.data?.message || "Failed to reset password"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Verify OTP
  const verifyOTP = useCallback(async (otpCode) => {
    try {
      setIsLoading(true);
      // Simulate API call to verify OTP
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In real app, this would verify the OTP with backend
      // For demo purposes, accept any 6-digit code
      if (otpCode.length === 6) {
        console.log("OTP verified successfully");
        return { success: true };
      } else {
        throw new Error("Invalid OTP");
      }
    } catch (error) {
      console.error("Verify OTP error:", error);
      throw new Error("Invalid OTP code");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update password
  const updatePassword = useCallback(async (newPassword) => {
    try {
      setIsLoading(true);
      // Simulate API call to update password
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In real app, this would update password in backend
      console.log("Password updated successfully");
      return { success: true };
    } catch (error) {
      console.error("Update password error:", error);
      throw new Error("Failed to update password");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Memoized values
  const authValues = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      sendOTP,
      resetPassword,
    }),
    [
      user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      sendOTP,
      resetPassword,
    ]
  );

  return (
    <AuthContext.Provider value={authValues}>{children}</AuthContext.Provider>
  );
};
