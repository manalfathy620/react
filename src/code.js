import React from 'react'

export default function Code (props) {
  // const {name,age}=props
  return (
    <div>
      <h1>page 1</h1>
      <h1>customers</h1>
      <h1>{props.name}</h1>
      <h2>{props.age}</h2>
      <h2>{props.st}</h2>


    </div>
  )
}
