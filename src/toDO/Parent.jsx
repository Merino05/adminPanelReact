import Title from './Title';
import React, { useCallback, useState } from 'react';
import CountBox from './CountBox';
import CountButton from './CountButton';

const Parent =()=> {
   const [title, settitle] = useState("Hi everybody");
   const [count, setcount] = useState(0);
   const [count2, setcount2] = useState(5);

   //میگه هرموقع استیت کانت تغییر کرد بیا و کامپوننتی که داره از تو استفاده میکنه رو باعث رندرش بشو:
   const handleSetFirstCount=useCallback(()=>{
    setcount(count+1)
   },[count])
   const handleSetSecondCount=useCallback(()=>{
    setcount2(count2+1)
   },[count2])

        return (
            <div>
                <Title title={title}/>
                <CountBox title="firstSet" count={count}/>
                <CountButton title="firstSet" handleClick={handleSetFirstCount}/>

                <CountBox title="secondSet" count={count2}/>
                <CountButton title="secondSet" handleClick={handleSetSecondCount}/>


            </div>
        );
    
}

export default Parent;
