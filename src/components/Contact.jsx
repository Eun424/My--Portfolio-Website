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
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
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
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Side - Contact Info */}
        <div className="flex flex-col justify-center space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Let's discuss your project
          </h2>

          <div className="flex items-center mb-4">
            <FaPhone className="text-[#A53DFF] w-6 h-6 mr-4" />
            <div>
              <h4 className="font-semibold text-black">Phone</h4>
              <p className="text-[#87909D]">+233 559972494</p>
            </div>
          </div>

          <div className="flex items-center mb-4">
            <FaEnvelope className="text-[#A53DFF] w-6 h-6 mr-4" />
            <div>
              <h4 className="font-semibold text-black">Email</h4>
              <p className="text-[#87909D]">euniceasamoah399@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center mb-4">
            <FaMapMarkerAlt className="text-[#A53DFF] w-6 h-6 mr-4" />
            <div>
              <h4 className="font-semibold text-black">Location</h4>
              <p className="text-[#87909D]">Accra, Ghana</p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="flex flex-col justify-center">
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
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition duration-300"
            />
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition duration-300"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#A53DFF] transition duration-300"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="self-start bg-[#A53DFF] text-white px-5 py-2 rounded-md font-semibold hover:bg-[#5A189A] transition duration-300 text-sm"
            >
              {loading ? "Sending..." : "Submit"}
            </button>

            {/* Success Message */}
            {success && <p className="text-green-500 mt-2">{success}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
