import React from 'react';
import { createUseStyles, useTheme } from 'react-jss';
import {
    FacebookShareButton,
    FacebookIcon,
    TwitterShareButton,
    TwitterIcon,
    WhatsappShareButton,
    WhatsappIcon
} from "react-share";

const useStyles = createUseStyles((theme: any) => ({
    shareContainer: {
        marginLeft: theme.marginLeft
    },
    icon: {
        marginRight: 10
    }
}))


const Share = ({title}:{title:string}) => {
    const classes = useStyles(useTheme());

    return <div className={classes.shareContainer}>
        <FacebookShareButton url="https://www.deromeinsekoerier.nl/" quote={title}><FacebookIcon borderRadius={10} className={classes.icon}/></FacebookShareButton>
        <TwitterShareButton url="https://www.deromeinsekoerier.nl/" title={title}><TwitterIcon borderRadius={10} className={classes.icon} /></TwitterShareButton>
        <WhatsappShareButton url="https://www.deromeinsekoerier.nl/" title={title}><WhatsappIcon borderRadius={10} className={classes.icon} /></WhatsappShareButton>
    </div>
}

export default Share;