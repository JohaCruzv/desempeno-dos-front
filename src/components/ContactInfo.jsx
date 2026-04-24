function ContactInfo() {
  return (
    <div className="space-y-8">

      <div>
        <h3 className="text-2xl font-semibold mb-6">
          INFORMACIÓN DE CONTACTO
        </h3>
      </div>

      {/* Dirección */}
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-lg">DIRECCIÓN</h4>
          <p className="text-gray-600">
            Calle Urban Style 123<br />28001 Madrid, España
          </p>
        </div>
      </div>

      {/* Teléfono */}
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-lg">TELÉFONO</h4>
          <p className="text-gray-600">+34 91 123 45 67</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8"/>
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-lg">EMAIL</h4>
          <p className="text-gray-600">info@urbanthreads.com</p>
        </div>
      </div>

      {/* Horario */}
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3"/>
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-lg">HORARIO</h4>
          <p className="text-gray-600">
            Lun - Vie: 9:00 - 18:00<br />Sáb: 10:00 - 14:00
          </p>
        </div>
      </div>

    </div>
  );
}

export default ContactInfo;