'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import type {SiteConfig} from '@/lib/site-config';
type Props={config:SiteConfig;currentPath?:string};
export function SiteHeader({config,currentPath}:Props){const pathname=usePathname();const path=currentPath??pathname;return <><a className="skip" href="#main">Skip to content</a><header className="site-head"><Link className="brand" href="/">{config.brandLogo?<Image className="brand-logo" src={config.brandLogo} alt={config.brandName} width={160} height={44}/>:config.brandName}</Link><nav aria-label="Main navigation">{config.nav.map(n=><Link key={n.href} href={n.href} aria-current={path===n.href?'page':undefined}>{n.label}</Link>)}</nav></header></>}
export function SiteFooter({config}:Props){return <footer className="site-foot"><div className="foot-grid">{(config.footerGroups??[]).map(g=><section key={g.title}><h2>{g.title}</h2>{g.links.map(l=><Link key={l.href} href={l.href}>{l.label}</Link>)}</section>)}</div><p>{config.footerNote}</p></footer>}