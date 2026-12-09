import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Sections} from './Sections';
import {renderCopy} from './renderCopy';

export function PricingPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="shell inner-page"><header className="inner-intro"><h1>{content.h1}</h1><p>{renderCopy(content.heroText)}</p></header><Sections content={content}/><a className="text-link" href="/api/pay/checkout?plan=progress" data-shipsite-checkout data-product="progress">Start Progress</a>{content.ctas?.filter(c=>c.action!=='checkout').map(c=><a className="text-link" key={c.href} href={c.href}>{c.label}</a>)}</main><SiteFooter config={config}/></>}
