"use client";
import * as React from "react";
import { useState } from "react";
import styles from "./piplans.module.css";
import SectionHeading from "@/components/landing/section-heading/sectionheading";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2"; // <-- import sweetalert2

// Questions mapped to goals
const goalQuestions = {
  Retirement: [
    {
      id: "q1",
      question: "At what age do you plan to retire?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is your current monthly expense?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much can you save monthly towards retirement?",
      type: "number",
    },
  ],
  "Child's Education": [
    {
      id: "q1",
      question:
        "How many years are left until your child starts higher education?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is your estimated cost of education in today’s value?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much have you already saved for this goal?",
      type: "number",
    },
  ],
  "Marriage Planning": [
    {
      id: "q1",
      question: "In how many years do you expect the wedding to take place?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is your estimated wedding budget in today’s value?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much can you save each month for this goal?",
      type: "number",
    },
  ],
  "House Planning": [
    {
      id: "q1",
      question: "When do you plan to buy your house?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is the estimated cost of the house today?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much have you saved for the down payment?",
      type: "number",
    },
  ],
  "Vacation Planning": [
    {
      id: "q1",
      question: "When do you plan to go on your vacation?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is your estimated total vacation cost?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much can you save monthly for it?",
      type: "number",
    },
  ],
  "Career Planning": [
    {
      id: "q1",
      question:
        "In how many years do you plan to switch careers or start a new course?",
      type: "number",
    },
    {
      id: "q2",
      question: "What is the estimated cost of training/education?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much can you set aside monthly for this goal?",
      type: "number",
    },
  ],
  "Wealth Creation": [
    {
      id: "q1",
      question: "What is your target wealth amount in today’s value?",
      type: "number",
    },
    {
      id: "q2",
      question: "In how many years do you want to achieve it?",
      type: "number",
    },
    {
      id: "q3",
      question: "How much can you invest each month for this goal?",
      type: "number",
    },
  ],
};

const PiPlans = () => {
  const [step, setStep] = useState(1);
  const [selectedValue, setSelectedValue] = useState("");
  const [answers, setAnswers] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });
  const [showPopup, setShowPopup] = useState(false);

  const goalOptions = [
    { id: "wuif1", value: "Retirement", label: "Secure your retirement" },
    {
      id: "wuif2",
      value: "Child's Education",
      label: "Save for your child’s future",
    },
    { id: "wuif3", value: "Marriage Planning", label: "Plan for weddings" },
    { id: "wuif4", value: "House Planning", label: "Buy your dream home" },
    { id: "wuif5", value: "Vacation Planning", label: "Plan memorable trips" },
    { id: "wuif6", value: "Career Planning", label: "Invest in your career" },
    { id: "wuif7", value: "Wealth Creation", label: "Grow your wealth" },
  ];

  const handleAnswerChange = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  const handleFormChange = (field, value) => {
    // Phone number validation — only digits & max length 10
    if (field === "number") {
      if (!/^\d{0,10}$/.test(value)) return;
    }
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.number.length !== 10) {
      Swal.fire(
        "Invalid Number",
        "Please enter a valid 10-digit mobile number.",
        "error"
      );
      return;
    }

    const finalData = { goal: selectedValue, answers, formData };
    console.log("Submitted Data:", finalData);

    Swal.fire({
      icon: "success",
      title: "Thank you for your interest!",
      text:
        "We have received your request and will share the best plans for you within the next 24 hours. In the meantime, you can explore our pre-built funds.",
    });

    // Reset form & state
    setFormData({ name: "", email: "", number: "", message: "" });
    setAnswers({});
    setSelectedValue("");
    setStep(1);
    setShowPopup(false);
  };

  return (
    <div className={`${styles.pipsection} section`}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-0">
        <div className={`${styles.pipbCard}`}>
          {/* Row replaced */}
          <div
            className={`${styles.pipRow} flex flex-wrap items-center justify-between`}
          >
            {/* LEFT SIDE */}
            <div className={`${styles.pipCol} w-full md:w-1/2 px-3`}>
              <div className={styles.piphadding}>
                <SectionHeading
                  smalltitle="PERSONALIZED PLANS"
                  title="Invest with"
                  secondPart="Purpose – Start Smartly"
                  paragraph="Not sure where to start? Take our quick 2-minute quiz and receive a goal-based investment plan crafted for you by Passion Invesco experts."
                />

                <p>
                  Not sure which funds are right for your goals? You&#39;re not
                  alone—and that&#39;s exactly why we&#39;re here. Whether
                  you&#39;re planning for retirement, saving for your
                  child&#39;s education, or simply making your money work
                  smarter, the first step is having a clear, personalized plan.
                </p>
                <p>
                  Take our quick, 2-minute quiz designed by investment experts
                  to understand your needs, preferences, and risk profile.
                  We&#39;ll send you a mutual fund plan that matches your goal.
                </p>
                <ul>
                  <li>- Tell us your goal</li>
                  <li>- Answer a few questions</li>
                  <li>- Your goal-driven plan—delivered directly to you.</li>
                </ul>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className={`${styles.pipCol} w-full md:w-1/2 px-3`}>
              <div className={`${styles.formcard}`}>
                <div className={`${styles.formcardbody}`}>
                  {step === 1 && (
                    <>
                      <h3>What are you investing for?</h3>
                      {goalOptions.map((item) => (
                        <div className="rvinput rvrlabel" key={item.id}>
                          <input
                            type="radio"
                            name="wuifval"
                            id={item.id}
                            value={item.value}
                            checked={selectedValue === item.value}
                            onChange={(e) => setSelectedValue(e.target.value)}
                            className="rvinputradio"
                          />
                          <label htmlFor={item.id} className={styles.rvlabeli}>
                            <b>{item.value}</b> - {item.label}
                          </label>
                        </div>
                      ))}
                      <div className={`${styles.rvbtncard}`}>
                        <Button
                          disabled={!selectedValue}
                          onClick={() => setStep(2)}
                          className={`${styles.rvbtn} btn btn-primary`}
                        >
                          <span>Next</span> <FaAngleRight className="ml-1" />
                        </Button>
                      </div>
                    </>
                  )}

                  {step === 2 && selectedValue && (
                    <>
                      <h3>{selectedValue} - Questions</h3>
                      {goalQuestions[selectedValue].map((q) => (
                        <div className="rvinput" key={q.id}>
                          <label>{q.question}</label>
                          <input
                            className="w-full p-2 mt-2 border rounded-md outline-none"
                            type={q.type}
                            value={answers[q.id] || ""}
                            onChange={(e) =>
                              handleAnswerChange(q.id, e.target.value)
                            }
                          />
                        </div>
                      ))}

                      <div className={`${styles.rvbtncard}`}>
                        <Button
                          onClick={() => {
                            setAnswers({});
                            setStep(1);
                          }}
                          className="mr-2 btn btn-primary"
                        >
                          <FaAngleLeft className="mr-1" /> <span>Back</span>
                        </Button>
                        <Button
                          onClick={() => setShowPopup(true)}
                          className="btn btn-primary"
                          disabled={
                            !goalQuestions[selectedValue].every(
                              (q) =>
                                answers[q.id] !== undefined &&
                                answers[q.id] !== null &&
                                answers[q.id].toString().trim() !== ""
                            )
                          }
                        >
                          <span>Next</span> <FaAngleRight className="ml-1" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Enter Your Details</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#26E2F0]"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleFormChange("email", e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#26E2F0]"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.number}
                onChange={(e) => handleFormChange("number", e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#26E2F0]"
              />
              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => handleFormChange("message", e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-[#26E2F0]"
              ></textarea>
              <div className="mt-3 flex gap-3">
                <Button
                  type="button"
                  className="btn bg-red-500"
                  onClick={() => {
                    setShowPopup(false);
                    setFormData({
                      name: "",
                      email: "",
                      number: "",
                      message: "",
                    });
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="btn btn-primary">
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default PiPlans;
