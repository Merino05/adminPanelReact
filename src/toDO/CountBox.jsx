import React, { memo } from 'react'

const CountBox=(props)=> {
  return (
    <div>
        <span>{props.title+" : "+props.count}</span>
    </div>
  )
}
export default memo(CountBox)