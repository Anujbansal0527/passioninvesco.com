"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import styles from "./login.module.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FaLock, FaUser } from "react-icons/fa6";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [desk, setDesk] = useState("");

  const [provider, setProvider] = useState({
    username: "",
    password: "",
    loginFor: "",
    siteUrl: "",
    callbackUrl: "",
  });

  // fetch site settings
  useEffect(() => {
    const fetchSiteData = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_NEXTAUTH_URL}/api/admin/site-settings`
        );
        if (res.status === 200 && res.data[0]) {
          setProvider((prev) => ({
            ...prev,
            siteUrl: res?.data[0]?.siteurl,
            callbackUrl: res?.data[0]?.callbackurl,
          }));
        }
      } catch (error) {
        toast.error("Failed to fetch site settings");
      }
    };

    fetchSiteData();
  }, []);

  // fetch login desk roles dynamically
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_NEXTAUTH_URL}/api/login/login-desk`
        );

        if (res.status === 200 && res.data?.data?.length > 0) {
          const deskData = res.data.data[0];
          setDesk(deskData.name || deskData.loginitems[0].login_desk);
          setRoles(deskData.loginitems || []);

          if (deskData.loginitems.length > 0) {
            setSelectedRole(deskData.loginitems[0].login_value);
            setProvider((prev) => ({
              ...prev,
              loginFor: deskData.loginitems[0].login_value,
            }));
          }
        }
      } catch (error) {
        toast.error("Failed to fetch login desk data");
      }
    };

    fetchRoles();
  }, []);

  // map role ADMIN → ADVISOR
  useEffect(() => {
    if (selectedRole) {
      setProvider((prev) => ({
        ...prev,
        loginFor: selectedRole === "ADMIN" ? "ADVISOR" : selectedRole,
      }));
    }
  }, [selectedRole]);

  // handle submit
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const endpoint =
        desk === "ARN" ? "/api/login/arn-login" : "/api/login/ifa-login";

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_NEXTAUTH_URL}${endpoint}`,
        provider
      );

      if (res.data.status === true) {
        toast.success("Login successful 🎉");
        router.push(res.data.url);
      } else {
        toast.error(res.data.msg || "Login failed");
      }
    } catch (error) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[450px]">
      <div className={styles.loginBox}>
        <div className={styles.userIcon}>
          <FaUser size={35} />
        </div>

        {/* Role Tabs */}
        <div className={styles.roleTabs}>
          {roles.map((role) => (
            <button
              key={role._id}
              className={`${styles.tabBtn} ${
                selectedRole === role.login_value ? styles.active : ""
              }`}
              onClick={() => setSelectedRole(role.login_value)}
            >
              {role.login_name}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <FaUser className={styles.icon} />
            <input
              type="text"
              placeholder="User Name"
              value={provider.username}
              onChange={(e) =>
                setProvider({ ...provider, username: e.target.value })
              }
            />
          </div>

          <div className={styles.inputGroup}>
            <FaLock className={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={provider.password}
              onChange={(e) =>
                setProvider({ ...provider, password: e.target.value })
              }
            />
            <span
              className={styles.eyeIcon}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </span>
          </div>

          <div className={styles.ForgotPasswordM}>
            <button type="button">Forgot your password?</button>
          </div>

          <button type="submit" className={styles.loginBtn} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
