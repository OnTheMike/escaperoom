import { throwServerError } from '@apollo/client';
import { shouldWriteResult } from '@apollo/client/core/QueryInfo';
import React, { useEffect } from 'react';
import { createUseStyles } from 'react-jss';
import { idText } from 'typescript';

const useStyles = createUseStyles({
    timer:{
        top:20,
        "z-index":1000,
        color:"white",
        "text-decoration":"none"
    }
});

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

export const Timer = () => {
    const [time,setTime]=React.useState(Date.now() / 1000);
    const [displayTime, setDisplayTime]=React.useState("");
    const [displayStyle,setDisplayStyle]=React.useState(TimeState.LATIN);

    const switchDisplay = () =>
    {
        if(displayStyle===TimeState.ROMAN)
            setDisplayStyle(TimeState.LATIN);
        else
            setDisplayStyle(TimeState.ROMAN);
        console.log(displayStyle);
        setDisplayTime(formatTime());
    }

    useEffect(() => {
        const timer = setInterval(() => {
          setDisplayTime(formatTime());
        }, 1000);
        return () => clearInterval(timer);
      });

      const classes=useStyles();

      const formatTime = () => {
        if(localStorage.getItem("activePuzzleId")==="intro")
            return "";

        const epoch=Date.now() / 1000;
        const date=new Date(1970,0,1,0,0,epoch-time);


        if(displayStyle===TimeState.ROMAN)
        {
            //let s=rome(date.getSeconds()+1);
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
          <a href="#" className={classes.timer} onClick={switchDisplay}>{displayTime}</a>
      )

}

