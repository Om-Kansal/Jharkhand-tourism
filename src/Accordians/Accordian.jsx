import React, { useState } from 'react'
import './Accordian.css'
const Accordian = ({title, content}) => {
    const [isactive, setisactive] = useState(false)
  return (
    <section className="accordian-card">
        <div className="header">
            <div>{title}</div>
            <p className="icon" onClick={() => setisactive(!isactive)}>
                {isactive ? "-" : "+"}
            </p>
        </div>
        <div className="content">
            {isactive && <p>{content}</p>}
        </div>
    </section>
  )
}

export default Accordian