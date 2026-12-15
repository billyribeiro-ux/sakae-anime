from raster import *
pixels([
('Blue hour','A lighthouse cuts through fog at dusk.','Beacon','0e1637 243775 2584ad ed9a74 fff2bb',"""const g=.38-y;
         let light=.38-.15*y+.11*cos(x*4+t);
         if(abs(y-.38)<.016+abs(x)*.08&&x*cos(t)>0)light+=.52*abs(cos(t));
         if(g>0&&abs(x)<.066+g*.06)light=g<.12?.96:.08;
         if(y<-.36+.13*cos(5*x)+.06*sin(13*x))light=.05;
         if(y<-.49)light=.26+.12*sin(54*y+t+sin(x*11))+.5*k*exp(-6*abs(x));"""),
('Phoenix','Feathers of fire spiral up from the ash.','Fury','100f1d 540f35 e32d1d f79720 fffbbd',"""const h=atan2(y,x)+r*3-t;
         const light=(1.27-r)*(.64+.26*sin(h*6)+.16*cos(r*27+t*3))+k*.14;"""),
('Sand sea','Caravans cross a white sun in an endless dune field.','Heat','311524 80243a d45931 f8a746 fff3bd',"""let light=.62-.18*y;
         if(hypot(x+.46+.13*sin(t*.4),y-.44)<.24)light=1;
         for(let j=0;j<4;j++){
           if(y<.08-.21*j+.17*sin(3*x+j*3+t*.4)+.15*k*sin(5*x+j))light=.48-j*.12;
         }
         const u=x+.32*sin(t*.37),z=y+.18;
         const gap=abs(frac((u+.6)*2.5)-.5)*.4;
         if(abs(u)<.6&&((gap<.16&&z<.15-.41*gap&&z>-.04)||(abs(gap-.092)<.021&&z>-.24&&z<0)))light=.02;
         if(y<-.43+.11*sin(x*2+t*.18))light=.04;"""),
('Cathedral','Rain slides down the panes of a midnight arcade.','Rain','0e0d28 332464 6d51a9 31c9cb fee6ab',"""const u=frac(x*1.5)-.5;
         let light=hypot(u,max(0,y-.24))<.42&&y>-.51?.44+.22*y+.11*sin(12*x):.06;
         if(frac(y*2+t*(1+hash(i))+hash(i))<.02+k*.06)light+=.41;"""),
('Gemini','Two satellites trail a ribbon of luminous dust.','Orbit','140f24 42265a b32a7b fe8661 ffee9e',"""const a=.59*cos(t),b=.4*sin(t),q=atan2(y,x);
         const light=.12+.99*exp(-4*min(hypot(x-a,y-b),hypot(x+a,y+b)))+.39*exp(-15*abs(r-.52-.14*sin(2*q+t)))+.35*k*hash(i,j);"""),
('First ferry','A ferry trails its reflection across the inlet.','Wake','071b27 145758 3c9880 efa54c fff491',"""const u=x-.84*sin(t*.58);
         let light=.63-.24*y;
         if(y<-.13)light=.22+.18*cos(43*y+2*x+t)+k*.29*hash(i,j);
         if(abs(u)<.39+y&&y>-.13&&y<.02)light=.07;
         if(abs(u)<.19&&y>.02&&y<.14)light=frac(u*16)>.6?.99:.1;"""),
('Mirage 81','A wireframe track slips beneath the horizon.','Pace','160838 501358 a523ad fe503d ffe28d',"""const h=max(.015,-y-.09);
         let light=.36-.34*y;
         if(hypot(x,y-.2)<.39&&frac(y*27)>.22)light=.96;
         if(y<-.1)light=frac(.68/h+t*2)<.14||frac(x/h+sin(t)*k)<.09?.71:.14;"""),
('Pine line','Firs climb a ridge in the last light.','Dusk','11182c 223d53 5a746b d3724b fdd479',"""let light=.77-.27*y;
         for(let j=0;j<3;j++){
           const q=x*(5+j)+t*(.2+.2*j),h=.34-j*.33+.2*sin(q*.64)+.39*hash(floor(q));
           if(y<h&&abs(frac(q)-.5)<(h-y)*(.6+k))light=.49-.2*j;
         }"""),
('Spin drift','Wind writes across the surface of a crater lake.','Ripple','051531 0e3f78 0986a1 65b3bd fcf8c6',"""const z=hypot(x,y*1.78),a=atan2(y*1.78,x);
         const light=.35+.3*cos(28*z-t*4+sin(6*a+z*4)*k*4)+.25*exp(-6*abs(z-.75));"""),
('Wasp nest','A colony pulses in cells of warm amber.','Swarm','1b1320 612a22 c46126 ffbc32 ffe695',"""const b=floor(y*5),u=x*4+(b%2)*.5,v=frac(y*5)-.5;
         const light=hypot(frac(u)-.5,v)<.42?.5+.34*sin(hash(floor(u),b)*5+t+r*5)+k*.21:.06;"""),
('Flicker','A candle burns low under a brass arch.','Draft','1d0f1e 631942 bd462b feaa34 fff3ab',"""const h=y+.2;
         let light=.11+.5*exp(-3*r);
         if(abs(x)<.158&&h<0)light=.62+.18*cos(9*x);
         if(h>0&&abs(x-h*k*.29*sin(14*h-t*4))<.16-.51*(h-.19)**2)light=1-.43*h;
         if(abs(hypot(x,max(0,y))-.76)<.025)light=.65;"""),
('Signal bay','A digital radio tower transmits across a valley.','Signal','14122a 3f3374 a153a4 f47975 ffeaaa',"""let light=.31-.18*y;
         if(y<-.31+.17*cos(x*3+t*.3))light=.08;
         if(y<.47&&y>-.49&&abs(x)<.09*(.56-y))light=0;
         if(frac(hypot(x,y-.47)*5-t)<.07+k*.12)light+=.45;"""),
('Hive mind','Pixel insects gather around a changing signal.','Pull','0b1928 14384c 0c7763 53b474 e2f07a',"""const a=floor(x*16),b=floor(y*16);
         const light=hash(a,b)<.78*exp(-1.6*abs(r-.54-.26*sin(atan2(y,x)*4+t)))?.66+.29*hash(b,a):.08+k*.16;"""),
('Flurry','Lantern light catches the snow above a pitched roof.','Snow','09132d 294d74 669bb3 f19759 fffae0',"""let light=.21+.25*y;
         if(abs(x)<.52&&y<.33-abs(x)*.82)light=abs(x)<.26&&y<-.22&&y>-.56?.87:.05;
         if(hash(i,floor(j+t*(12+hash(i)*8)))>.993-k*.02)light=1;"""),
('Cinder','A volcano paints the sky in its own colors.','Lava','170d25 510d37 b62839 f26827 ffe583',"""const h=.32-.79*abs(x)+.04*sin(x*26+t);
         let light=.32+.44*exp(-2*hypot(x,y-.4));
         if(y<h)light=.05+.12*hash(i,j);
         if(abs(h-y)<.025+.046*k&&abs(x)<.78)light=.9+.09*cos(x*34+t*4);"""),
('Seahorse','Current twists through a bed of kelp.','Flow','061626 16474c 117465 7ac452 f4e48a',"""const u=x*6+k*sin(6*y+t);
         let light=.36+.31*y;
         if(abs(frac(u)-.5)<.13&&y<hash(floor(u))*1.3-.51)light=.12;
         if(hash(floor(31*x),floor(y*31-t*5))>.993)light=1;"""),
('Inner eye','An iris dilates in electric violet.','Pupil','0c0a29 471877 8d46d7 f47ced fde2c7',"""const a=atan2(y,x),h=hypot(x,1.8*y);
         let light=h<.94?.77:.04;
         if(r<.5)light=.55+.17*sin(a*40+t+8*r)+.09*sin(a*72);
         if(r<.13+.22*k+.04*sin(t))light=0;
         if(hypot(x+.15,y-.19)<.09)light=1;"""),
('Disco ball','A mirror ball scatters the final dance across a room.','Glint','22122c 622253 ac4b74 f89b85 fbfada',"""const z=sqrt(max(0,.55-r*r));
         const a=floor(atan2(x,z)*6+t*2),b=floor(y*9);
         const light=r<.74?(.6+hash(a,b)*.66)*z+.19*cos(a*3+b+t):.06+k*.38*hash(floor(x*5),b);"""),
('Dead calm','A sailboat waits beneath a crescent.','Drift','060c21 22335c 216385 7cb7c8 fef1b4',"""const g=x+.23*sin(t),b=y+.15;
         let light=.35-.12*y;
         if(y<-.15)light=.22+.14*cos(62*y+sin(x*6+t)*k*5);
         if(hypot(x-.41,y-.48)<.21&&hypot(x-.48,y-.52)>.18)light=.98;
         if(b>0&&g<0&&g>-.24+.42*b)light=.79;
         if(b<0&&b>-.12&&abs(g)<.35+b)light=.03;"""),
('Gorge','Water drops through a narrow basalt gorge.','Plunge','03151a 123839 178384 6dc5b7 fff9dc',"""const h=abs(x)-.21-k*.09*cos(y*3);
         const light=h<.12?.66+.24*sin(y*24+t*5+hash(i)*9):.08+.28*hash(floor(x*14),floor(y*3));"""),
('Solar grid','Sunflowers turn their heads in formation.','Turn','1a1725 275144 698037 f1a82a fff2b2',"""const u=x*2.15+sin(t)*k*.34,v=y*2,rho=hypot(frac(u)-.5,frac(v)-.5),a=atan2(frac(v)-.5,frac(u)-.5);
         const light=rho<.21?.2:rho<.36+.08*sin(10*a+t)?.81+.14*cos(4*a):.31+.2*hash(i,j);"""),
('Five past','An express runs beneath suspended cables.','Rail','281a32 5f3756 9b5362 d78d5c ffe0a2',"""const q=x*1.4-t;
         let light=.67-.27*y;
         if(y<.09&&y>-.31&&frac(q)>.04)light=y>-.15&&frac(q*5)>.33?.88:.14;
         if(y<-.31||abs(y-.34-.14*cos(x*4-t))<.014)light=.09+k*.13;"""),
('Sundial','The shadow of a stone crosses an engraved dial.','Hour','291b22 5a3235 ad5740 f59a47 ffe3ab',"""const h=hypot(x,1.36*y),a=atan2(y*1.36,x);
         let light=.13+.38*max(0,1-h);
         if(h<.9)light=h>.68&&cos(a*48)>.6?.91:.66+.12*cos(a+t);
         if(abs(sin(a-t))<.14&&cos(a-t)>0&&h<.49+k*.42)light=.09;"""),
('Elevator','Windows climb the face of a skyscraper.','Speed','111726 1b3250 175b88 e25947 fffa99',"""const u=x*8,v=y*7+t*2;
         const light=abs(x)>.84?.29:frac(u)>.25&&frac(v)>.2?hash(floor(u),floor(v))>.8-k*.32?.89:.35:.08;"""),
('Afterburn','A falling star streaks across the stratosphere.','Tail','171431 3a2a65 9f3e76 ff784c fff7b3',"""const a=.7*cos(.74*t),z=y+.67*x+.03*sin(11*x+t);
         let light=.34-.13*y+.09*cos(x*4+y*3+t);
         if(hash(i,j)>.998)light=.86;
         if(x>a)light+=.8*exp(-abs(z)*13-(x-a)*(3-k*2));
         if(hypot(x-a,z)<.09)light=1;""")
])
