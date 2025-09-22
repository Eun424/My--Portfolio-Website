import { useRef, useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_h3sc654",
        "template_60nz8as",
        formRef.current,
        "PWwa00wEnFrNfMSOe"
      )
      .then(
        (result) => {
          console.log(result.text);
          setSuccess("Message sent successfully!");
          setLoading(false);
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setSuccess("Oops! Something went wrong.");
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side - Contact Info */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Let's discuss your project
          </h2>

          {/* Contact Item */}
          <div className="flex items-start">
            {/* Fixed-width icon column */}
            <div className="w-8 flex justify-center">
              <FaPhone className="text-[#A53DFF] w-6 h-6" />
            </div>
            {/* Flexible text column */}
            <div>
              <h4 className="font-semibold text-black">Phone</h4>
              <p className="text-[#87909D]">+233 559972494</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-8 flex justify-center">
              <FaEnvelope className="text-[#A53DFF] w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-black">Email</h4>
              <p className="text-[#87909D] break-words">
                euniceasamoah399@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="w-8 flex justify-center">
              <FaMapMarkerAlt className="text-[#A53DFF] w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-black">Location</h4>
              <p className="text-[#87909D]">Accra, Ghana</p>
            </div>
          </div>
        </div>
        {/* Right Side - Contact Form */}
        <div className="w-full">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="flex flex-col space-y-4"
          >
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition"
            />
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-[#A53DFF] text-white px-5 py-2 rounded-md font-semibold hover:bg-[#5A189A] transition text-sm self-center md:self-start"
            >
              {loading ? "Sending..." : "Submit"}
            </button>

            {success && <p className="text-green-500 mt-2">{success}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
