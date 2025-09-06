import React from 'react'

const ProductDescriptions = ({data}) => {
  return (
         <div className="grid gap-12 md:grid-cols-[4fr_8fr]">
      {data.map((section, index) => (
        <div key={index}>
          <h3 className="text-lg font-medium mb-9">{section.heading}</h3>

          {section.type === "paragraph" && (
            <p className="mb-12 leading-7">{section.content}</p>
          )}

          {section.type === "list" && (
            <ul className="mb-12 leading-7 list-disc list-inside">
              {section.content.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}

          {section.type === "icons" && (
            <div>
              {section.content.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 mb-6">
                  <img
                    src={item.icon}
                    alt=""
                    width="30"
                    height="30"
                    className="object-contain"
                  />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ProductDescriptions