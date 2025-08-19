import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumbere] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [isAgency, setIsAgency] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateFields = () => {
    let newErrors = {};

    // Full Name - only letters & spaces
    if (!/^[A-Za-z\s]+$/.test(name)) {
      newErrors.name = "Full Name should contain only letters.";
    }

    // Phone Number - exactly 10 digits
    if (!/^[0-9]{10}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits.";
    }

    // Email - must end with @gmail.com
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      newErrors.email = "Email must be a valid @gmail.com address.";
    }

    // Password - required
    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    // Company Name - only letters (optional but if given, validate)
    if (company && !/^[A-Za-z\s]+$/.test(company)) {
      newErrors.company = "Company name should contain only letters.";
    }

    // Agency field
    if (isAgency === null) {
      newErrors.isAgency = "Please select Agency option.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = (e) => {
    e.preventDefault();

    if (!validateFields()) return;

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = existingUsers.some((user) => user.email === email);

    if (emailExists) {
      const goToLogin = window.confirm(
        "Email address already in use. Click OK to Login or Cancel to stay here."
      );
      if (goToLogin) {
        navigate("/login");
      }
      return;
    }

    const newUser = { name, phoneNumber, email, password, isAgency, company };
    existingUsers.push(newUser);

    localStorage.setItem("users", JSON.stringify(existingUsers));
    localStorage.setItem("user", JSON.stringify(newUser));

    navigate("/profile");
  };

  return (
    <div className="flex justify-center px-6 py-10">
      <div className="w-full max-w-sm h-[90vh] max-h-[900px] bg-neutral-50 shadow-xl rounded-xl p-6 flex flex-col">
        <div>
          <h1 className="text-2xl font-bold leading-tight">
            Create your <br /> PopX account
          </h1>
        </div>

        <form
          onSubmit={handleSignUp}
          className="flex flex-col flex-grow gap-5 justify-start mt-6"
        >
          {/* Full Name */}
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-neutral-50 text-xs font-medium text-violet-600">
              Full Name<span className="text-red-500">*</span>
            </span>
            <input
              type="text"
              placeholder="Marry Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700"
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>

          {/* Phone Number */}
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-neutral-50 text-xs font-medium text-violet-600">
              Phone number<span className="text-red-500">*</span>
            </span>
            <input
              type="tel"
              placeholder="9876543210"
              value={phoneNumber}
              onChange={(e) => setPhoneNumbere(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700"
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-xs">{errors.phoneNumber}</p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-neutral-50 text-xs font-medium text-violet-600">
              Email address<span className="text-red-500">*</span>
            </span>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-neutral-50 text-xs font-medium text-violet-600">
              Password<span className="text-red-500">*</span>
            </span>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700"
            />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
          </div>

          {/* Company Name */}
          <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-neutral-50 text-xs font-medium text-violet-600">
              Company name
            </span>
            <input
              type="text"
              placeholder="Your Company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700"
            />
            {errors.company && (
              <p className="text-red-500 text-xs">{errors.company}</p>
            )}
          </div>

          {/* Agency Option */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-sm font-medium text-gray-800">
              Are you an Agency?<span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={isAgency === "yes"}
                  onChange={() => setIsAgency("yes")}
                  className="form-radio accent-violet-600"
                />
                <span className="text-sm text-gray-800">Yes</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={isAgency === "no"}
                  onChange={() => setIsAgency("no")}
                  className="form-radio accent-violet-600"
                />
                <span className="text-sm text-gray-800">No</span>
              </label>
            </div>
            {errors.isAgency && (
              <p className="text-red-500 text-xs">{errors.isAgency}</p>
            )}
          </div>

          <div className="flex-grow"></div>
          <button
            type="submit"
            className="w-full py-3 bg-violet-600 text-white font-semibold rounded-md hover:bg-violet-700 transition-transform duration-200 hover:scale-102"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
