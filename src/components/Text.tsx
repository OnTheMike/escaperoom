import React, { Suspense, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
// @ts-ignore
//import InnerImageZoom from 'react-inner-image-zoom';

import 'react-inner-image-zoom/lib/InnerImageZoom/styles.min.css';
import { createUseStyles } from 'react-jss';

//@ts-ignore
const InnerImageZoom = React.lazy(() => import('react-inner-image-zoom'));

type TextProps =
    {
        source: string[];
    }

const useStyles = createUseStyles((theme: any)=> ({
    textBox:{
        marginLeft: theme.marginLeft,
        marginTop: theme.marginTop,
        '& blockquote':{
            fontFamily: theme.fontFamily,
            fontSize: 30
        },
        '& p': {
            width:600,
            marginBottom: 20
        }
    },
    image: {
        //'max-height': window.innerHeight/2,
        maxWidth: window.innerWidth / 2,
        objectFit: 'contain'
    }
}))

export const Text = React.memo(({ source }: TextProps) => {
    const classes = useStyles();
    const renderers = {
        image: ({
            alt,
            src,
            title,
        }: {
            alt?: string;
            src?: string;
            title?: string;
        }) => (
                <Suspense fallback={null}>
                    <InnerImageZoom src={src} className={classes.image} />
                </Suspense>
            )
    }

    return <div className={classes.textBox}> 
        {source.map((value, index) => {
            //@ts-ignore
            return <ReactMarkdown key={index} renderers={renderers} source={value} />
        })}
    </div>
});

export default Text;