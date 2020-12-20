import React, { Suspense } from 'react';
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
        '& blockquote':{
            fontFamily: theme.fontFamily,
            fontSize: 30,
            paddingTop: 15,
            paddingLeft: 15,
            paddingRight: 15,
            paddingBottom: 5,
            marginTop:30,
            marginBottom:30,
            width:560,
            height: 380,
            textAlign: 'center',
            display:'table-cell',
            verticalAlign: 'middle',
            backgroundImage: `url('/images/rome/perkament.jpg')`
        },
        '& p': {
            //width:560,
            marginBottom: 20
        },
        fontSize: theme.fontSize
    },
    image: {
        maxWidth: window.innerWidth / 2,
        objectFit: 'contain'
    },
    link: {
        color: theme.primaryColor,
        fontWeight: 'bold'
    }
}))

export const Text = React.memo(({ source }: TextProps) => {
    const classes = useStyles();
    const renderers = {
        link:({href, children}:{href:string, children:any}) => (
        <a href={href} className={classes.link} target="_blank">{children}</a>
        ),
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