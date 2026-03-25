import { useMemo, useState } from "react";
import { CalendarRange, Mail, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import courses from "../data/coursesData";

const initialEnquiry = {
  name: "",
  phone: "",
  email: "",
  interest: "",
  message: "",
};

const initialDemo = {
  name: "",
  phone: "",
  email: "",
  course: "",
  mode: "Online",
  preferredDate: "",
  message: "",
};

function validate(values, type) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) errors.email = "Enter a valid email address.";

  if (type === "enquiry" && !values.interest.trim()) {
    errors.interest = "Select an area of interest.";
  }

  if (type === "demo") {
    if (!values.course.trim()) errors.course = "Select a course for the demo.";
    if (!values.preferredDate.trim()) errors.preferredDate = "Choose a preferred date.";
  }

  return errors;
}

function saveSubmission(type, payload) {
  const key = type === "demo" ? "trice_demo_requests" : "trice_enquiries";
  const existing = JSON.parse(window.localStorage.getItem(key) || "[]");
  existing.push({ ...payload, submittedAt: new Date().toISOString() });
  window.localStorage.setItem(key, JSON.stringify(existing));
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-rose-600">{message}</p>;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get("intent") === "demo" ? "demo" : "enquiry";
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [enquiry, setEnquiry] = useState(initialEnquiry);
  const [demo, setDemo] = useState(initialDemo);
  const [enquiryErrors, setEnquiryErrors] = useState({});
  const [demoErrors, setDemoErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });

  const interestOptions = useMemo(
    () => ["General counselling", ...courses.map((course) => course.title)],
    []
  );

  function handleEnquirySubmit(event) {
    event.preventDefault();
    const errors = validate(enquiry, "enquiry");
    setEnquiryErrors(errors);
    setDemoErrors({});

    if (Object.keys(errors).length > 0) {
      return;
    }

    saveSubmission("enquiry", enquiry);
    setEnquiry(initialEnquiry);
    setStatus({
      type: "success",
      message: "Your enquiry has been saved. Trice can now follow up with counselling details.",
    });
  }

  function handleDemoSubmit(event) {
    event.preventDefault();
    const errors = validate(demo, "demo");
    setDemoErrors(errors);
    setEnquiryErrors({});

    if (Object.keys(errors).length > 0) {
      return;
    }

    saveSubmission("demo", demo);
    setDemo(initialDemo);
    setStatus({
      type: "success",
      message: "Your demo request has been saved. The team can use this to confirm the next available slot.",
    });
  }

  const sharedInput =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100";

  return (
    <Container>
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            description="Reach out for course fit, fees, schedules, batch timing, or a free demo session. Use the form that matches your intent."
            eyebrow="Contact Trice"
            title="Talk to the counselling desk or request a demo."
          />

          <div className="mt-10 space-y-5 rounded-[28px] bg-slate-950 p-6 text-white">
            <div className="inline-flex items-start gap-3">
              <MapPin className="mt-1 text-teal-300" size={18} />
              <span className="text-sm leading-7 text-slate-300">
                #376, 3rd Floor, 15th Main, MC Layout, Vijayanagar, Bengaluru, Karnataka 560040
              </span>
            </div>
            <div className="inline-flex items-center gap-3">
              <Phone className="text-teal-300" size={18} />
              <a className="text-sm text-slate-300 hover:text-teal-300" href="tel:+919000000000">
                +91 90000 00000
              </a>
            </div>
            <div className="inline-flex items-center gap-3">
              <Mail className="text-teal-300" size={18} />
              <a className="text-sm text-slate-300 hover:text-teal-300" href="mailto:tricex.org@zohomail.in">
                tricex.org@zohomail.in
              </a>
            </div>
            <div className="inline-flex items-center gap-3">
              <CalendarRange className="text-teal-300" size={18} />
              <span className="text-sm text-slate-300">Counselling support available Monday to Saturday</span>
            </div>
          </div>
        </div>

        <div className="section-shell px-6 py-10 sm:px-8">
          <div className="flex flex-wrap gap-3">
            <button
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === "enquiry" ? "bg-teal-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
              }`}
              onClick={() => setActiveTab("enquiry")}
              type="button"
            >
              General Enquiry
            </button>
            <button
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === "demo" ? "bg-teal-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
              }`}
              onClick={() => setActiveTab("demo")}
              type="button"
            >
              Demo Booking
            </button>
          </div>

          {status.message ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {status.message}
            </div>
          ) : null}

          {activeTab === "enquiry" ? (
            <form className="mt-8 space-y-5" onSubmit={handleEnquirySubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Full name
                  <input
                    className={sharedInput}
                    onChange={(event) => setEnquiry({ ...enquiry, name: event.target.value })}
                    placeholder="Your name"
                    type="text"
                    value={enquiry.name}
                  />
                  <FieldError message={enquiryErrors.name} />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Phone number
                  <input
                    className={sharedInput}
                    onChange={(event) => setEnquiry({ ...enquiry, phone: event.target.value })}
                    placeholder="Phone number"
                    type="tel"
                    value={enquiry.phone}
                  />
                  <FieldError message={enquiryErrors.phone} />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Email address
                  <input
                    className={sharedInput}
                    onChange={(event) => setEnquiry({ ...enquiry, email: event.target.value })}
                    placeholder="Email address"
                    type="email"
                    value={enquiry.email}
                  />
                  <FieldError message={enquiryErrors.email} />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Interested in
                  <select
                    className={sharedInput}
                    onChange={(event) => setEnquiry({ ...enquiry, interest: event.target.value })}
                    value={enquiry.interest}
                  >
                    <option value="">Select an option</option>
                    {interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <FieldError message={enquiryErrors.interest} />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Message
                <textarea
                  className={sharedInput}
                  onChange={(event) => setEnquiry({ ...enquiry, message: event.target.value })}
                  placeholder="Tell the team about your exam goal or requirement."
                  rows="5"
                  value={enquiry.message}
                />
              </label>

              <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" type="submit">
                Submit enquiry
              </button>
            </form>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={handleDemoSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Full name
                  <input
                    className={sharedInput}
                    onChange={(event) => setDemo({ ...demo, name: event.target.value })}
                    placeholder="Your name"
                    type="text"
                    value={demo.name}
                  />
                  <FieldError message={demoErrors.name} />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Phone number
                  <input
                    className={sharedInput}
                    onChange={(event) => setDemo({ ...demo, phone: event.target.value })}
                    placeholder="Phone number"
                    type="tel"
                    value={demo.phone}
                  />
                  <FieldError message={demoErrors.phone} />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Email address
                  <input
                    className={sharedInput}
                    onChange={(event) => setDemo({ ...demo, email: event.target.value })}
                    placeholder="Email address"
                    type="email"
                    value={demo.email}
                  />
                  <FieldError message={demoErrors.email} />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Course
                  <select
                    className={sharedInput}
                    onChange={(event) => setDemo({ ...demo, course: event.target.value })}
                    value={demo.course}
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course.slug} value={course.title}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                  <FieldError message={demoErrors.course} />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Preferred mode
                  <select
                    className={sharedInput}
                    onChange={(event) => setDemo({ ...demo, mode: event.target.value })}
                    value={demo.mode}
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Preferred date
                  <input
                    className={sharedInput}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(event) => setDemo({ ...demo, preferredDate: event.target.value })}
                    type="date"
                    value={demo.preferredDate}
                  />
                  <FieldError message={demoErrors.preferredDate} />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Notes for the team
                <textarea
                  className={sharedInput}
                  onChange={(event) => setDemo({ ...demo, message: event.target.value })}
                  placeholder="Mention your exam target, current level, or batch preference."
                  rows="5"
                  value={demo.message}
                />
              </label>

              <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white" type="submit">
                Request demo
              </button>
            </form>
          )}
        </div>
      </section>
    </Container>
  );
}
