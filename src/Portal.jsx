import React from "react";
import {createPortal} from 'react-dom';
const Portal=()=>{
    return createPortal(
        <div className="w-75 h-75">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam, blanditiis!</p>
        </div>,
        document.getElementById('Poertal-root')
    )
}
export default Portal;