import React from 'react'

const PropsDestructure = (props) => {
    const {brand, model, year, color} = props.myCar;
  return (
    <div>
      <div>{brand}</div>
      <div>{model}</div>
      <div>{year}</div>
      <div>{color}</div>
    </div>
  )
}

export default PropsDestructure
