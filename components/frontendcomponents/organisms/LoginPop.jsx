"use client";
import { useRef, useState } from "react";
import { useModal } from "../../../hooks/useModal";
import { useSelector } from "react-redux";

const OTP_LENGTH = 4;

/* ---------- small reusable pieces ---------- */

const SocialButtons = () => (
  <div className="btm-social-wrp">
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="btn primary-border google-btn"
    >
      <svg
        width={17}
        height={18}
        viewBox="0 0 17 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16.7919 8.24996H9.15023V10.525H14.5752C14.3002 13.7 11.6586 15.0583 9.15856 15.0583C5.96689 15.0583 3.16689 12.5416 3.16689 8.99996C3.16689 5.58329 5.83356 2.94163 9.16689 2.94163C11.7419 2.94163 13.2502 4.58329 13.2502 4.58329L14.8336 2.93329C14.8336 2.93329 12.8002 0.666626 9.08356 0.666626C4.35023 0.666626 0.691895 4.66663 0.691895 8.99996C0.691895 13.2083 4.13356 17.3333 9.20856 17.3333C13.6669 17.3333 16.9169 14.275 16.9169 9.75829C16.9169 8.79996 16.7919 8.24996 16.7919 8.24996Z"
          fill="#752776"
        />
      </svg>
      Google
    </a>
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="btn primary-border facebook-btn"
    >
      <svg
        width={10}
        height={18}
        viewBox="0 0 10 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.16683 10.25H8.25016L9.0835 6.91663H6.16683V5.24996C6.16683 4.39163 6.16683 3.58329 7.8335 3.58329H9.0835V0.783293C8.81183 0.747459 7.786 0.666626 6.70266 0.666626C4.44016 0.666626 2.8335 2.04746 2.8335 4.58329V6.91663H0.333496V10.25H2.8335V17.3333H6.16683V10.25Z"
          fill="#752776"
        />
      </svg>
      Facebook
    </a>
  </div>
);

const UserIcon = ({ size }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 1024 1024"
  >
    <path
      fill="currentColor"
      d="M858.5 763.6a374 374 0 0 0-80.6-119.5a375.6 375.6 0 0 0-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1c-.4.2-.8.3-1.2.5c-44.8 18.9-85 46-119.5 80.6a375.6 375.6 0 0 0-80.6 119.5A371.7 371.7 0 0 0 136 901.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8c2-77.2 33-149.5 87.8-204.3c56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 0 0 8-8.2c-1-47.8-10.9-94.3-29.5-138.2M512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362s17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362s-17.9 89.1-50.4 121.6S557.9 534 512 534"
    ></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={30}
    viewBox="0 0 24 24"
  >
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M2 13.5v.5c0 3.3 0 4.95 1.024 5.975C4.05 21 5.7 21 9 21h6.002c3.3 0 4.95 0 5.975-1.025c1.026-1.025 1.025-2.676 1.025-5.976v-.5c-.001-3.3-.001-4.95-1.026-5.974S18.3 6.5 15 6.5H9c-3.3 0-4.95 0-5.976 1.025S2 10.2 2 13.5m6.5-7c0-1.405 0-2.107.336-2.611a2 2 0 0 1 .552-.552C9.893 3 10.595 3 12 3s2.107 0 2.611.337a2 2 0 0 1 .552.552c.337.504.337 1.206.337 2.61M6 10.5h12"
    ></path>
  </svg>
);

/* ---------- main component ---------- */

export default function LoginPop() {
  const { closeModal } = useModal();
  const { isModal } = useSelector((state) => state.modal);

  // "login" | "otp" | "signup"
  const [view, setView] = useState("login");
  // "customer" | "vendor"
  const [userType, setUserType] = useState("customer");

  const [userCred, setUserCred] = useState("");
  const [credError, setCredError] = useState(false);

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState(false);
  const otpRefs = useRef([]);

  /* Left panel: customer signup -> signup_bg, everything else -> login_bg */
  const showSignupBg = view === "signup" && userType === "customer";
  const heading = showSignupBg
    ? "When You Need Equipment, We Help You Find It"
    : "Bring Your Business to a Wider Market";

  /* Detect whether the typed value is a phone number or an email */
  const isPhone = userCred.length > 0 && /^[0-9+\s-]+$/.test(userCred);
  const isEmail = userCred.length > 0 && !isPhone;

  /* ---------- handlers ---------- */

  const handleContinue = () => {
    if (!userCred.trim()) {
      setCredError(true);
      return;
    }
    setCredError(false);
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError(false);
    setView("otp");
    // focus first OTP box after it becomes visible
    setTimeout(() => otpRefs.current[0]?.focus(), 0);
  };

  const handleBackToLogin = () => {
    setOtpError(false);
    setView("login");
  };

  const handleOtpChange = (index, e) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1); // numbers only
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setOtpError(false);
    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        // clear current box, stay here
        const next = [...otp];
        next[index] = "";
        setOtp(next);
      } else if (index > 0) {
        // already empty -> go back and clear previous
        const next = [...otp];
        next[index - 1] = "";
        setOtp(next);
        otpRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)
      .split("");
    if (!digits.length) return;
    const next = Array(OTP_LENGTH).fill("");
    digits.forEach((d, i) => (next[i] = d));
    setOtp(next);
    otpRefs.current[Math.min(digits.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.join("").length < OTP_LENGTH) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    // TODO: call your verify-OTP API with otp.join("")
  };

  const handleResend = (e) => {
    e.preventDefault();
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError(false);
    otpRefs.current[0]?.focus();
    // TODO: call your resend-OTP API
  };

  /* ---------- render ---------- */

  return (
    <div
      className={`model login-pop ${isModal === "loginPop" ? "is-open" : ""}`}
    >
      <button type="button" className="close" onClick={() => closeModal()}>
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.75 0.75L23.25 23.25M0.75 23.25L23.25 0.75"
            stroke="black"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="model-body">
        {/* ============ LEFT ============ */}
        <div className="colA">
          <div className="bg_wrapper">
            <figure>
              <img
                className={`login_bg ${!showSignupBg ? "active" : ""}`}
                src="/images/home/login_bg.jpg"
                alt=""
              />
              <img
                className={`signup_bg ${showSignupBg ? "active" : ""}`}
                src="/images/home/signup_bg.jpg"
                alt=""
              />
            </figure>
            <div className="heading">
              <h3>{heading}</h3>
            </div>
            <div className="counter_wrap">
              <div className="count_col">
                <h6>
                  <span className="count">100</span>+
                </h6>
                <p>Verified Vendors</p>
              </div>
              <div className="count_col">
                <h6>
                  <span className="count">10K</span>+
                </h6>
                <p>Active Buyers</p>
              </div>
              <div className="count_col">
                <h6>
                  <span className="count">10K</span>+
                </h6>
                <p>Cities Served</p>
              </div>
            </div>
          </div>
        </div>

        {/* ============ RIGHT ============ */}
        <div className="colB">
          {/* ---------- LOGIN ---------- */}
          <div className={`login_wrapper ${view === "login" ? "active" : ""}`}>
            <div className="title">
              <div className="icon">
                <img src="/logo.svg" alt="logo" />
              </div>
              <h3>Sign in</h3>
            </div>
            <div className="form-group-login">
              <label htmlFor="user_cred">
                <span className={`mobile ${!isEmail ? "active" : ""}`}>
                  <img src="/icon/call_prime.svg" alt="mobile" />
                </span>
                <span className={`email ${isEmail ? "active" : ""}`}>
                  <img src="/icon/mail_prime.svg" alt="email" />
                </span>
              </label>
              <input
                className="mobile-input"
                type="text"
                placeholder="Email or Phone No."
                name="user_cred"
                id="user_cred"
                value={userCred}
                onChange={(e) => {
                  setUserCred(e.target.value);
                  if (e.target.value.trim()) setCredError(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleContinue()}
              />
              <div className={`error ${credError ? "show" : ""}`}>
                Please enter your email or phone no.
              </div>
            </div>
            <button
              type="button"
              className="btn solid-primary submitBtn send_otp"
              onClick={handleContinue}
            >
              Continue
            </button>
            <p className="new">
              New to Blue Falcon?{" "}
              <button
                type="button"
                className="Signup"
                onClick={() => setView("signup")}
              >
                Signup
              </button>
            </p>
            <div className="split-sec">
              <p>OR</p>
            </div>
            <SocialButtons />
          </div>

          {/* ---------- SIGNUP ---------- */}
          <div
            className={`signup_wrapper ${view === "signup" ? "active" : ""}`}
          >
            <div className="title">
              <h3>Create an Account</h3>
            </div>

            <ul className="tab-nav user-tab">
              <li
                className={userType === "customer" ? "active" : ""}
                onClick={() => setUserType("customer")}
              >
                <div className="icon">
                  <UserIcon size={30} />
                </div>
                <p>Customer</p>
              </li>
              <li
                className={userType === "vendor" ? "active" : ""}
                onClick={() => setUserType("vendor")}
              >
                <div className="icon">
                  <BriefcaseIcon />
                </div>
                <p>Vendor</p>
              </li>
            </ul>

            <div className="tab-nav-content">
              {/* Customer tab */}
              <div
                className={`tabs ${userType === "customer" ? "active" : ""}`}
              >
                <div className="form-group-login">
                  <label htmlFor="">
                    <span className={`mobile ${!isEmail ? "active" : ""}`}>
                      <img src="/icon/call_prime.svg" alt="" />
                    </span>
                    <span className={`email ${isEmail ? "active" : ""}`}>
                      <img src="/icon/mail_prime.svg" alt="" />
                    </span>
                  </label>
                  <input
                    type="text"
                    className="mobile-input"
                    placeholder="Email or Phone No."
                    value={userCred}
                    onChange={(e) => {
                      setUserCred(e.target.value);
                      if (e.target.value.trim()) setCredError(false);
                    }}
                  />
                  <div className={`error ${credError ? "show" : ""}`}>
                    Please enter your email or phone no.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn solid-primary submitBtn"
                  onClick={handleContinue}
                >
                  Continue
                </button>
                <p className="sign_desc">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="loginBtn"
                    onClick={() => setView("login")}
                  >
                    Login
                  </button>
                </p>
                <div className="split-sec">
                  <p>OR</p>
                </div>
                <SocialButtons />
              </div>

              {/* Vendor tab */}
              <div
                className={`tabs ${userType === "vendor" ? "active" : ""}`}
                data-tab="vendor"
              >
                <div className="form form-grid">
                  <div className="form-group">
                    <div className="icon">
                      <UserIcon size={20} />
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Name *"
                      id="name"
                    />
                  </div>

                  <div className="form-group">
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 24 24"
                      >
                        <g fill="none">
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4.43 22.2V9.28c0-3.35 0-5.03.95-6.14a4 4 0 0 1 .48-.49C6.97 1.7 8.65 1.7 12 1.7s5.03 0 6.14.94a4 4 0 0 1 .48.49c.95 1.11.95 2.79.95 6.14v12.94m2.46.05H1.97M10.3 5.78H8m8 0h-2.3m-3.4 3.69H8m8 0h-2.3m-3.4 3.68H8m8 0h-2.3"
                          ></path>
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M8.95 22.2v-2.23c0-1.03 0-1.55.18-1.95a2 2 0 0 1 .98-.97c.4-.19.91-.19 1.94-.19s1.55 0 1.94.19a2 2 0 0 1 .98.97c.18.4.18.92.18 1.95v2.24"
                          ></path>
                        </g>
                      </svg>
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      name="companyName"
                      placeholder="Company Name *"
                      id="companyName"
                    />
                  </div>

                  <div className="form-group">
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 1024 1024"
                      >
                        <path
                          fill="currentColor"
                          d="M800 416a288 288 0 1 0-576 0c0 118.1 94.5 272.1 288 456.6C705.5 688 800 534 800 416M512 960Q160 640 160 416a352 352 0 0 1 704 0q0 224-352 544"
                        ></path>
                        <path
                          fill="currentColor"
                          d="M512 512a96 96 0 1 0 0-192a96 96 0 0 0 0 192m0 64a160 160 0 1 1 0-320a160 160 0 0 1 0 320"
                        ></path>
                      </svg>
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      placeholder="City *"
                      id="city"
                    />
                  </div>

                  <div className="form-group">
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill="currentColor"
                          d="M3.714 5.258C3.523 4 4.41 2.87 5.765 2.456a.99.99 0 0 1 1.214.598l.435 1.16a1 1 0 0 1-.26 1.088L5.86 6.487a.5.5 0 0 0-.152.47l.012.052l.031.13a7.3 7.3 0 0 0 .729 1.805a7.3 7.3 0 0 0 1.296 1.627l.04.036a.5.5 0 0 0 .482.103l1.673-.527a1 1 0 0 1 1.072.319l.792.961c.33.4.29.988-.089 1.341c-1.037.967-2.463 1.165-3.455.368a12.7 12.7 0 0 1-3.024-3.529a12.4 12.4 0 0 1-1.554-4.385m3.043 1.765l1.072-.984a2 2 0 0 0 .521-2.176l-.434-1.16A1.99 1.99 0 0 0 5.473 1.5c-1.683.515-3.034 2.024-2.748 3.909c.2 1.316.661 2.99 1.678 4.738a13.7 13.7 0 0 0 3.262 3.805c1.488 1.195 3.474.787 4.764-.415a1.98 1.98 0 0 0 .179-2.708l-.792-.962a2 2 0 0 0-2.144-.636l-1.389.437a6.6 6.6 0 0 1-.936-1.223a6.3 6.3 0 0 1-.59-1.421"
                        ></path>
                      </svg>
                    </div>
                    <input
                      type="tel"
                      className="form-control"
                      name="mobile"
                      placeholder="Mobile Number *"
                      id="mobile"
                    />
                  </div>

                  <div className="form-group">
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 1024 1024"
                      >
                        <path
                          fill="currentColor"
                          d="M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32m-40 110.8V792H136V270.8l-27.6-21.5l39.3-50.5l42.8 33.3h643.1l42.8-33.3l39.3 50.5zM833.6 232L512 482L190.4 232l-42.8-33.3l-39.3 50.5l27.6 21.5l341.6 265.6a55.99 55.99 0 0 0 68.7 0L888 270.8l27.6-21.5l-39.3-50.5z"
                        ></path>
                      </svg>
                    </div>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Email *"
                      id="email"
                    />
                  </div>

                  <div className="form-group">
                    <div className="icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill="currentColor"
                          d="M12 5a1 1 0 1 1-2 0a1 1 0 0 1 2 0m3 .5c0 2.481-2.019 4.5-4.5 4.5H9.186l-.797.775a.5.5 0 0 1-.138.095l-.179.083a.5.5 0 0 1-.211.046H7v1.293c0 .133-.053.26-.146.354l-.207.207a.5.5 0 0 1-.354.146H5v1.293a.5.5 0 0 1-.146.353l-.206.207a.5.5 0 0 1-.354.147H2c-.552-.002-1-.451-1-1.001v-1.593c0-.263.106-.521.293-.707L6.19 6.801A4.505 4.505 0 0 1 10.5 1C12.981 1 15 3.019 15 5.5m-1 0C14 3.57 12.43 2 10.5 2a3.504 3.504 0 0 0-3.269 4.755a.5.5 0 0 1-.113.533L2 12.406v1.593h2V12.5a.5.5 0 0 1 .5-.5H6v-1.5a.5.5 0 0 1 .5-.5h1.252l.882-.858A.5.5 0 0 1 8.983 9h1.518c1.93 0 3.5-1.57 3.5-3.5z"
                        ></path>
                      </svg>
                    </div>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Password *"
                      id="password"
                    />
                  </div>

                  <button
                    type="button"
                    className="btn full solid-primary submitBtn"
                  >
                    Continue
                  </button>
                </div>
                <p className="sign_desc">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="loginBtn"
                    onClick={() => setView("login")}
                  >
                    Login
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* ---------- OTP ---------- */}
          <div
            className={`otp_verify_wrapper ${view === "otp" ? "active" : ""}`}
          >
            <button
              className="back-to-login"
              type="button"
              onClick={handleBackToLogin}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  d="M17 2L7 12l10 10"
                ></path>
              </svg>
              Back
            </button>
            <div className="main_wrapper">
              <p className="txtVr">
                Please enter the OTP sent to{" "}
                <span>{userCred || "your registered contact"}</span>
              </p>
              <div className="cojm-wrap">
                <div className="otpInput">
                  {otp.map((value, i) => (
                    <input
                      key={i}
                      ref={(el) => (otpRefs.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={value}
                      autoComplete={i === 0 ? "one-time-code" : "off"}
                      onChange={(e) => handleOtpChange(i, e)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      onPaste={handleOtpPaste}
                      onFocus={(e) => e.target.select()}
                    />
                  ))}
                </div>
                <p className={`otp-error-ozrj ${otpError ? "show" : ""}`}>
                  The OTP entered is incorrect!
                </p>
              </div>
              <div className="verify-button">
                <a
                  className="verify-otp btn"
                  href="#"
                  onClick={handleVerifyOtp}
                >
                  Verify Otp
                </a>
              </div>
              <p className="register">
                Not recieved your code?{" "}
                <a className="reg-btn" href="#" onClick={handleResend}>
                  Resend Code
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
