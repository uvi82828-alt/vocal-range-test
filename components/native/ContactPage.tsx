import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Sections} from './Sections';
import {renderCopy} from './renderCopy';
import {ContactForm} from './ContactForm';
import {uiStringsFor} from '@/lib/ui-strings';

export function ContactPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="shell inner-page"><header className="inner-intro"><h1>{content.h1}</h1><p>{renderCopy(content.heroText)}</p></header><ContactForm t={uiStringsFor(config.language)}/><Sections content={content}/>{content.ctas?.filter(c=>c.action!=='checkout').map(c=><a className="text-link" key={c.href} href={c.href}>{c.label}</a>)}</main><SiteFooter config={config}/></>}
