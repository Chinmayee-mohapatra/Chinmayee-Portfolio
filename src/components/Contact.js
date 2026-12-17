import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_pqu1uzm",
        "template_138fthq",
        formRef.current,
        "1_E1YUEbbW4OfGa2H"
      )
      .then(
        () => {
          setStatus("sent");
          formRef.current.reset();
        },
        () => {
          setStatus("error");
        }
      );
  };

  return (
    <>
      <h2 id="contact-title" className="section-title">
        Contact
      </h2>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Let's work together
          </p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-sm text-slate">Email</dt>
              <dd>
                <a href="mailto:mohachinmayee@gmail.com" className="text-lg">
                  mohachinmayee@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate">Phone</dt>
              <dd className="text-lg">+919861909090</dd>
            </div>
            <div>
              <dt className="text-sm text-slate">Location</dt>
              <dd className="text-lg">Hyderabad, India</dd>
            </div>
          </dl>
        </div>

        <form ref={formRef} onSubmit={sendEmail} className="grid gap-4">
          <label className="grid gap-1 text-sm font-medium">
            Full name
            <input type="text" name="name" className="field" required />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Email address
            <input type="email" name="email" className="field" required />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-medium">
              Phone number
              <input type="tel" name="phone" className="field" />
            </label>
            <label className="grid gap-1 text-sm font-medium">
              Subject
              <input type="text" name="subject" className="field" />
            </label>
          </div>
          <label className="grid gap-1 text-sm font-medium">
            Message
            <textarea rows={5} name="message" className="field" required />
          </label>
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-md bg-ink px-6 py-3 font-medium text-white hover:bg-cobalt disabled:opacity-60"
            >
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p role="status" className="text-sm text-slate">
              {status === "sent" && "Message sent. I'll reply by email."}
              {status === "error" &&
                "Your message didn't send. Please email me directly."}
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Contact;
