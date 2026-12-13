import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Sections} from './Sections';
import {renderCopy} from './renderCopy';
import {LiveRange} from './LiveRange';
import {uiStringsFor} from '@/lib/ui-strings';

export function GuidePage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="shell inner-page"><header className="inner-intro"><p className="eyebrow">{content.eyebrow}</p><h1>{content.h1}</h1><p>{renderCopy(content.heroText)}</p><nav aria-label="Related pages">{content.ctas?.filter(c=>c.action!=='checkout').map(c=><a className="text-link" key={c.href} href={c.href}>{c.label}</a>)}</nav></header><section className="analyzer-section" aria-label="Vocal range test"><div className="shell tool-wrap"><LiveRange t={uiStringsFor(config.language)}/></div></section><Sections content={content}/><p><a className="text-link" href="/#range-input">Return to the vocal range test</a></p></main><SiteFooter config={config}/></>}
