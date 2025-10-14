"use client";
import React from "react";
import RvBreadcrumbs from "@/components/landing/page-breadcrumbs/rvbreadcrumbs";
import styles from "./login.module.css";
import LoginForm from "./LoginForm";

const LoginPage = () => {
  return (
    <div>
      <RvBreadcrumbs maintitle="Login" />

      <div className="section">
        <div className="max-w-screen-xl mx-auto px-4 md:px-0">
          <div className="flex items-center justify-center">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
