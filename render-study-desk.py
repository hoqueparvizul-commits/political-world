"""Original editorial motion graphics. Requires Pillow and ffmpeg."""
import math, subprocess, sys, random
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
W,H=1000,360
FPS, SEC=24,12
scenes=[
 ('United Nations','A chamber of many voices','Debate  /  Resolution  /  Vote','#06263a','#6adcfa','un'),
 ('BRICS','A forum across continents','Dialogue  /  Development  /  Cooperation','#103129','#99ead1','brics'),
 ('Plato & Aristotle','What makes a just city?','Justice  /  Citizenship  /  Constitutions','#382620','#ffd18e','greek'),
 ('B. R. Ambedkar','From rights to institutions','Equality  /  Representation  /  Democracy','#272641','#f6c388','india'),
 ('Hannah Arendt','Who gets to act in public?','Speech  /  Action  /  Plurality','#182d40','#bbe2fa','arendt'),
 ('Nazism & fascism','How dictators dismantle rights','Censorship  /  Exclusion  /  Repression','#392b2b','#ffc5b3','regime'),
 ('Nationalism','Who belongs to the nation?','Self-rule  /  Identity  /  Exclusion','#222e45','#dce6a9','nation'),
]
@lru_cache(None)
def font(n,kind='Sans'):
 return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVu'+kind+'.ttf',n)
def mix(a,b,f): return tuple(round(x+(y-x)*f) for x,y in zip(a,b))
def rgb(s):return tuple(int(s[i:i+2],16) for i in (1,3,5))
def base(c):
 im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
 for y in range(H):
  d.line((0,y,W,y),fill=mix(c,(5,8,18),.64*(y/H)))
 for x in range(440,W,22):d.line((x,0,x,H),fill=mix(c,(125,155,156),.12))
 for y in range(22,H,22):d.line((420,y,W,y),fill=mix(c,(125,155,156),.12))
 return im
def poly(d,points,color):d.polygon(points,fill=color)
def person(d,x,y,s,coat,skin,look=1,robe=False,hair='#172434',hand=0):
 def p(seq):return [(x+a*s*look,y+b*s) for a,b in seq]
 def ell(a,b,c,e,fill):
  pts=p([(a,b),(c,e)]);d.ellipse((min(q[0] for q in pts),pts[0][1],max(q[0] for q in pts),pts[1][1]),fill=fill)
 poly(d,p([(-36,63),(-31,25),(-12,14),(14,12),(35,24),(39,63)]),coat)
 poly(d,p([(-12,11),(0,38),(15,12)]),'#e7e4db')
 if robe:d.line(p([(-22,22),(-3,39),(18,47)]),fill='#edddbc',width=max(1,int(4*s)))
 else:poly(d,p([(-2,20),(3,20),(5,53),(0,59),(-4,53)]),'#9d5547')
 ell(-15,-24,15,15,skin);ell(-17,-29,13,-14,hair)
 d.line(p([(2,-10),(8,-10)]),fill='#2c242b',width=max(1,int(2*s)))
 d.line(p([(9,-9),(13,-4),(9,-3)]),fill='#7e5149',width=max(1,int(s)))
 d.line(p([(2,6),(9,5)]),fill='#56362f',width=max(1,int(s)))
 if robe:poly(d,p([(-12,0),(-5,9),(12,5),(8,17),(1,22),(-10,14)]),hair)
 d.line(p([(28,27),(37,42),(54,34-hand)]),fill=coat,width=max(1,int(9*s)))
 ell(49,28-hand,60,39-hand,skin)
def rounded(d,box,r,fill,outline=None,width=1):d.rounded_rectangle(box,r,fill=fill,outline=outline,width=width)
def dot(d,x,y,r,c):d.ellipse((x-r,y-r,x+r,y+r),fill=c)
def paper(d,x,y,width,height,ink):
 rounded(d,(x,y,x+width,y+height),5,'#e7dcc7')
 for i in range(5):d.line((x+10,y+12+8*i,x+width-12-i%2*8,y+12+8*i),fill=ink,width=2)
def paths(d,seq,col,w=1):d.line(seq,fill=col,width=w,joint='curve')
def render(i,t):
 name,head,sub,color,acc,kind=scenes[i]; c=rgb(color);a=rgb(acc)
 im=backs[i].copy();d=ImageDraw.Draw(im);spin=t*math.tau/SEC; s=lambda k: math.sin(spin+k)
 glow=mix(c,a,.17); muted=mix(c,a,.49)
 paths(d,[(456,60),(456,304)],glow,1)
 for k in range(4): paths(d,[(478,49+k*86),(950,49+k*86)],glow,1)
 if kind=='un':
  for j in range(3):
   d.ellipse((484+45*j,43+22*j,968-45*j,336-24*j),outline=glow,width=9)
  for j in range(11):
   x=498+j*43
   d.line((x,198,x,116),fill=muted,width=2)
   poly(d,[(x,116),(x+24,119+s(j)*4),(x+24,136+s(j)*2),(x,134)],['#487994','#c39972','#347b6f','#735d89','#9c686d'][j%5])
  d.ellipse((523,150,929,324),fill='#1c4356',outline='#b99868',width=3)
  for j in range(6):
   person(d,559+j*64,209+math.sin(j*math.pi/5)*-29,.66,['#252e47','#3b5169','#3b5d62'][j%3],['#a36f57','#e8b393','#b78365'][j%3],1 if j<3 else -1,hand=max(0,s(j))*26)
   dot(d,571+j*62,280,4,acc if (t*.7+j)%5<3 else muted)
  paths(d,[(646+t*12,248),(671+t*12,248)],'#ede0c9',5)
 elif kind=='brics':
  d.ellipse((587,63,875,327),fill='#103c39',outline=muted,width=2)
  for x in (25,58,96):d.ellipse((587+x,63,875-x,327),outline=glow,width=2)
  for y in (112,159,232,279):paths(d,[(607,y),(855,y)],glow,2)
  pts=[(570,125),(683,91),(794,117),(875,196),(803,282),(674,292),(572,229)]
  for j,(x,y) in enumerate(pts):
   q=pts[(j+2)%len(pts)];mid=(728,193)
   curve=[((1-u)**2*x+2*u*(1-u)*mid[0]+u*u*q[0],(1-u)**2*y+2*u*(1-u)*mid[1]+u*u*q[1]) for u in [k/30 for k in range(31)]]
   paths(d,curve,muted,2); px,py=curve[int((t*.29+j*.26)%1*30)];dot(d,px,py,4,acc)
   dot(d,x,y,9,glow);dot(d,x,y,4,acc)
  rounded(d,(674,168,788,216),10,'#163f38',muted,1)
  d.text((731,191),'BRICS',font=font(24,'Sans-Bold'),fill=acc,anchor='mm')
 elif kind=='greek':
  for j in range(5):
   x=500+j*102
   d.rectangle((x,67,x+24,309),fill=glow)
   paths(d,[(x-6,68),(x+29,68)],muted,3)
   for k in (5,11,17):paths(d,[(x+k,71),(x+k,308)],c)
  for k in range(4):paths(d,[(480,273+k*13),(945,273+k*13)],muted,2)
  person(d,590,165+s(0)*2,1.42,'#aa805e','#d4a881',1,True,'#ded3bc',s(0)*19)
  person(d,833,166+s(2)*2,1.42,'#917863','#ba875f',-1,True,'#4a342e',s(2)*19)
  poly(d,[(662,215),(766,215),(793,232),(634,232)],'#b58b6e');d.rectangle((645,232,784,245),fill='#785943')
  paper(d,694,195,52,57,'#ad8c64')
 elif kind=='india':
  for j in range(6):
   x=516+j*72; d.rectangle((x,100,x+33,283),fill=glow)
   paths(d,[(x-7,97),(x+41,97)],muted,3)
  person(d,724,147+s(1)*2,1.7,'#425882','#a9795d',1,False,'#211e29',s(1)*9)
  for x in (716,733):d.ellipse((x,126,x+13,139),outline='#f0d9b7',width=2)
  rounded(d,(535,244,918,295),8,'#4d4052',muted)
  paper(d,549,220,77,58,'#aa8e6b')
  rounded(d,(788,224,891,276),5,'#722f3d','#d5a772',2)
  d.text((838,250),'RIGHTS',font=font(15,'Sans-Bold'),fill='#ffe0a1',anchor='mm')
 elif kind=='arendt':
  pts=[(574,134),(693,86),(843,128),(879,241),(746,277),(591,255)]
  for j,(x,y) in enumerate(pts):
   q=pts[(j+2)%6];paths(d,[(x,y),q],muted,2);f=(t*.36+j*.13)%1
   dot(d,mix((x,y),q,f)[0],mix((x,y),q,f)[1],4,acc)
   dot(d,x,y,22,glow);dot(d,x,y,5,acc)
  person(d,731,158+s(2)*2,1.3,'#4e657f','#d3a083',1,False,'#5c4d4b',s(0)*14)
  rounded(d,(675,239,795,296),8,'#23465a',muted)
  d.text((735,266),'PUBLIC LIFE',font=font(14,'Sans-Bold'),fill=acc,anchor='mm')
 elif kind=='regime':
  for j in range(3):
   x=511+j*139; y=98+(j%2)*15
   paper(d,x,y,115,143,'#a98976')
   for k in range(4):
    f=min(1,max(0,(t-j*.65-k*.45-1)/1.05))
    if f:rounded(d,(x+11,y+54+k*14,x+11+max(2,(91-k*5)*f),y+63+k*14),1,'#412b2b')
  paths(d,[(496,279),(946,279)],muted,2)
  d.text((720,304),'INSTITUTIONS UNDER PRESSURE',font=font(16,'Sans-Bold'),fill=acc,anchor='mm')
 elif kind=='nation':
  for j,(x,y) in enumerate([(646,166),(767,166),(705,239)]):
   r=89+6*s(j);d.ellipse((x-r,y-r,x+r,y+r),outline=muted,width=4)
  for j in range(12):
   angle=j*math.tau/12+spin*.25;dot(d,707+159*math.cos(angle),183+119*math.sin(angle),5 if j%2 else 3,acc)
  dot(d,705,184,34,'#39465c');d.text((705,183),'WE?',font=font(17,'Sans-Bold'),fill=acc,anchor='mm')
 # Stable lower left typography leaves room for the app's existing title.
 d.rectangle((45,102,71,105),fill=acc)
 d.text((45,120),f'POLITICAL WORLD   /   {i+1:02d}',font=font(13,'Sans-Bold'),fill=acc)
 d.text((44,153),name,font=font(35 if len(name)>18 else 41,'Serif'),fill='#fff8ec')
 d.text((46,211),head,font=font(19,'Sans-Bold'),fill='#f6f1e7')
 d.text((46,253),sub,font=font(15),fill=acc)
 for j in range(len(scenes)):
  x=46+j*24;rounded(d,(x,304,x+16,307),2,muted)
  if j==i:rounded(d,(x,304,x+max(2,16*t/SEC),307),1,acc)
 f=min(1,t/.38,(SEC-t)/.38)
 if f<1:im=Image.blend(Image.new('RGB',(W,H),'#101724'),im,f)
 return im
backs=[base(rgb(s[3])) for s in scenes]
if '--preview' in sys.argv:
 for i in range(len(scenes)): render(i,4).save('/tmp/pwfilm/frame-%s.png'%i)
else:
 render(0,4).save('study-desk-poster.webp',quality=82)
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{W}x{H}','-framerate',str(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-profile:v','main','-level','3.1','-crf','24','-movflags','+faststart','study-desk-reel-v72.mp4']
 with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
  for i in range(len(scenes)):
   for frame in range(SEC*FPS):p.stdin.write(render(i,frame/FPS).tobytes())
  p.stdin.close()
  if p.wait():sys.exit('Encoding failed')
