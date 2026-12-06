from PIL import Image,ImageDraw,ImageFont
import math,pathlib,subprocess,json
import imageio_ffmpeg
out=pathlib.Path(__file__).resolve().parents[1] / 'public' / 'media';out.mkdir(parents=True,exist_ok=True)
labels=['Research','Data','Identity','Payments','Evidence','Boundaries','OnlyAgents']
sub=['A brief. With evidence.','Sources before stories.','Resolve. Then trust.','A verified receipt.','The books stay open.','Autonomy. Within limits.','Inspect the whole loop.']
colors=[(167,116,236),(78,198,177),(103,150,234),(203,171,100),(161,192,228),(200,132,154),(111,200,192)]
font='C:/Windows/Fonts/consola.ttf'
ff=imageio_ffmpeg.get_ffmpeg_exe()
for idx,title in enumerate(labels):
 for mobile in [False,True]:
  w,h=(360,640) if mobile else (780,440);tag=str(idx)+('-mobile' if mobile else '')
  args=[ff,'-y','-f','rawvideo','-vcodec','rawvideo','-s',f'{w}x{h}','-pix_fmt','rgb24','-r','20','-i','-','-an','-vcodec','libx264','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(out/(tag+'.mp4'))]
  proc=subprocess.Popen(args,stdin=subprocess.PIPE,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  for frame in range(80):
   im=Image.new('RGB',(w,h),(16,19,23));d=ImageDraw.Draw(im);a=frame/80*math.tau;accent=colors[idx]
   for x in range(0,w,40):d.line((x,0,x,h),fill=(29,33,39))
   for y in range(0,h,40):d.line((0,y,w,y),fill=(29,33,39))
   small=ImageFont.truetype(font,11 if mobile else 14);large=ImageFont.truetype(font,36 if mobile else 62)
   d.text((24,24),'ONLYAGENTS / '+f'{idx+1:02d}',font=small,fill=accent)
   cx,cy=(w*.5,h*.49) if mobile else (w*.67,h*.5)
   radius=120 if mobile else 200
   for ring in range(13):
    pts=[]
    tilt=ring/13*math.pi+a*.2
    for step in range(121):
     t=step/120*math.tau
     x=math.cos(t)*radius;y=math.sin(t)*radius*.36
     xx=x*math.cos(tilt)-y*math.sin(tilt);yy=x*math.sin(tilt)+y*math.cos(tilt)
     pts.append((cx+xx,cy+yy))
    color=tuple(int(c*(.3+.65*ring/13)) for c in accent);d.line(pts,fill=color,width=1)
    px,py=pts[(frame+ring*7)%120];d.ellipse((px-2,py-2,px+2,py+2),fill=accent)
   yy=h-160 if mobile else h*.42
   d.text((24,yy),title,font=large,fill=(237,239,240));d.text((24,yy+(55 if mobile else 85)),sub[idx],font=small,fill=(167,177,184))
   d.line((24,h-62,w-24,h-62),fill=(63,70,76));d.text((24,h-45),'CONCEPT VISUAL / TESTNET',font=small,fill=accent)
   if frame==0:im.save(out/(tag+'.webp'),quality=90)
   proc.stdin.write(im.tobytes())
  proc.stdin.close();proc.wait()
  if proc.returncode:raise RuntimeError('encode failed')
  print(tag,flush=True)
Image.open(out/'2-mobile.webp').save(out/'about.webp')
logos=out.parent/'logos';logos.mkdir(exist_ok=True)
for theme in ['light','dark']:
 color='#15262a' if theme=='light' else '#ebf0f2'
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 152 152"><path fill="none" stroke="{color}" stroke-width="5" d="M3 3H149V149H3Z"/><g fill="none" stroke="{color}" stroke-width="7"><ellipse cx="58" cy="76" rx="21" ry="30"/><path d="M85 106L105 46L125 106M92 88H118"/></g></svg>'
 (logos/f'vanlent_logo_square_{theme}_tight.svg').write_text(svg)
(logos/'onlyagents.svg').write_text(svg)
