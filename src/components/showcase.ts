import debian from "/public/88x31/debian.gif"
import podman from "/public/88x31/podman.gif"
import tavoid from "/public/88x31/thevoid.gif"
import cloudflare from "/public/88x31/cloudflare.gif"
import desktop from "/public/88x31/bestdesktop.gif"
import ralsei from "/public/88x31/ralseismokingadart.gif"
import fckfb from "/public/88x31/fckfb.gif"
import fckgl from "/public/88x31/fckgoogle.gif"

export interface Gif {
    alt: string
    src: any
    href?: string
}

export const gifs: Gif[] = [
    {
        alt: "Debian",
        src: debian,
        href: "https://www.debian.org/",
    },
    {
        alt: "Podman",
        src: podman,
        href:"https://podman.io/",
    },
    {
        alt: "ta void",
        src: tavoid
    },
    {
        alt: "Cloudflare",
        src: cloudflare,
    },
    {
        alt: "Desktop",
        src: desktop,
    },
    {
        alt: "ralsei?",
        src: ralsei
    },
    {
        alt: "f-facebook",
        src: fckfb
    },
    {
        alt: "f-google",
        src: fckgl,
        href: "https://keepandroidopen.org"
    }
]
