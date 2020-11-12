import React, { useEffect } from 'react';

enum TimeState {
    ROMAN="ROMAN",
    LATIN="LATIN"
}

const rome = (num:number) => {
    let n=Math.floor(num);
    let b=0;
    let s='';
    let o=n;
    for(let a=5; n; b++,a^=7)
        for(o=n%a, n=n/a^0;o--;)
             s='IVXLCDM'[o>2?b+n-(n&=-2)+(o=1):b]+s;
    return s;
}

export const Timer = ({startSeconds}:{startSeconds:number}) => {
    const [time,setTime]=React.useState(startSeconds);
    const [displayStyle,setDisplayStyle]=React.useState(TimeState.LATIN);


    const switchDisplay = (e:React.MouseEvent<HTMLElement>) =>
    {
        e.preventDefault();
        if(displayStyle===TimeState.ROMAN)
            setDisplayStyle(TimeState.LATIN);
        else
            setDisplayStyle(TimeState.ROMAN);
    }

    useEffect(() => {
        const timer = setInterval(() => {
          setTime(time+1);
        }, 1000);
        return () => clearInterval(timer);
      },[time]);

      const formatTime = () => {
        const date=new Date(1970,0,1,0,0,time);

        if(displayStyle===TimeState.ROMAN)
        {
            let s="";
            if(date.getHours()>0)
                s=`${rome(date.getHours()+1)}:`;
            if(date.getMinutes()>0)
                s=`${s}${rome(date.getMinutes()+1)}:`;
            s=`${s}${rome(date.getSeconds()+1)}`;
            return s;
        }
        else
            return date.toLocaleTimeString();
      }

      return(
          <span onClick={switchDisplay}>{formatTime()}</span>
      )

}

export default Timer;