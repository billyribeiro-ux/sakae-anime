from gl import *
def voyage(i,row,group='voyages'):
 title,subject,pal,count,world,layer=row
 frag=world+"""
     for(int i=0;i<N;i++){
       float j=float(i),h=j/NN.,z=fract(h+t*.083);
       float seed=rng(vec2(j,4.));
       vec2 q=p*(.25+2.4*(1.-z));
       LAYER
     }"""
 frag=frag.replace('NN',str(count)).replace('<N;',f'<{count};').replace('LAYER',layer)
 lens(i,0,0,0,0,(title,subject,['Depth','Drift','Focus','Distance','Speed'][i%5],pal,'Stack '+str(count)+' optical planes to create the impression of travel. '+subject+' Stagger recycled layers by fractional depth and use a seeded anchor per plane.',frag,'',lambda s:s.replace('RES/surface','800/surface')),group,[0,7,1,3,6,4,2,8,5,9][i%10])
rows=[
('The crossing','A forest of spectral gates stretches into the valley.','081d22 156653 20bbae fffa85',14,'col=mix(low,dark,smoothstep(-.9,.6,y));col+=high*.24*exp(-r*5.);',"""q.x+=.18*sin(z*5.+t);
       q*=rot(.74*z+.14*sin(t));float g=max(abs(q.x),abs(q.y)*1.27);
       col+=mix(mid,high,z)*exp(-99.*abs(g-.56))*.8*sin(3.14159*z);"""),
('Uplift','Hot air balloons float toward a rising sun.','28162b c14c54 fc9056 ffee9a',19,'col=mix(high,mid,smoothstep(-.6,1.,y));if(length(p-vec2(.2,.31))<.43)col=high;','q=vec2(x+2.8*(seed-.5),y-2.8*z+1.4);q*=.68+h;if(length(q*vec2(1.,.86))<.13)col=mix(dark,low,.5+.44*sin(q.x*92.));if(abs(q.x)<.03&&abs(q.y+.18)<.028)col=dark;'),
('Stellar mail','A convoy races along the galactic equator.','081229 363092 33cdef ff8283',66,'col+=low*.56*exp(-abs(y-x*.52)*3.);if(length(p-vec2(-.19,.26))<.35)col=mix(mid,high,smoothstep(.0,.59,y));','q.y-=.16*sin(t*.65+z*4.)+.46*q.x;q.x+=seed*1.8-.9;col+=mix(mid,high,seed)*exp(-length(q*vec2(.56,2.))*29.)*z;'),
('Whalefall','Blue plankton sink toward a deep thermal vent.','001526 053e5e 0498ae ffc798',32,'col+=low*exp(y-.65);','float g=length(p-vec2(2.4*(seed-.5)+.19*sin(t+4.*h),1.32-2.64*z));col+=mix(mid,high,h)*exp(-82.*abs(g-.113*seed))*sin(3.14*z);'),
('Summit line','Ridgelines stack beneath a narrow strip of fire.','170f21 78243d f66336 ffc868',9,'col=mix(high,mid,smoothstep(.05,1.,y));','float g=.62-1.41*h+.19*sin(4.*x+t*(.17+h)+j)+.14*abs(sin(6.*x+seed*7.));if(y<g)col=mix(low,dark,h)+mid*.23*exp(-9.*(g-y));'),
('Moth light','Wings beat around an amber lamp.','261713 883113 ef7b14 fff9cf',41,'col+=low*exp(-1.7*r)+high*exp(-11.*abs(r-.15));','q-=vec2(cos(t*h+seed*6.),sin(t*seed+7.*h))*(.35+.72*seed);if(abs(q.y-abs(q.x)*.65)<.039-.29*abs(q.x))col=mix(mid,high,seed);'),
('Optic nerve','A glowing iris sends pulses down a bundle of fibers.','21100c 832f28 fe5149 fcf587',27,'vec2 eye=p+vec2(.45,.04);float b=length(eye);float iris=.5+.5*sin(68.*atan(eye.y,eye.x)+sin(t)*b*9.);col+=low*.2*cos(3.*y+t);if(b<.52)col=mix(mid,high,iris*.76+.16*cos(73.*b+t));if(b<.26+.04*sin(t))col=dark;col+=high*exp(-66.*abs(b-.53));if(length(eye-vec2(.17,.14))<.073)col=high;','if(x<0.)continue;float v=y-.3*cos(x*5.+seed+1.26*h+t*.59)-.34*(seed-.5)-.47*x;col+=mix(mid,high,seed)*exp(-170.*abs(v))*(.15+.7*pow(max(.0,sin(4.*x+6.*h-t*3.)),5.));'),
('Phantom train','A bridge of white light extends across a void.','081021 14478c 5bfccf fde497',22,'col+=low*.63*exp(-4.*r);','float g=abs(y+.065-z*-.89);if(abs(x+.24*sin(z*4.+t)*z)<1.14*z)col+=mix(mid,high,z)*exp(-130.*g)*sin(3.14*z);'),
('First orbit','A cascade of tiny worlds tumbles through an orange sky.','2f1222 652948 e96733 ffed88',19,'col=mix(low,mid,.48-.45*y);','q-=vec2(1.9*cos(seed*9.+t*.28),1.4*sin(h*7.+t*.21))*.63;float d=length(q);if(d<.21)col=mix(dark,high,smoothstep(.0,.22,q.y-q.x))*sin(z*2.+.54);'),
('Sound tunnel','A glowing corridor bends with the speed of travel.','1d0a29 562178 ff499d ffc751',23,'col=mix(dark,low,.39*exp(-r));','q-=vec2(.13*cos(t+4.*z),.18*sin(t+3.*z));float g=length(q)+.06*cos(5.*atan(q.y,q.x+.001)+t);col+=mix(mid,high,z)*exp(-88.*abs(g-.43))*z*(1.-z)*3.;'),
('Glass tides','A stack of iridescent waves advances toward shore.','101644 1f459b 53e8cf fcbafb',13,'col+=low*(.58-y*.4);','float d=y+1.13*h-.36-.19*sin(x*4.+t+h*7.)-.17*cos(x*2.-t*.23+h);if(d<.0)col=mix(low,mid,exp(8.*d))*.76+high*.56*exp(88.*d);'),
('Pinhole','A mechanical pupil opens onto a pink sky.','120b1b 643f59 de7358 fbeea7',24,'col=mix(low,high,exp(-2.*r));','q*=rot(3.14*h+t*.53);float g=q.x-.24-.19*cos(t*.71);if(g>.0&&q.y>.0&&q.y<.34)col=mix(dark,mid,q.y*2.1)+high*exp(-130.*g);'),
('Petal express','Falling petals sweep past a train window.','2d111b 842748 ffa5ac fffad8',41,'col=mix(low,dark,y*.5+.56);','q=p-vec2(3.3*(z-.5),.68*sin(seed*7.+z*4.+t*.42));q*=rot(seed+3.*z);if(abs(q.y)<(.044-.019*cos(t+j))-3.2*q.x*q.x)col=mix(mid,high,seed);'),
('Dawn patrol','A column of birds rides the morning thermals.','101a21 27475c f6792a fdc86e',34,'col=mix(high,low,smoothstep(-.83,.94,y));if(length(p-vec2(.15*cos(t),.22))<.27)col=mid;','q=p-vec2(2.8*h-1.4,.49*sin(h*7.+t*.39)+seed*.3);if(abs(q.y-abs(q.x)*(.45+.36*cos(j*6.+t*3.)))<.014-.21*abs(q.x))col=dark;'),
('Overpass','Lanterns pass the window in a tunnel of red steel.','170d10 711b28 ef5132 fffa9d',17,'col+=low*.35;','q*=rot(.24*sin(t*.63));float g=abs(q.x)+abs(q.y);col+=mix(mid,high,step(.62,h))*exp(-110.*abs(g-.67))*(.37+.48*sin(6.*a+t+j));'),
('Red giant','The star loses a layer of gas every winter.','290c19 7e102a e44b1e ffd854',14,'col+=mid*exp(-4.*r);','float g=.47+.07*cos(a*6.+t+seed)+.03*sin(13.*a+7.*z+t);col+=mix(mid,high,h)*exp(-31.*abs(r-g-h*.21))*.37;'),
('Dragonfly','Dragonflies dart across a jade pond.','071d2c 065550 25c8ac f3db76',12,'col+=low*(.74+.15*sin(x*12.+t+2.*sin(y*7.)));','q=p-vec2(.91*cos(seed*8.+t*h),.64*sin(j+t*.64));q*=rot(t*h+j);if(abs(q.x)<.011&&abs(q.y)<.15)col=dark;if(abs(abs(q.y)-.34*abs(q.x))<.031-.15*abs(q.x))col=mix(mid,high,h);'),
('Pastel peaks','Snow clouds rise behind pyramids of pale stone.','25144b 733e8a ff8085 fffadd',9,'col=mix(mid,high,.55+.41*sin(y*6.+t*.21));','float g=x-(seed-.5)*3.+h*.23*sin(t*.42);if(y<.78-h-.97*abs(g))col=mix(low,high,.42+.35*sign(g)-.38*h);'),
('Rail lights','An express races along a mountain pass.','07131c 124569 27bedc ff8b49',31,'col+=low*(.41+.37*cos(5.*x+t*.26));','vec2 c=vec2(.83*sin(5.*z+t*.63)+.21*z*sign(h-.5),.61-1.5*z);col+=mix(mid,high,step(.5,h))*exp(-43.*length(p-c));'),
('Fire dance','Sparks spiral around a spinning Catherine wheel.','1c1014 7f2312 f57128 fffe8f',47,'col+=low*.39*exp(-r);','float g=6.28*h+t+3.*z;q=p-z*vec2(cos(g),sin(g));col+=mix(mid,high,h)*exp(-29.*length(q))*sin(z*3.14159);'),
('Black ice','A pool of silver collects between fractures.','060e16 134459 7096cc eeffba',18,'col=mix(low,dark,smoothstep(.0,.9,r));','q*=rot(h*6.+.21*t);float g=q.y+.09*sin(q.x*9.+j+t*.35)-.63;col+=mix(mid,high,h)*exp(-137.*abs(g))*.7;'),
('Eclipse walk','Discs of copper slide across the sun.','1c0b10 9b3e20 fd7824 fcf890',8,'col=mix(dark,mid,exp(-1.5*r));if(r<.61)col=high;','float g=length(p-vec2(sin(6.*h+t*.33),.66*cos(h*5.+t*.44)));if(g<.12+.2*seed)col=mix(low,dark,h)+mid*exp(-43.*abs(g-.12-.2*seed));'),
('Wayfinder','Arrows mark the last few bends of a polar route.','0c1226 0d478b 19ffee ddfdf4',16,'col+=low*exp(-r*2.);','q=p-vec2(z*.44*sin(t+z*6.),.69-1.6*z);if(abs(q.x)<z*.86&&abs(q.y+.27*abs(q.x))<.033*z)col=mix(mid,high,seed);'),
('Forest floor','Golden spores drift between the trunks.','061c18 125138 89cf55 fff4a5',24,'col=mix(dark,low,.48+.37*cos(12.*x+t*.34));','float g=x-(seed-.5)*3.+.19*sin(t*.28+h)+.07*y;if(abs(g)<.016+.066*h)col*=.53;col+=high*exp(-38.*length(vec2(g+.15,y-2.*z+1.)));'),
('Northern sea','Rays of sunlight fall through the water.','07152b 073f83 11c6db dbf876',24,'col=mix(dark,low,.51+.28*y);','float g=x+(y-.9)*(.94*seed-.51)-seed*2.+1.+.1*sin(t+j);col+=mix(mid,high,h)*exp(-16.*abs(g))*(.14+.14*y);')]
for i,row in enumerate(rows):voyage(i,row)
