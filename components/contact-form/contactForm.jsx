"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import styles from "./ContactForm.module.css";
import { useRouter } from "next/navigation"; // Add this import at top

const FormSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Username must be at least 2 characters." }),
  mobile: z.string().nonempty({ message: "Mobile number is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  service: z.string().nonempty({ message: "Please select a service." }),
  message: z.string().optional(),
});

export function InputForm({ services, siteData }) {
  const [captcha, setCaptcha] = useState("");
  const [captchaImage, setCaptchaImage] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // Initialize router

  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
      mobile: "",
      email: "",
      service: "",
      message: "",
    },
  });

  // Generate captcha on mount
  useEffect(() => {
    refreshCaptcha();
  }, []);

  const refreshCaptcha = () => {
    const randomString = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
    setCaptcha(randomString);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40">
      <rect width="100%" height="100%" fill="#f1f1f1"/>
      <text x="10" y="28" font-size="20" font-family="monospace" fill="#333">${randomString}</text>
    </svg>`;
    setCaptchaImage(`data:image/svg+xml;base64,${btoa(svg)}`);
    setUserCaptcha("");
  };

  const onSubmit = async (data) => {
    if (userCaptcha.toUpperCase() !== captcha) {
      alert("Captcha does not match. Please try again.");
      refreshCaptcha();
      return;
    }

    setLoading(true);
    const emaildata = {
      user: data?.username,
      to: data?.email,
      subject: "Thank You for Your Enquiry!",
      text: `Dear ${data?.username}, We sincerely appreciate your interest and the time you took to fill out our enquiry form. We have received your details, and our team will be in touch with you soon.
            Regards, 
            Website Team`,
    };
    const senderdata = {
      user: siteData?.title,
      to: siteData?.email,
      subject: "New Enquiry",
      html: `
    <h2>New Enquiry</h2>
    <p><strong>User Name:</strong> ${data.username}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Mobile number:</strong> ${data.mobile}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Message:</strong> ${data.message}</p>
  `,
    };

    try {
      const response = await axios.post("/api/leads/", data);
      await axios.post("/api/email/", emaildata);
      await axios.post("/api/email/", senderdata);

      console.log(response);

      if (response.status === 201) {
        toast({ description: "Your message has been sent." });
        form.reset();
        refreshCaptcha();
        router.push("/thankyou");
      } else {
        alert(response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={styles.contactForm}
      >
        {/* Username Field */}
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Name"
                  {...field}
                  className={styles.formControl}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Mobile Field */}
        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Mobile"
                  {...field}
                  className={styles.formControl}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Email"
                  {...field}
                  className={styles.formControl}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Service Dropdown */}
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <select {...field} className={styles.formControl}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services?.map((option, index) => (
                    <option key={index} value={option.name}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Message Field */}
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <textarea
                  {...field}
                  className={styles.formControl}
                  placeholder="Message"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Custom Captcha */}
        <div className="flex items-center space-x-4 ">
          {captchaImage && (
            <img src={captchaImage} alt="captcha" className="border rounded" />
          )}
          <input
            type="text"
            value={userCaptcha}
            onChange={(e) => setUserCaptcha(e.target.value.toUpperCase())}
            placeholder="Enter Captcha"
            className={`${styles.formControl2}  w-full`}
            required
          />
          <button
            type="button"
            onClick={refreshCaptcha}
            className="btn btn-primary"
          >
            Refresh
          </button>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-center mt-2">
          <button
            type="submit"
            className="btn btn-primary mt-3"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
      <ToastContainer />
    </Form>
  );
}
