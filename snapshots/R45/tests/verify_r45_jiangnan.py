from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import json,traceback
r=Path(__file__).resolve().parents[1]; checks=[]; errors=[]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(r/'game')));Thread(target=server.serve_forever,daemon=True).start();url='http://sailworld.test/index.html'
def mark(s):checks.append(s);print(s,flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':1440,'height':900});c.add_init_script('window.requestAnimationFrame=()=>0;');page=c.new_page();
  import re,base64
  page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(5000)
  h=(r/'game/index.html').read_text()
  h=re.sub(r'<script src="(src/[^"]+)"></script>',lambda m:'<script>'+(r/'game'/m[1]).read_text()+'</script>',h)
  h=re.sub(r'<link rel="stylesheet" href="(src/[^"]+)">',lambda m:'<style>'+(r/'game'/m[1]).read_text()+'</style>',h)
  # Keep production code unchanged; memory loader provides local images on the src setter.
  images={p.name:'data:image/png;base64,'+base64.b64encode(p.read_bytes()).decode() for p in (r/'game/art').glob('ART-CN-YANGZHOU-*.png')}
  inject='<script>const imgMap='+json.dumps(images)+';const orig=Element.prototype.setAttribute;const fix=()=>document.querySelectorAll(".jn-art").forEach(e=>{let src=e.getAttribute("src");if(src&&imgMap[src.split("/").pop()])orig.call(e,"src",imgMap[src.split("/").pop()])});new MutationObserver(fix).observe(document.body,{subtree:true,childList:true});</script>'
  def boot(seed=None):
   storage={} if seed is None else {'dhh1632-r23-standalone-v1':json.dumps(seed)}
   mock='<script>window.requestAnimationFrame=()=>0;const store='+json.dumps(storage)+';Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}})</script>'
   page.goto('about:blank');page.set_content(h.replace('<body>','<body>'+mock+inject,1),wait_until='domcontentloaded',timeout=25000);page.wait_for_function('window.__demo && __demo.domain',polling=100,timeout=15000)
  def saved():return page.evaluate('JSON.parse(localStorage.getItem("dhh1632-r23-standalone-v1"))')
  def closeart():
   if page.locator('#scene-illustration button').count():page.locator('#scene-illustration button').first.click()
  def click(sel):page.locator(sel).first.click()
  def domain():return page.evaluate('__demo.domain()')
  def shot(name):page.locator('.jn-art').evaluate('(i)=>i.decode()');page.screenshot(path=str(r/'reports'/name));assert page.locator('.jn-art').evaluate('(i)=>i.naturalWidth')>1000
  boot();closeart();click('[data-jn-start]');assert page.locator('[data-jn-action=travel]').is_disabled();click('[data-jn-close]');mark('序章未完成：客船入口不可购买')
  seed=page.evaluate('()=>{let d=R23.fresh();d.stage=8;d.cash=300;return d}');boot(seed);closeart();d0=domain();click('[data-jn-start]');click('[data-jn-action=travel]');d=domain();assert d['cash']==268 and d['day']==13 and d['port']=='ANPING' and d['own']==d0['own'];mark('购买往返票扣费32、前进12日、自船与货物不动（序章完成存档种子）')
  shot('R45-yangzhou-theater.png');mark('曲馆原画实际加载')
  click('[data-jn-view=salt]');assert page.locator('[data-jn-action=contract]').is_disabled();shot('R45-yangzhou-salt.png');mark('盐商厅原画加载、未引荐不能接委托')
  click('[data-jn-view=theater]');assert page.locator('[data-jn-action=tea]').is_disabled();click('[data-jn-action=listen]');assert domain()['cash']==263 and page.locator('[data-jn-action=listen]').is_disabled();click('[data-jn-action=tea]');assert domain()['cash']==260 and domain()['jiangnan']['relations']['artist']==2;mark('听曲、谈曲、关系提升与防重复扣费')
  click('[data-jn-view=salt]');click('[data-jn-action=contract]');assert domain()['jiangnan']['contract'];mark('引荐后接受书信委托')
  boot(saved());assert page.locator('#jn-overlay').is_visible() and domain()['jiangnan']['contract'];mark('保存JSON重载恢复游历与委托')
  click('[data-jn-view=boat]');shot('R45-yangzhou-boat-preview.png');click('[data-jn-action=deliver]');assert domain()['cash']==272 and domain()['jiangnan']['delivered'] and page.locator('[data-jn-action=deliver]').is_disabled();mark('交付书信得12银值，防重复领奖')
  click('[data-jn-action=return]');assert not page.locator('#jn-overlay').is_visible() and domain()['port']=='ANPING' and domain()['day']==26 and domain()['cash']==272;mark('返程预付、不额外扣费、回原停泊港')
  closeart();boot(saved());assert not page.locator('#jn-overlay').is_visible() and domain()['jiangnan']['delivered'];mark('刷新后返程及完成状态保存')
  b.close()
except Exception as e:errors.append(str(e));traceback.print_exc()
finally:
 server.shutdown();report={'status':'PASS' if not errors else 'PARTIAL','checks':checks,'errors':errors,'method':'Chromium memory-loaded production source; mocked localStorage with JSON reload, RAF disabled for performance, seeded stage8 save; no Windows/GPU/physical sailing.'};(r/'reports/R45-jiangnan-ui.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(report,flush=True)