import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {Sections} from './Sections';
import {renderCopy} from './renderCopy';

export function PricingPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="shell inner-page"><header className="inner-intro"><h1>{content.h1}</h1><p>{renderCopy(content.heroText)}</p></header><Sections content={content}/><p>Free: $0 · 2 comparisons per month. Progress: $5/month · up to 12 comparisons per month.</p><a className="text-link" href="/api/pay/checkout?plan=progress" data-shipsite-checkout data-product="progress">Start Progress</a>{content.ctas?.filter(c=>c.action!=='checkout').map(c=><a className="text-link" key={c.href} href={c.href}>{c.label}</a>)}<p>Cancel or manage your subscription anytime from your signed-in account menu under “Manage subscription”. For refund terms, see our <a href="/terms/">terms</a>.</p><a className="text-link" href="/api/pay/portal" data-shipsite-billing-portal="true">Manage or cancel subscription</a></main><SiteFooter config={config}/></>}
