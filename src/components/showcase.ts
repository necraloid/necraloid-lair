import debian from "/public/88x31/debian.gif"
import podman from "/public/88x31/podman.gif"
import tavoid from "/public/88x31/thevoid.gif"
import cloudflare from "/public/88x31/cloudflare.gif"
import desktop from "/public/88x31/bestdesktop.gif"
import ralsei from "/public/88x31/ralseismokingadart.gif"
import fckfb from "/public/88x31/fckfb.gif"
import fckgl from "/public/88x31/fckgoogle.gif"
import wtfpl from "/public/88x31/wtfpl-badge-1.png"
import parental from "/public/88x31/parental.gif"
import steam from "/public/88x31/steam.gif"

export interface Gif {
    alt: string
    src: any
    href?: string
}

export const featured: Gif[] = [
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
    },
    {
        alt: "parental advisory",
        src: parental
    },
    {
        alt: "steam",
        src: steam,
        href: "https://steamcommunity.com/profiles/76561198416544652/"
    },
    {
        alt: "license",
        src: wtfpl,
        href: "https://www.wtfpl.net"
    }
]
