'use client';
import type {SiteConfig} from '@/lib/site-config';
import {usePathname} from 'next/navigation';
import {uiStringsFor} from '@/lib/ui-strings';
import {AccountArea} from '@/components/AccountArea';

export function SiteHeader({config, currentPath = '/'}:{config:SiteConfig; currentPath?:string}) {
 const t=uiStringsFor(config.language);
 currentPath = usePathname() || currentPath;
 return <><a className="skip-link" href="#main">{t.skipToContent}</a><header className="site-header"><div className="shell header-inner"><a href="/" className="brand">{config.brandLogo && <img src={config.brandLogo} alt="" width="38" height="38"/>}<span>{config.brandName}</span></a><nav aria-label={t.navigation}>{config.nav.map(link=><a key={link.href} href={link.href} aria-current={currentPath===link.href?'page':undefined}>{link.label}</a>)}</nav><AccountArea /></div></header></>;
}
export function SiteFooter({config}:{config:SiteConfig}) {return <footer className="site-footer"><div className="shell footer-inner"><div><a className="brand" href="/">{config.brandName}</a><p>{config.footerNote}</p></div>{config.footerGroups?.map(group=><div key={group.title}><h2>{group.title}</h2><ul>{group.links.map(link=><li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></div>)}</div></footer>}
