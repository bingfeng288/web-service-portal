from PIL import Image, ImageDraw, ImageFont
import os

W,H = 1200,630
CREAM=(247,245,240); SURF=(255,255,255); LINE=(233,227,214); INK=(20,23,30); INK2=(58,66,86); MUTED=(124,122,114)
PRIMARY=(47,111,94); ACCENT=(201,123,63)

def load(path,size,indexes=(2,1,0)):
    for i in indexes:
        try:
            return ImageFont.truetype(path,size,index=i)
        except Exception:
            continue
    return ImageFont.load_default()

SANS="/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
SANS_R="/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
SERIF="/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"

f_head=load(SANS,58); f_head2=load(SANS,52)
f_sub=load(SANS_R,25); f_mono=load(SANS_R,27); f_mono2=load(SANS_R,24)
f_latin=load(SERIF,22); f_body=load(SANS_R,21); f_small=load(SANS_R,18)

img=Image.new("RGB",(W,H),CREAM)
d=ImageDraw.Draw(img)

# soft background washes
wash=Image.new("RGBA",(W,H),(0,0,0,0)); wd=ImageDraw.Draw(wash)
wd.ellipse((-220,-260,520,300),fill=(47,111,94,26))
wd.ellipse((820,-300,1440,240),fill=(201,123,63,22))
img=Image.alpha_composite(img.convert("RGBA"),wash).convert("RGB")
d=ImageDraw.Draw(img)

# brand mark (E monogram)
d.rounded_rectangle((72,58,124,110),radius=14,fill=PRIMARY)
for _r in [(82,68,88,100),(82,68,112,74),(82,80,106,86),(82,94,112,100)]:
    d.rounded_rectangle(_r,radius=2,fill=(247,245,240))
d.text((142,58),"艾可建站",font=load(SANS,30),fill=INK)
d.text((143,95),"ECHO · DESIGN · SEO · GEO · BUILD · TEST",font=f_latin,fill=MUTED)

# headline
d.text((72,170),"把网站做扎实，",font=f_head,fill=INK)
d.text((72,248),"让搜索与 AI 都能读懂你",font=f_head2,fill=PRIMARY)

d.text((74,328),"门户网站设计 · SEO / GEO 优化 · 域名注册",font=f_sub,fill=INK2)
d.text((74,362),"网站搭建 · 软件测试 · 交付源码与清单",font=f_sub,fill=INK2)

# divider + contact
d.line([(72,404),(700,404)],fill=LINE,width=2)
d.text((72,420),"电话 / 微信  18336972050",font=f_mono,fill=INK)
d.text((72,458),"邮箱  a736348762@163.com",font=f_mono2,fill=INK2)
d.text((72,504),"工作日 09:00–21:00 响应  ·  中国大陆  ·  交付源码与清单",font=f_small,fill=MUTED)

# right: stylized page card
cx0,cy0,cx1,cy1=790,150,1128,500
d.rounded_rectangle((cx0,cy0,cx1,cy1),radius=18,fill=SURF,outline=LINE,width=2)
d.rounded_rectangle((cx0,cy0,cx1,cy0+46),radius=18,fill=(251,250,247))
d.rectangle((cx0,cy0+28,cx1,cy0+46),fill=(251,250,247))
d.line([(cx0,cy0+46),(cx1,cy0+46)],fill=LINE,width=2)
for i,c in enumerate([(216,110,94),(201,123,63),(47,111,94)]):
    d.ellipse((cx0+22+i*20,cy0+18,cx0+34+i*20,cy0+30),fill=c)
d.rounded_rectangle((cx0+28,cy0+74,cx1-28,cy0+96),radius=8,fill=(47,111,94,40))
d.rounded_rectangle((cx0+28,cy0+74,cx0+190,cy0+96),radius=8,fill=PRIMARY)
for i,(yy,ww) in enumerate([(cy0+120,300),(cy0+150,248),(cy0+180,282),(cy0+210,206)]):
    d.rounded_rectangle((cx0+28,yy,cx0+28+ww,yy+14),radius=6,fill=(233,227,214))
for i in range(4):
    yy=cy0+252+i*34
    d.rounded_rectangle((cx0+28,yy,cx0+28+150,yy+12),radius=5,fill=(239,234,222))
    d.rounded_rectangle((cx0+196,yy,cx1-28,yy+12),radius=5,fill=(245,241,233))
d.rounded_rectangle((cx0+28,cy1-58,cx0+150,cy1-28),radius=11,fill=PRIMARY)

os.makedirs("/workspace/site/src",exist_ok=True)
img.save("/workspace/site/src/og-image.png",optimize=True)
print("og-image.png written",img.size)
