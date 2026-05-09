import React, { memo } from 'react'

const CountButton=(props)=> {
  return (
    <div>
<button className="btn btn-info" onClick={props.handleClick}>{props.title}</button>
    </div>
  )
}
export default memo(CountButton)