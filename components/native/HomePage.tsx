import {renderCopy} from './renderCopy';
import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '@/components/site/SiteChrome';
import {uiStringsFor} from '@/lib/ui-strings';
import {LiveRange} from './LiveRange';

export function HomePage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main"><section className="home-hero"><div className="shell"><h1>{content.h1}</h1><p className="hero-copy">{renderCopy(content.heroText)}</p><LiveRange t={uiStringsFor(config.language)}/></div></section><div className="shell content-sections">{content.sections?.map(section=><section key={section.id} id={section.id} className="content-section"><h2>{section.title}</h2><div><p>{renderCopy(section.body)}</p>{section.steps?.map(step=><div key={step.title}><h3>{step.title}</h3><p>{renderCopy(step.body)}</p></div>)}{section.items?.map(item=><div key={item.title}><h3>{item.title}</h3><p>{renderCopy(item.body)}</p></div>)}{section.id==='faq'&&content.faq?.map(item=><details key={item.question}><summary>{item.question}</summary><p>{renderCopy(item.answer)}</p></details>)}{section.id==='start-again'&&<a className="text-link" href="#tool">{uiStringsFor(config.language).start}</a>}</div></section>)}</div></main><SiteFooter config={config}/></>}
