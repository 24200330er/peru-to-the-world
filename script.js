const products = [
  {id:'coffee',name:'Coffee',sub:'High-altitude',emoji:'☕',edge:'distinct origins and award-winning specialty profiles',challenge:'consistent quality at scale'},
  {id:'cacao',name:'Cacao',sub:'Fine aroma',emoji:'🍫',edge:'fine-aroma varieties and compelling origin stories',challenge:'traceability and certification'},
  {id:'quinoa',name:'Quinoa',sub:'Andean grain',emoji:'🌾',edge:'nutritional value and authentic Andean heritage',challenge:'standing out in a mature health-food category'},
  {id:'blueberries',name:'Blueberries',sub:'Fresh produce',emoji:'🫐',edge:'counter-seasonal supply and strong agricultural capability',challenge:'cold-chain reliability and strict quality standards'},
  {id:'avocado',name:'Avocado',sub:'Premium Hass',emoji:'🥑',edge:'reliable Hass supply and favorable harvest windows',challenge:'price competition and sustainability expectations'},
  {id:'alpaca',name:'Alpaca Textiles',sub:'Natural luxury',emoji:'🦙',edge:'exceptional natural fiber, craftsmanship and cultural value',challenge:'premium positioning without losing authenticity'}
];

const markets = [
  {id:'taiwan',name:'Taiwan',flag:'🇹🇼',score:91,potential:'High',strategy:'Partner with a specialized importer and launch through premium retailers or curated e-commerce.',tip:'Relationships and trust matter. Prepare bilingual Traditional Chinese materials and invest time in a reliable local partner.',why:'sophisticated consumers value premium quality, origin and thoughtful presentation'},
  {id:'japan',name:'Japan',flag:'🇯🇵',score:88,potential:'High',strategy:'Enter through an experienced distributor, beginning with a tightly controlled premium niche.',tip:'Punctuality, consistency and meticulous packaging signal respect. Product claims must be precise.',why:'quality-focused buyers reward consistency, provenance and refined packaging'},
  {id:'usa',name:'USA',flag:'🇺🇸',score:86,potential:'High',strategy:'Test through a regional importer or direct-to-consumer channel before expanding retail distribution.',tip:'Lead with one clear benefit and support it with certifications, reviews and transparent sourcing.',why:'a large, diverse consumer base actively seeks healthy, sustainable and story-rich products'},
  {id:'china',name:'China',flag:'🇨🇳',score:82,potential:'Promising',strategy:'Work with a local importer and validate demand through cross-border e-commerce and social commerce.',tip:'Digital presence is essential. Adapt branding and storytelling for local platforms and gifting culture.',why:'premium imported products can grow quickly when backed by localized digital storytelling'},
  {id:'europe',name:'Europe',flag:'🇪🇺',score:84,potential:'High',strategy:'Target a sustainability-led distributor in one gateway market before scaling across the region.',tip:'Document environmental and social claims carefully; compliance and traceability are part of the product.',why:'buyers increasingly value sustainability, traceability and distinctive regional heritage'}
];

let selectedProduct = 'coffee';
let selectedMarket = 'taiwan';
const productBox = document.querySelector('#products');
const marketBox = document.querySelector('#markets');

function renderChoices(items, container, type) {
  container.innerHTML = items.map(item => `<button class="choice ${item.id === 'taiwan' ? 'featured' : ''}" role="radio" aria-checked="${item.id === (type === 'product' ? selectedProduct : selectedMarket)}" data-${type}="${item.id}" type="button"><span class="check">✓</span><span class="emoji">${item.emoji || item.flag}</span><span><strong>${item.name}</strong>${item.sub ? `<small>${item.sub}</small>` : ''}</span></button>`).join('');
}

renderChoices(products, productBox, 'product');
renderChoices(markets, marketBox, 'market');

document.addEventListener('click', event => {
  const product = event.target.closest('[data-product]');
  const market = event.target.closest('[data-market]');
  if (product) { selectedProduct = product.dataset.product; renderChoices(products, productBox, 'product'); }
  if (market) { selectedMarket = market.dataset.market; renderChoices(markets, marketBox, 'market'); }
});

document.querySelector('#analyze').addEventListener('click', () => {
  const p = products.find(item => item.id === selectedProduct);
  const m = markets.find(item => item.id === selectedMarket);
  const fitAdjustments = {coffee:3,cacao:2,quinoa:-1,blueberries:0,avocado:-2,alpaca:1};
  const score = Math.max(70, Math.min(96, m.score + fitAdjustments[p.id]));
  const result = document.querySelector('#result');
  document.querySelector('#result-title').textContent = `${p.emoji} ${p.name} → ${m.flag} ${m.name}`;
  document.querySelector('#result-intro').textContent = `${m.name} is a market where ${m.why}. Peru brings ${p.edge}.`;
  document.querySelector('#score').textContent = score;
  document.querySelector('#potential').textContent = score >= 88 ? 'High' : score >= 80 ? 'Promising' : 'Emerging';
  document.querySelector('#strategy').textContent = m.strategy;
  document.querySelector('#challenge').textContent = `The priority is ${p.challenge}, while adapting to ${m.name}'s competitive landscape.`;
  document.querySelector('#tip').textContent = m.tip;
  document.querySelector('#recommendation').textContent = `Start focused: validate ${p.name.toLowerCase()} with one trusted partner in ${m.name}, lead with ${p.edge}, and use early buyer feedback before scaling.`;
  result.classList.remove('show');
  result.setAttribute('aria-hidden','false');
  requestAnimationFrame(() => { result.classList.add('show'); document.querySelector('#meter').style.width = `${score}%`; });
  setTimeout(() => result.scrollIntoView({behavior:'smooth',block:'center'}), 100);
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('in-view');
}), {threshold:.12});
document.querySelectorAll('section').forEach(section => observer.observe(section));
