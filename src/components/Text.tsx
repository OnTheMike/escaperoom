import React, { Suspense, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
// @ts-ignore
//import InnerImageZoom from 'react-inner-image-zoom';

import 'react-inner-image-zoom/lib/InnerImageZoom/styles.min.css';
import { createUseStyles } from 'react-jss';

//@ts-ignore
const InnerImageZoom=React.lazy(()=>import('react-inner-image-zoom'));

type TextProps =
    {
        source: string[];
    }

    const useStyles = createUseStyles({
        image: {
            //'max-height': window.innerHeight/2,
            'max-width': window.innerWidth/2,
            'object-fit': 'contain'
        }

        
    })

export const Text = React.memo(({ source }: TextProps) => {
    const classes=useStyles();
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

    return <React.Fragment>

        {source.map((value, index) => {
            return <ReactMarkdown key={index} renderers={renderers} source={value} />
        })}
    </React.Fragment>
});

export default Text;