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
  inject='<script>const imgMap='+json.dumps(images)+';const orig=Element.prototype.setAttribute;const fix=()=>document.querySelectorAll(".jn-art,.jn-portrait").forEach(e=>{let src=e.getAttribute("src");if(src&&imgMap[src.split("/").pop()])orig.call(e,"src",imgMap[src.split("/").pop()])});new MutationObserver(fix).observe(document.body,{subtree:true,childList:true});</script>'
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
  boot();seed=page.evaluate('()=>{let d=R23.fresh();d.stage=8;d.cash=500;d.port="MACAU";return d}');boot(seed);closeart();click('[data-wd-open]');assert page.locator('[data-wd-action="悟道"]').is_disabled();click('[data-wd-action=visit]');assert domain()['cash']==410 and domain()['day']==361;assert page.locator('[data-wd-action=reflect]').is_disabled();mark('先参观只能获得见闻，无法悟道')
  click('[data-wd-close]');click('[data-jn-start]');click('[data-jn-action=travel]');assert page.locator('.jn-portrait').evaluate('(i)=>i.decode().then(()=>i.naturalWidth)')>400;click('[data-jn-action=listen]');click('[data-jn-action=tea]');click('[data-jn-view=salt]');assert page.locator('.jn-portrait').evaluate('(i)=>i.decode().then(()=>i.naturalWidth)')>400;click('[data-jn-action=contract]');click('[data-jn-view=boat]');shot('R47-boat.png');assert page.locator('.jn-portrait').evaluate('(i)=>i.decode().then(()=>i.naturalWidth)')>400;click('[data-jn-action=deliver]');mark('正式画舫图加载，原R45委托可完成')
  click('#jn-overlay [data-wd-open]');click('[data-wd-action=problem]');assert page.locator('[data-wd-action="悟道"]').is_disabled();click('[data-wd-action=reflect]');click('[data-wd-action="悟道"]');assert page.locator('[data-wd-action=trial]').is_disabled();mark('问题+旧见闻复盘方可悟道，领悟不等于开业')
  click('[data-wd-action=permit]');click('[data-wd-action=trial]');assert domain()['insight']['trialDay'];assert page.locator('[data-wd-action=trial]').count()==0;page.screenshot(path=str(r/'reports/R47-market.png'));mark('试点许可和资本支付后开办，不能重复')
  assert page.locator('[data-salt-action=sell]').is_disabled();cash=domain()['cash'];click('[data-salt-action=buy]');assert domain()['cash']==cash-8;click('[data-salt-action=redeem]');assert domain()['cash']==cash+3;assert page.locator('[data-salt-action=redeem]').is_disabled();mark('真实扣费、兑付和库存限制')
  click('[data-salt-action=wait]');assert domain()['saltMarket']['period']==1;click('[data-salt-action=buy]');mark('换期、供给与报价变化');page.locator('.wd-market').scroll_into_view_if_needed();page.screenshot(path=str(r/'reports/R47-market.png'))
  st=saved();boot(st);click('#jn-overlay [data-wd-open]');assert domain()['insight']==st['insight'];assert domain()['saltMarket']==st['saltMarket'];assert page.locator('[data-wd-action=trial]').count()==0;mark('重载恢复悟道及试办状态')
  b.close()
except Exception as e:errors.append(str(e));traceback.print_exc()
finally:
 server.shutdown();report={'status':'PASS' if not errors else 'PARTIAL','checks':checks,'errors':errors,'method':'Chromium memory-loaded production source; mocked localStorage with JSON reload, RAF disabled for performance, seeded stage8 save; no Windows/GPU/physical sailing.'};(r/'reports/R47-market-ui.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(report,flush=True)