import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    localStorage.setItem("contactForm", JSON.stringify(formData));
  };

  return (
    <div className="bg-white p-8 shadow-lg">

      <h3 className="text-2xl font-semibold mb-6">
        ENVÍANOS UN MENSAJE
      </h3>

      <div className="bg-amber-100 border-l-4 border-amber-500 p-4 mb-6">
        <p className="text-amber-700 text-sm">
          <strong>Demo:</strong> Este formulario guarda datos en localStorage.
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          <input
            name="firstName"
            placeholder="NOMBRE"
            onChange={handleChange}
            className="w-full px-4 py-3 border"
          />

          <input
            name="lastName"
            placeholder="APELLIDOS"
            onChange={handleChange}
            className="w-full px-4 py-3 border"
          />

        </div>

        <input
          name="email"
          placeholder="EMAIL"
          onChange={handleChange}
          className="w-full px-4 py-3 border mb-6"
        />

        <select
          name="subject"
          onChange={handleChange}
          className="w-full px-4 py-3 border mb-6"
        >
          <option value="">Selecciona un asunto</option>
          <option value="general">Consulta general</option>
          <option value="product">Producto</option>
        </select>

        <textarea
          name="message"
          rows="5"
          onChange={handleChange}
          className="w-full px-4 py-3 border mb-6"
        />

        <button className="w-full bg-gray-900 text-white py-4">
          ENVIAR MENSAJE
        </button>

      </form>
    </div>
  );
}

export default ContactForm;