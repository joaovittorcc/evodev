function ServiceCard({ 
  title, 
  description, 
  price, 
  priceNote,
  deadline, 
  note, 
  isPopular, 
  icon 
}) {
  return (
    <div className={`bg-white rounded-xl p-7 shadow-lg transition-transform duration-200 hover:shadow-xl ${
      isPopular ? 'ring-2 ring-[#378ADD]' : ''
    }`}>
      <div className="text-4xl mb-4 text-center">{icon}</div>
      
      <h3 className="text-xl font-semibold text-[#042C53] mb-3">
        {title}
      </h3>
      
      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {description}
      </p>
      
      <div className="border-t border-gray-200 pt-4 mb-3">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs text-gray-500 mb-1">{priceNote}</div>
            <div className="text-2xl font-bold text-[#042C53]">{price}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">Prazo</div>
            <div className="text-sm font-semibold text-[#042C53]">{deadline}</div>
          </div>
        </div>
      </div>
      
      <p className="text-xs text-gray-500 italic">{note}</p>
    </div>
  )
}

export default ServiceCard
