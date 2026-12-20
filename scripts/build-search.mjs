import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { load } from 'cheerio';
const root = 'dist';
const entries = [];
async function walk(dir) {
  for (const f of await readdir(dir, {withFileTypes:true})) {
    const path = join(dir,f.name);
    if (f.isDirectory()) { if(f.name !== 'pagefind') await walk(path); continue; }
    if (f.name !== 'index.html') continue;
    const route = relative(root,dir).split('\\').join('/');
    if (route === 'search') continue;
    const $ = load(await readFile(path,'utf8'));
    if ($('meta[name="robots"]').attr('content')?.includes('noindex')) continue;
    const main = $('main').first();
    if (!main.length) continue;
    main.find('script,style,svg,noscript,dialog,[data-pagefind-ignore],[data-search-ignore],[hidden]').remove();
    const clean = s => s.replace(/\s+/g,' ').trim();
    const translated = (node, lang) => {
      const copy = node.clone();
      copy.find('[data-en][data-vi]').addBack('[data-en][data-vi]').each((_,el)=>{const n=$(el);n.text(' '+(n.attr('data-'+lang)||n.attr('data-en')||n.text())+' ');});
      copy.find('br').replaceWith(' ');
      return clean(copy.text());
    };
    const heading = main.find('h1,h2').first();
    const fallback = clean($('title').text().split(' — ')[0]);
    let titles = {en:translated(heading,'en')||fallback,vi:translated(heading,'vi')||fallback};
    if (!route) titles={en:'Homepage',vi:'Trang chủ'};
    let section = titles;
    const href = route ? route+'/' : '';
    main.find('h1,h2,h3,p,li,td,dd,figcaption,blockquote').each((_,el)=>{
      const node=$(el);
      if(node.find('h1,h2,h3,p,li,td,dd,figcaption,blockquote').length) return;
      const en=translated(node,'en'),vi=translated(node,'vi');
      if(!en&&!vi) return;
      if (/^(Your biography will appear here\.|A space for your academic background)/.test(en)) return;
      if(/^h[1-3]$/i.test(el.tagName)) section={en,vi};
      const anchor=node.attr('id')||node.closest('section').find('h1[id],h2[id],h3[id]').first().attr('id');
      entries.push({href:href+(anchor?'#'+encodeURIComponent(anchor):''),title:titles,section:{...section},en,vi});
    });
  }
}
await walk(root);
await writeFile(join(root,'full-search.json'),JSON.stringify(entries));
console.log(`Full-text search: ${entries.length} bilingual content blocks indexed.`);
