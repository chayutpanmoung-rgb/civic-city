(()=>{var Au=0,cc=1,Ru=2;var Mh=1,Il=2,Kn=3,Mi=0,Ie=1,je=2,xi=0,gs=1,hc=2,uc=3,fc=4,Cu=5,Bi=100,Iu=101,Pu=102,Lu=103,Du=104,Uu=200,Nu=201,Fu=202,Ou=203,go=204,vo=205,Bu=206,zu=207,ku=208,Vu=209,Hu=210,Gu=211,Wu=212,Xu=213,qu=214,_o=0,xo=1,yo=2,ys=3,Mo=4,bo=5,So=6,wo=7,bh=0,Yu=1,Zu=2,yi=0,Ju=1,$u=2,Ku=3,ju=4,Qu=5,tf=6,Pl=7,dc="attached",ef="detached",Sh=300,Ms=301,bs=302,Eo=303,To=304,ga=306,sr=1e3,Vi=1001,Ao=1002,on=1003,nf=1004;var gr=1005;var On=1006,Na=1007;var Hi=1008;var ei=1009,wh=1010,Eh=1011,rr=1012,Ll=1013,Gi=1014,Tn=1015,hr=1016,Dl=1017,Ul=1018,Ss=1020,Th=35902,Ah=1021,Rh=1022,vn=1023,Ch=1024,Ih=1025,vs=1026,ws=1027,Nl=1028,Fl=1029,Ph=1030,Ol=1031;var Bl=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Lo=36196,Do=37492,Uo=37496,No=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,Wr=36492,Jo=36494,$o=36495,Lh=36283,Ko=36284,jo=36285,Qo=36286;var Xr=2300,tl=2301,Fa=2302,pc=2400,mc=2401,gc=2402;var sf=3200,rf=3201;var Dh=0,af=1,Fn="",$e="srgb",Ps="srgb-linear",va="linear",fe="srgb";var ts=7680;var vc=519,of=512,lf=513,cf=514,Uh=515,hf=516,uf=517,ff=518,df=519,_c=35044;var xc="300 es",Qn=2e3,qr=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,el=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function pf(i,t){return(i%t+t)%t}function Ba(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],v=n[8],y=s[0],m=s[3],u=s[6],T=s[1],E=s[4],b=s[7],L=s[2],R=s[5],P=s[8];return r[0]=o*y+a*T+l*L,r[3]=o*m+a*E+l*R,r[6]=o*u+a*b+l*P,r[1]=c*y+h*T+f*L,r[4]=c*m+h*E+f*R,r[7]=c*u+h*b+f*P,r[2]=d*y+p*T+v*L,r[5]=d*m+p*E+v*R,r[8]=d*u+p*b+v*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,v=e*f+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new Wt;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=Yr("canvas");return i.style.display="block",i}var yc={};function er(i){i in yc||(yc[i]=!0,console.warn(i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _f(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],Sc=[.3127,.329],wc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Ps]:{primaries:Mc,whitePoint:Sc,transfer:va,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Mc,whitePoint:Sc,transfer:fe,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var es,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=Yr("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xf=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yf=0,Qe=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=On,o=Hi,a=vn,l=ei,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ls(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Sh;Qe.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,L=(u+1)/2,R=(h+d)/4,P=(f+y)/4,B=(v+m)/4;return E>b&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=P/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=B/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=B/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-v)*(m-v)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-v)/T,this.y=(f-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],v=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=y;return}if(f!==y||l!==d||c!==p||h!==v){let m=1-a,u=l*d+c*p+h*v+f*y,T=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let L=Math.sqrt(E),R=Math.atan2(L,u*T);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}let b=a*T;if(l=l*m+d*b,c=c*m+p*b,h=h*m+v*b,f=f*m+y*b,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*p-c*d,t[e+1]=l*v+h*d+c*f-a*p,t[e+2]=c*v+h*p+a*d-l*f,t[e+3]=h*v-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"YXZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"ZXY":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"ZYX":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"YZX":this._x=d*h*f+c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f-d*p*v;break;case"XZY":this._x=d*h*f-c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new z,Tc=new Ye,Bn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),_r.subVectors(this.max,Zs),ns.subVectors(t.a,Zs),is.subVectors(t.b,Zs),ss.subVectors(t.c,Zs),di.subVectors(is,ns),pi.subVectors(ss,is),Pi.subVectors(ns,ss);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return!Ha(e,ns,is,ss,_r)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,ns,is,ss,_r))?!1:(xr.crossVectors(di,pi),e=[xr.x,xr.y,xr.z],Ha(e,ns,is,ss,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new z,new z,new z,new z,new z,new z,new z,new z],Sn=new z,vr=new Bn,ns=new z,is=new z,ss=new z,di=new z,pi=new z,Pi=new z,Zs=new z,_r=new z,xr=new z,Li=new z;function Ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mf=new Bn,Js=new z,Ga=new z,ii=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Ga)),this.expandByPoint(Js.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new z,Wa=new z,yr=new z,mi=new z,Xa=new z,Mr=new z,qa=new z,$r=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=mi.dot(this.direction),l=-mi.dot(yr),c=mi.lengthSq(),h=Math.abs(1-o*o),f,d,p,v;if(h>0)if(f=o*l-a,d=o*a-l,v=r*h,f>=0)if(d>=-v)if(d<=v){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(yr,d),p}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Mr.subVectors(n,t),qa.crossVectors(Xa,Mr);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let l=a*this.direction.dot(Mr.crossVectors(mi,Mr));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,v,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,v,y,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,v,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=v,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,v=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+v*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=v+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,v=c*h,y=c*f;e[0]=d+y*a,e[4]=v*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,v=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,v=a*h,y=a*f;e[0]=l*h,e[4]=v*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=v*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+v,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,p=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=p*f-v,e[2]=v*f-p,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Sf)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),gi.crossVectors(n,sn),gi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),gi.crossVectors(n,sn)),gi.normalize(),br.crossVectors(sn,gi),s[0]=gi.x,s[4]=br.x,s[8]=sn.x,s[1]=gi.y,s[5]=br.y,s[9]=sn.y,s[2]=gi.z,s[6]=br.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],v=n[2],y=n[6],m=n[10],u=n[14],T=n[3],E=n[7],b=n[11],L=n[15],R=s[0],P=s[4],B=s[8],g=s[12],x=s[1],S=s[5],G=s[9],V=s[13],J=s[2],et=s[6],Y=s[10],lt=s[14],q=s[3],Q=s[7],ft=s[11],Mt=s[15];return r[0]=o*R+a*x+l*J+c*q,r[4]=o*P+a*S+l*et+c*Q,r[8]=o*B+a*G+l*Y+c*ft,r[12]=o*g+a*V+l*lt+c*Mt,r[1]=h*R+f*x+d*J+p*q,r[5]=h*P+f*S+d*et+p*Q,r[9]=h*B+f*G+d*Y+p*ft,r[13]=h*g+f*V+d*lt+p*Mt,r[2]=v*R+y*x+m*J+u*q,r[6]=v*P+y*S+m*et+u*Q,r[10]=v*B+y*G+m*Y+u*ft,r[14]=v*g+y*V+m*lt+u*Mt,r[3]=T*R+E*x+b*J+L*q,r[7]=T*P+E*S+b*et+L*Q,r[11]=T*B+E*G+b*Y+L*ft,r[15]=T*g+E*V+b*lt+L*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],v=t[3],y=t[7],m=t[11],u=t[15];return v*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+y*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],v=t[12],y=t[13],m=t[14],u=t[15],T=f*m*c-y*d*c+y*l*p-a*m*p-f*l*u+a*d*u,E=v*d*c-h*m*c-v*l*p+o*m*p+h*l*u-o*d*u,b=h*y*c-v*f*c+v*a*p-o*y*p-h*a*u+o*f*u,L=v*f*l-h*y*l-v*a*d+o*y*d+h*a*m-o*f*m,R=e*T+n*E+s*b+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=T*P,t[1]=(y*d*r-f*m*r-y*s*p+n*m*p+f*s*u-n*d*u)*P,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*u+n*l*u)*P,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*P,t[4]=E*P,t[5]=(h*m*r-v*d*r+v*s*p-e*m*p-h*s*u+e*d*u)*P,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*u-e*l*u)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*P,t[8]=b*P,t[9]=(v*f*r-h*y*r-v*n*p+e*y*p+h*n*u-e*f*u)*P,t[10]=(o*y*r-v*a*r+v*n*c-e*y*c-o*n*u+e*a*u)*P,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*P,t[12]=L*P,t[13]=(h*y*s-v*f*s+v*n*d-e*y*d-h*n*m+e*f*m)*P,t[14]=(v*a*s-o*y*s-v*n*l+e*y*l+o*n*m-e*a*m)*P,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,v=r*f,y=o*h,m=o*f,u=a*f,T=l*c,E=l*h,b=l*f,L=n.x,R=n.y,P=n.z;return s[0]=(1-(y+u))*L,s[1]=(p+b)*L,s[2]=(v-E)*L,s[3]=0,s[4]=(p-b)*R,s[5]=(1-(d+u))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(v+E)*P,s[9]=(m-T)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,h=1/o,f=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(a===Qn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,p=(n+s)*h,v,y;if(a===Qn)v=(o+r)*f,y=-2*f;else if(a===qr)v=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new z,wn=new Yt,bf=new z(0,0,0),Sf=new z(1,1,1),gi=new z,br=new z,sn=new z,Ac=new Yt,Rc=new Ye,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wf=0,Cc=new z,as=new Ye,Zn=new Yt,Sr=new z,$s=new z,Ef=new z,Tf=new Ye,Ic=new z(1,0,0),Pc=new z(0,1,0),Lc=new z(0,0,1),Dc={type:"added"},Af={type:"removed"},os={type:"childadded",child:null},Ya={type:"childremoved",child:null},Ve=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new ln,n=new Ye,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Wt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt($s,Sr,this.up):Zn.lookAt(Sr,$s,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Zn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new z(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new z,Jn=new z,Za=new z,$n=new z,ls=new z,cs=new z,Uc=new z,Ja=new z,$a=new z,Ka=new z,ja=new re,Qa=new re,to=new re,zi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Jn.subVectors(n,e),Za.subVectors(t,e);let o=En.dot(En),a=En.dot(Jn),l=En.dot(Za),c=Jn.dot(Jn),h=Jn.dot(Za),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Jn.subVectors(t,e),En.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),En.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),Ja.subVectors(t,n);let l=ls.dot(Ja),c=cs.dot(Ja);if(l<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);let h=ls.dot($a),f=cs.dot($a);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ls,o);Ka.subVectors(t,r);let p=ls.dot(Ka),v=cs.dot(Ka);if(v>=0&&p<=v)return e.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(cs,a);let m=h*v-p*f;if(m<=0&&f-h>=0&&p-v>=0)return Uc.subVectors(r,s),a=(f-h)/(f-h+(p-v)),e.copy(s).addScaledVector(Uc,a);let u=1/(m+y+d);return o=y*u,a=d*u,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=pf(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return te.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ke(ze.r*255,0,255))*65536+Math.round(Ke(ze.g*255,0,255))*256+Math.round(Ke(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){te.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(wr);let n=Ba(vi.h,wr.h,e),s=Ba(vi.s,wr.s,e),r=Ba(vi.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new kt;kt.NAMES=Fh;var Rf=0,Wi=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ls(),this.name="",this.blending=gs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Si=class extends Wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new z,Er=new ae,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var jr=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cf=0,gn=new Yt,no=new Ve,hs=new z,rn=new Bn,Ks=new Bn,Ce=new z,cn=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(rn.min,Ks.min),rn.expandByPoint(Ce),Ce.addVectors(rn.max,Ks.max),rn.expandByPoint(Ce)):(rn.expandByPoint(Ks.min),rn.expandByPoint(Ks.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),Ce.add(hs)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new z,l[B]=new z;let c=new z,h=new z,f=new z,d=new ae,p=new ae,v=new ae,y=new z,m=new z;function u(B,g,x){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,g),f.fromBufferAttribute(n,x),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,g),v.fromBufferAttribute(r,x),h.sub(c),f.sub(c),p.sub(d),v.sub(d);let S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(y.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(S),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(S),a[B].add(y),a[g].add(y),a[x].add(y),l[B].add(m),l[g].add(m),l[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let B=0,g=T.length;B<g;++B){let x=T[B],S=x.start,G=x.count;for(let V=S,J=S+G;V<J;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let E=new z,b=new z,L=new z,R=new z;function P(B){L.fromBufferAttribute(s,B),R.copy(L);let g=a[B];E.copy(g),E.sub(L.multiplyScalar(L.dot(g))).normalize(),b.crossVectors(R,g);let S=b.dot(l[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,S)}for(let B=0,g=T.length;B<g;++B){let x=T[B],S=x.start,G=x.count;for(let V=S,J=S+G;V<J;V+=3)P(t.getX(V+0)),P(t.getX(V+1)),P(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)d[v++]=c[p++]}return new Se(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new Yt,Di=new $r,Tr=new ii,Fc=new z,Ar=new z,Rr=new z,Cr=new z,io=new z,Ir=new z,Oc=new z,Pr=new z,$t=class extends Ve{constructor(t=new cn,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(io.fromBufferAttribute(f,t),o?Ir.addScaledVector(io,h):Ir.addScaledVector(io.sub(e),h))}e.add(Ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Tr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Tr,Fc)===null||Di.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Nc.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){let m=d[v],u=o[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,L=E;b<L;b+=3){let R=a.getX(b),P=a.getX(b+1),B=a.getX(b+2);s=Lr(this,u,t,n,c,h,f,R,P,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=v,u=y;m<u;m+=3){let T=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=Lr(this,o,t,n,c,h,f,T,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){let m=d[v],u=o[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,L=E;b<L;b+=3){let R=b,P=b+1,B=b+2;s=Lr(this,u,t,n,c,h,f,R,P,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=v,u=y;m<u;m+=3){let T=m,E=m+1,b=m+2;s=Lr(this,o,t,n,c,h,f,T,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function If(i,t,e,n,s,r,o,a){let l;if(t.side===Ie?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Lr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ar),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);let h=If(i,t,e,n,Ar,Rr,Cr,Oc);if(h){let f=new z;zi.getBarycoord(Oc,Ar,Rr,Cr,f),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,f,new ae)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,f,new ae)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};zi.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=f}return h}var An=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function v(y,m,u,T,E,b,L,R,P,B,g){let x=b/P,S=L/B,G=b/2,V=L/2,J=R/2,et=P+1,Y=B+1,lt=0,q=0,Q=new z;for(let ft=0;ft<Y;ft++){let Mt=ft*S-V;for(let Pt=0;Pt<et;Pt++){let Jt=Pt*x-G;Q[y]=Jt*T,Q[m]=Mt*E,Q[u]=J,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[u]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Pt/P),f.push(1-ft/B),lt+=1}}for(let ft=0;ft<B;ft++)for(let Mt=0;Mt<P;Mt++){let Pt=d+Mt+et*ft,Jt=d+Mt+et*(ft+1),K=d+(Mt+1)+et*(ft+1),ot=d+(Mt+1)+et*ft;l.push(Pt,Jt,ot),l.push(Jt,K,ot),q+=6}a.addGroup(p,q,g),p+=q,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Lf={clone:Es,merge:qe},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ta=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new z,Bc=new ae,zc=new ae,ke=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,rl=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new ke(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new ke(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new ke(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new ke(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new ke(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ea=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:xi});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=On),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},so=new z,Nf=new z,Ff=new Wt,jn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ff.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new ii,Dr=new z,ar=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],v=s[9],y=s[10],m=s[11],u=s[12],T=s[13],E=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-p,b-u).normalize(),n[1].setComponents(l+r,d+c,m+p,b+u).normalize(),n[2].setComponents(l+o,d+h,m+v,b+T).normalize(),n[3].setComponents(l-o,d-h,m-v,b-T).normalize(),n[4].setComponents(l-a,d-f,m-y,b-E).normalize(),e===Qn)n[5].setComponents(l+a,d+f,m+y,b+E).normalize();else if(e===qr)n[5].setComponents(a,f,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<f.length;p++){let v=f[d],y=f[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ts=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],v=[],y=[],m=[];for(let u=0;u<h;u++){let T=u*d-o;for(let E=0;E<c;E++){let b=E*f-r;v.push(b,-T,0),y.push(0,0,1),m.push(E/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let E=T+c*u,b=T+c*(u+1),L=T+1+c*(u+1),R=T+1+c*u;p.push(E,b,R),p.push(b,L,R)}this.setIndex(p),this.setAttribute("position",new De(v,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,od=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ed=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Id=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ld=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Od=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$p=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Hf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:$f,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:ed,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:ad,common:od,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ud,emissivemap_fragment:fd,emissivemap_pars_fragment:dd,colorspace_fragment:pd,colorspace_pars_fragment:md,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:_d,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Id,envmap_vertex:yd,fog_vertex:Md,fog_pars_vertex:bd,fog_fragment:Sd,fog_pars_fragment:wd,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Td,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:Rd,lights_pars_begin:Cd,lights_toon_fragment:Pd,lights_toon_pars_fragment:Ld,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Nd,lights_physical_pars_fragment:Fd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:zd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Hd,logdepthbuf_vertex:Gd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:Jd,morphinstance_vertex:$d,morphcolor_vertex:Kd,morphnormal_vertex:jd,morphtarget_pars_vertex:Qd,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:fp,premultiplied_alpha_fragment:dp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:Sp,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Ip,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:Op,background_frag:Bp,backgroundCube_vert:zp,backgroundCube_frag:kp,cube_vert:Vp,cube_frag:Hp,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:$p,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Qp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:fm,shadow_vert:dm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},mt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Nn={basic:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new kt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new kt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:qe([mt.points,mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:qe([mt.common,mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:qe([mt.sprite,mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:qe([mt.common,mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:qe([mt.lights,mt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Nn.physical={uniforms:qe([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ur={r:0,b:0,g:0},Ni=new ln,vm=new Yt;function _m(i,t,e,n,s,r,o){let a=new kt(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function v(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?e:t).get(E)),E}function y(T){let E=!1,b=v(T);b===null?u(a,l):b&&b.isColor&&(u(b,1),E=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,E){let b=v(E);b&&(b.isCubeTexture||b.mapping===ga)?(h===void 0&&(h=new $t(new An(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Es(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(E.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(Ni)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==fe,(f!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new $t(new Ts(2,2),new _n({name:"BackgroundMaterial",uniforms:Es(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=te.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,E){T.getRGB(Ur,Oh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),l=E,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:y,addToRenderList:m}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,S,G,V,J){let et=!1,Y=f(V,G,S);r!==Y&&(r=Y,c(r.object)),et=p(x,V,G,J),et&&v(x,V,G,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,b(x,S,G,V),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,S,G){let V=G.wireframe===!0,J=n[x.id];J===void 0&&(J={},n[x.id]=J);let et=J[S.id];et===void 0&&(et={},J[S.id]=et);let Y=et[V];return Y===void 0&&(Y=d(l()),et[V]=Y),Y}function d(x){let S=[],G=[],V=[];for(let J=0;J<e;J++)S[J]=0,G[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:G,attributeDivisors:V,object:x,attributes:{},index:null}}function p(x,S,G,V){let J=r.attributes,et=S.attributes,Y=0,lt=G.getAttributes();for(let q in lt)if(lt[q].location>=0){let ft=J[q],Mt=et[q];if(Mt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(Mt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(Mt=x.instanceColor)),ft===void 0||ft.attribute!==Mt||Mt&&ft.data!==Mt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function v(x,S,G,V){let J={},et=S.attributes,Y=0,lt=G.getAttributes();for(let q in lt)if(lt[q].location>=0){let ft=et[q];ft===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));let Mt={};Mt.attribute=ft,ft&&ft.data&&(Mt.data=ft.data),J[q]=Mt,Y++}r.attributes=J,r.attributesNum=Y,r.index=V}function y(){let x=r.newAttributes;for(let S=0,G=x.length;S<G;S++)x[S]=0}function m(x){u(x,0)}function u(x,S){let G=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;G[x]=1,V[x]===0&&(i.enableVertexAttribArray(x),V[x]=1),J[x]!==S&&(i.vertexAttribDivisor(x,S),J[x]=S)}function T(){let x=r.newAttributes,S=r.enabledAttributes;for(let G=0,V=S.length;G<V;G++)S[G]!==x[G]&&(i.disableVertexAttribArray(G),S[G]=0)}function E(x,S,G,V,J,et,Y){Y===!0?i.vertexAttribIPointer(x,S,G,J,et):i.vertexAttribPointer(x,S,G,V,J,et)}function b(x,S,G,V){y();let J=V.attributes,et=G.getAttributes(),Y=S.defaultAttributeValues;for(let lt in et){let q=et[lt];if(q.location>=0){let Q=J[lt];if(Q===void 0&&(lt==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),lt==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let ft=Q.normalized,Mt=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let Jt=Pt.buffer,K=Pt.type,ot=Pt.bytesPerElement,ct=K===i.INT||K===i.UNSIGNED_INT||Q.gpuType===Ll;if(Q.isInterleavedBufferAttribute){let dt=Q.data,gt=dt.stride,Ft=Q.offset;if(dt.isInstancedInterleavedBuffer){for(let zt=0;zt<q.locationSize;zt++)u(q.location+zt,dt.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let zt=0;zt<q.locationSize;zt++)E(q.location+zt,Mt/q.locationSize,K,ft,gt*ot,(Ft+Mt/q.locationSize*zt)*ot,ct)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)u(q.location+dt,Q.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<q.locationSize;dt++)m(q.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let dt=0;dt<q.locationSize;dt++)E(q.location+dt,Mt/q.locationSize,K,ft,Mt*ot,Mt/q.locationSize*dt*ot,ct)}}else if(Y!==void 0){let ft=Y[lt];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}T()}function L(){B();for(let x in n){let S=n[x];for(let G in S){let V=S[G];for(let J in V)h(V[J].object),delete V[J];delete S[G]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;let S=n[x.id];for(let G in S){let V=S[G];for(let J in V)h(V[J].object),delete V[J];delete S[G]}delete n[x.id]}function P(x){for(let S in n){let G=n[S];if(G[x.id]===void 0)continue;let V=G[x.id];for(let J in V)h(V[J].object),delete V[J];delete G[x.id]}}function B(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:g,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function ym(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let v=0;for(let y=0;y<f;y++)v+=h[y]*d[y];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let B=P===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ei&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Tn&&!B)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:L,maxSamples:R}}function bm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,E=T*4,b=u.clippingState||null;l.value=b,b=h(v,d,E,p);for(let L=0;L!==E;++L)b[L]=e[L];u.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,v){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,v!==!0||m===null){let u=p+y*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,b=p;E!==y;++E,b+=4)o.copy(f[E]).applyMatrix4(T,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Sm(i){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=Ms:a===To&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===To)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new al(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var na=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,kc=[.125,.215,.35,.446,.526,.582],ki=20,ro=new na,Vc=new kt,ao=null,oo=0,lo=0,co=!1,Oi=(1+Math.sqrt(5))/2,ds=1/Oi,Hc=[new z(-Oi,ds,0),new z(Oi,ds,0),new z(-ds,0,Oi),new z(ds,0,Oi),new z(0,Oi,-ds),new z(0,Oi,ds),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:hr,format:vn,colorSpace:Ps,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Em(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,s){let a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Vc),h.toneMapping=yi,h.autoClear=!1;let p=new Si({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),v=new $t(new An,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Vc),y=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let E=this._cubeSize;Nr(s,T*E,u>2?E:0,E,E),h.setRenderTarget(s),y&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hc[(s-r-1)%Hc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new $t(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),y=r/v,m=isFinite(r)?1+Math.floor(h*y):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let u=[],T=0;for(let P=0;P<ki;++P){let B=P/y,g=Math.exp(-B*B/2);u.push(g),P===0?T+=g:P<m&&(T+=2*g)}for(let P=0;P<u.length;P++)u[P]=u[P]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=v,d.mipInt.value=E-n;let b=this._sizeLods[s],L=3*b*(s>E-ms?s-E+ms:0),R=4*(this._cubeSize-b);Nr(e,L,R,3*b,2*b),l.setRenderTarget(e),l.render(f,ro)}};function wm(i){let t=[],e=[],n=[],s=i,r=i-ms+1+kc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ms?l=kc[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,v=6,y=3,m=2,u=1,T=new Float32Array(y*v*p),E=new Float32Array(m*v*p),b=new Float32Array(u*v*p);for(let R=0;R<p;R++){let P=R%3*2/3-1,B=R>2?0:-1,g=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];T.set(g,y*v*R),E.set(d,m*v*R);let x=[R,R,R,R,R,R];b.set(x,u*v*R)}let L=new cn;L.setAttribute("position",new Se(T,y)),L.setAttribute("uv",new Se(E,m)),L.setAttribute("faceIndex",new Se(b,u)),t.push(L),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){let n=new Float32Array(ki),s=new z(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Wc(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Xc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Eo||l===To,h=l===Ms||l===bs;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new As(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new As(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Am(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rm(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let v in p){let y=p[v];for(let m=0,u=y.length;m<u;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,v=f.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let E=0,b=T.length;E<b;E+=3){let L=T[E+0],R=T[E+1],P=T[E+2];d.push(L,R,R,P,P,L)}}else if(v!==void 0){let T=v.array;y=v.version;for(let E=0,b=T.length/3-1;E<b;E+=3){let L=E+0,R=E+1,P=E+2;d.push(L,R,R,P,P,L)}}else return;let m=new(Nh(d)?Qr:jr)(d,1);m.version=y;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Cm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,d*o,v),e.update(p,n,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];e.update(m,n,1)}function f(d,p,v,y){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,v);let u=0;for(let T=0;T<v;T++)u+=p[T]*y[T];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){let n=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let g=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),y===!0&&(E=3);let b=a.attributes.position.count*E,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*L*4*f),P=new Jr(R,b,L,f);P.type=Tn,P.needsUpdate=!0;let B=E*4;for(let x=0;x<f;x++){let S=m[x],G=u[x],V=T[x],J=b*L*4*x;for(let et=0;et<S.count;et++){let Y=et*B;p===!0&&(s.fromBufferAttribute(S,et),R[J+Y+0]=s.x,R[J+Y+1]=s.y,R[J+Y+2]=s.z,R[J+Y+3]=0),v===!0&&(s.fromBufferAttribute(G,et),R[J+Y+4]=s.x,R[J+Y+5]=s.y,R[J+Y+6]=s.z,R[J+Y+7]=0),y===!0&&(s.fromBufferAttribute(V,et),R[J+Y+8]=s.x,R[J+Y+9]=s.y,R[J+Y+10]=s.z,R[J+Y+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new ae(b,L)},n.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ia=class extends Qe{constructor(t,e,n,s,r,o,a,l,c,h=vs){if(h!==vs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Gi),n===void 0&&h===ws&&(n=Ss),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zh=new Qe,qc=new ia(1,1),kh=new Jr,Vh=new sl,Hh=new ea,Yc=[],Zc=[],Jc=new Float32Array(16),$c=new Float32Array(9),Kc=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Re(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),Re(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Re(e,n)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=Uh,r=qc):r=zh,e.setTexture2D(t||r,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Km}}function Qm(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ag(i,t){i.uniform1iv(this.addr,t)}function og(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function ug(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zh,r[o])}function mg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vh,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hh,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kh,r[o])}function _g(i){switch(i){case 5126:return Qm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ho=/(\w+)(\])?(\[|\.)?/g;function jc(i,t){i.seq.push(t),i.map[t.id]=t}function xg(i,t,e){let n=i.name,s=n.length;for(ho.lastIndex=0;;){let r=ho.exec(n),o=ho.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jc(e,c===void 0?new ol(a,i,t):new ll(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new cl(a),jc(e,f)),e=f}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yg=37297,Mg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var th=new Wt;function Sg(i){te._getMatrix(th,te.workingColorSpace,i);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bg(i.getShaderSource(t),o)}else return s}function wg(i,t){let e=Sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,t){let e;switch(t){case Ju:e="Linear";break;case $u:e="Reinhard";break;case Ku:e="Cineon";break;case ju:e="ACESFilmic";break;case tf:e="AgX";break;case Pl:e="Neutral";break;case Qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fr=new z;function Tg(){te.getLuminanceCoefficients(Fr);let i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Ig,Lg)}var Pg=new Map;function Lg(i,t){let e=qt[t];if(e===void 0){let n=Pg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(Dg,Ug)}function Ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ng(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function zg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ng(e),c=Fg(e),h=Og(e),f=Bg(e),d=zg(e),p=Ag(e),v=Rg(r),y=s.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),u.length>0&&(u+=`
`)):(m=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),u=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?qt.tonemapping_pars_fragment:"",e.toneMapping!==yi?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=hl(o),o=nh(o,e),o=ih(o,e),a=hl(a),a=nh(a,e),a=ih(a,e),o=sh(o),a=sh(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=T+m+o,b=T+u+a,L=Qc(s,s.VERTEX_SHADER,E),R=Qc(s,s.FRAGMENT_SHADER,b);s.attachShader(y,L),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(S){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),V=s.getShaderInfoLog(L).trim(),J=s.getShaderInfoLog(R).trim(),et=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,R);else{let lt=eh(s,L,"vertex"),q=eh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+lt+`
`+q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||J==="")&&(Y=!1);Y&&(S.diagnostics={runnable:et,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:J,prefix:u}})}s.deleteShader(L),s.deleteShader(R),B=new xs(s,y),g=Cg(s,y)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let g;this.getAttributes=function(){return g===void 0&&P(this),g};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,yg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=R,this}var Vg=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Hg(i,t,e,n,s,r,o){let a=new Kr,l=new ul,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,x,S,G,V){let J=G.fog,et=V.geometry,Y=g.isMeshStandardMaterial?G.environment:null,lt=(g.isMeshStandardMaterial?e:t).get(g.envMap||Y),q=lt&&lt.mapping===ga?lt.image.height:null,Q=v[g.type];g.precision!==null&&(p=s.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));let ft=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Mt=ft!==void 0?ft.length:0,Pt=0;et.morphAttributes.position!==void 0&&(Pt=1),et.morphAttributes.normal!==void 0&&(Pt=2),et.morphAttributes.color!==void 0&&(Pt=3);let Jt,K,ot,ct;if(Q){let I=Nn[Q];Jt=I.vertexShader,K=I.fragmentShader}else Jt=g.vertexShader,K=g.fragmentShader,l.update(g),ot=l.getVertexShaderID(g),ct=l.getFragmentShaderID(g);let dt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=V.isInstancedMesh===!0,zt=V.isBatchedMesh===!0,ie=!!g.map,Vt=!!g.matcap,le=!!lt,F=!!g.aoMap,Xe=!!g.lightMap,Kt=!!g.bumpMap,jt=!!g.normalMap,Nt=!!g.displacementMap,de=!!g.emissiveMap,Ut=!!g.metalnessMap,w=!!g.roughnessMap,_=g.anisotropy>0,H=g.clearcoat>0,tt=g.dispersion>0,rt=g.iridescence>0,j=g.sheen>0,At=g.transmission>0,vt=_&&!!g.anisotropyMap,St=H&&!!g.clearcoatMap,Zt=H&&!!g.clearcoatNormalMap,ht=H&&!!g.clearcoatRoughnessMap,yt=rt&&!!g.iridescenceMap,Lt=rt&&!!g.iridescenceThicknessMap,Ot=j&&!!g.sheenColorMap,wt=j&&!!g.sheenRoughnessMap,Qt=!!g.specularMap,Gt=!!g.specularColorMap,ue=!!g.specularIntensityMap,D=At&&!!g.transmissionMap,ut=At&&!!g.thicknessMap,Z=!!g.gradientMap,nt=!!g.alphaMap,_t=g.alphaTest>0,xt=!!g.alphaHash,Ht=!!g.extensions,A=yi;g.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(A=i.toneMapping);let C={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Jt,fragmentShader:K,defines:g.defines,customVertexShaderID:ot,customFragmentShaderID:ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:zt,batchingColor:zt&&V._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&V.instanceColor!==null,instancingMorph:Ft&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ps,alphaToCoverage:!!g.alphaToCoverage,map:ie,matcap:Vt,envMap:le,envMapMode:le&&lt.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:Xe,bumpMap:Kt,normalMap:jt,displacementMap:d&&Nt,emissiveMap:de,normalMapObjectSpace:jt&&g.normalMapType===af,normalMapTangentSpace:jt&&g.normalMapType===Dh,metalnessMap:Ut,roughnessMap:w,anisotropy:_,anisotropyMap:vt,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ht,dispersion:tt,iridescence:rt,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:j,sheenColorMap:Ot,sheenRoughnessMap:wt,specularMap:Qt,specularColorMap:Gt,specularIntensityMap:ue,transmission:At,transmissionMap:D,thicknessMap:ut,gradientMap:Z,opaque:g.transparent===!1&&g.blending===gs&&g.alphaToCoverage===!1,alphaMap:nt,alphaTest:_t,alphaHash:xt,combine:g.combine,mapUv:ie&&y(g.map.channel),aoMapUv:F&&y(g.aoMap.channel),lightMapUv:Xe&&y(g.lightMap.channel),bumpMapUv:Kt&&y(g.bumpMap.channel),normalMapUv:jt&&y(g.normalMap.channel),displacementMapUv:Nt&&y(g.displacementMap.channel),emissiveMapUv:de&&y(g.emissiveMap.channel),metalnessMapUv:Ut&&y(g.metalnessMap.channel),roughnessMapUv:w&&y(g.roughnessMap.channel),anisotropyMapUv:vt&&y(g.anisotropyMap.channel),clearcoatMapUv:St&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:wt&&y(g.sheenRoughnessMap.channel),specularMapUv:Qt&&y(g.specularMap.channel),specularColorMapUv:Gt&&y(g.specularColorMap.channel),specularIntensityMapUv:ue&&y(g.specularIntensityMap.channel),transmissionMapUv:D&&y(g.transmissionMap.channel),thicknessMapUv:ut&&y(g.thicknessMap.channel),alphaMapUv:nt&&y(g.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(jt||_),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!et.attributes.uv&&(ie||nt),fog:!!J,useFog:g.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:gt,skinning:V.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Pt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:A,decodeVideoTexture:ie&&g.map.isVideoTexture===!0&&te.getTransfer(g.map.colorSpace)===fe,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&te.getTransfer(g.emissiveMap.colorSpace)===fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===je,flipSided:g.side===Ie,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return C.vertexUv1s=c.has(1),C.vertexUv2s=c.has(2),C.vertexUv3s=c.has(3),c.clear(),C}function u(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let S in g.defines)x.push(S),x.push(g.defines[S]);return g.isRawShaderMaterial===!1&&(T(x,g),E(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function T(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function E(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function b(g){let x=v[g.type],S;if(x){let G=Nn[x];S=Lf.clone(G.uniforms)}else S=g.uniforms;return S}function L(g,x){let S;for(let G=0,V=h.length;G<V;G++){let J=h[G];if(J.cacheKey===x){S=J,++S.usedTimes;break}}return S===void 0&&(S=new kg(i,x,g,r),h.push(S)),S}function R(g){if(--g.usedTimes===0){let x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),g.destroy()}}function P(g){l.remove(g)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:L,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:B}}function Gg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,v,y,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:y,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=y,u.group=m),t++,u}function a(f,d,p,v,y,m){let u=o(f,d,p,v,y,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,v,y,m){let u=o(f,d,p,v,y,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||Wg),n.length>1&&n.sort(d||ah),s.length>1&&s.sort(d||ah)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new oh,i.set(n,[o])):s>=r.length?(o=new oh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $g(i){let t=new qg,e=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Yt,o=new Yt;function a(c){let h=0,f=0,d=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let p=0,v=0,y=0,m=0,u=0,T=0,E=0,b=0,L=0,R=0,P=0;c.sort(Jg);for(let g=0,x=c.length;g<x;g++){let S=c[g],G=S.color,V=S.intensity,J=S.distance,et=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=G.r*V,f+=G.g*V,d+=G.b*V;else if(S.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(S.sh.coefficients[Y],V);P++}else if(S.isDirectionalLight){let Y=t.get(S);if(Y.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let lt=S.shadow,q=e.get(S);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=S.shadow.matrix,T++}n.directional[p]=Y,p++}else if(S.isSpotLight){let Y=t.get(S);Y.position.setFromMatrixPosition(S.matrixWorld),Y.color.copy(G).multiplyScalar(V),Y.distance=J,Y.coneCos=Math.cos(S.angle),Y.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),Y.decay=S.decay,n.spot[y]=Y;let lt=S.shadow;if(S.map&&(n.spotLightMap[L]=S.map,L++,lt.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[y]=lt.matrix,S.castShadow){let q=e.get(S);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=et,b++}y++}else if(S.isRectAreaLight){let Y=t.get(S);Y.color.copy(G).multiplyScalar(V),Y.halfWidth.set(S.width*.5,0,0),Y.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=Y,m++}else if(S.isPointLight){let Y=t.get(S);if(Y.color.copy(S.color).multiplyScalar(S.intensity),Y.distance=S.distance,Y.decay=S.decay,S.castShadow){let lt=S.shadow,q=e.get(S);q.shadowIntensity=lt.intensity,q.shadowBias=lt.bias,q.shadowNormalBias=lt.normalBias,q.shadowRadius=lt.radius,q.shadowMapSize=lt.mapSize,q.shadowCameraNear=lt.camera.near,q.shadowCameraFar=lt.camera.far,n.pointShadow[v]=q,n.pointShadowMap[v]=et,n.pointShadowMatrix[v]=S.shadow.matrix,E++}n.point[v]=Y,v++}else if(S.isHemisphereLight){let Y=t.get(S);Y.skyColor.copy(S.color).multiplyScalar(V),Y.groundColor.copy(S.groundColor).multiplyScalar(V),n.hemi[u]=Y,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==p||B.pointLength!==v||B.spotLength!==y||B.rectAreaLength!==m||B.hemiLength!==u||B.numDirectionalShadows!==T||B.numPointShadows!==E||B.numSpotShadows!==b||B.numSpotMaps!==L||B.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,B.directionalLength=p,B.pointLength=v,B.spotLength=y,B.rectAreaLength=m,B.hemiLength=u,B.numDirectionalShadows=T,B.numPointShadows=E,B.numSpotShadows=b,B.numSpotMaps=L,B.numLightProbes=P,n.version=Zg++)}function l(c,h){let f=0,d=0,p=0,v=0,y=0,m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let E=c[u];if(E.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(E.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function lh(i){let t=new $g(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lh(i),t.set(s,[a])):r>=o.length?(a=new lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dl=class extends Wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function t0(i,t,e){let n=new ar,s=new ae,r=new ae,o=new re,a=new dl({depthPacking:rf}),l=new pl,c={},h=e.maxTextureSize,f={[Mi]:Ie,[Ie]:Mi,[je]:je},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:jg,fragmentShader:Qg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new cn;v.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $t(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let u=this.type;this.render=function(R,P,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let g=i.getRenderTarget(),x=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),G=i.state;G.setBlending(xi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=u!==Kn&&this.type===Kn,J=u===Kn&&this.type!==Kn;for(let et=0,Y=R.length;et<Y;et++){let lt=R[et],q=lt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Q=q.getFrameExtents();if(s.multiply(Q),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,q.mapSize.y=r.y)),q.map===null||V===!0||J===!0){let Mt=this.type!==Kn?{minFilter:on,magFilter:on}:{};q.map!==null&&q.map.dispose(),q.map=new ni(s.x,s.y,Mt),q.map.texture.name=lt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ft=q.getViewportCount();for(let Mt=0;Mt<ft;Mt++){let Pt=q.getViewport(Mt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),G.viewport(o),q.updateMatrices(lt,Mt),n=q.getFrustum(),b(P,B,q.camera,lt,this.type)}q.isPointLightShadow!==!0&&this.type===Kn&&T(q,B),q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(g,x,S)};function T(R,P){let B=t.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,B,d,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,B,p,y,null)}function E(R,P,B,g){let x=null,S=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)x=S;else if(x=B.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let G=x.uuid,V=P.uuid,J=c[G];J===void 0&&(J={},c[G]=J);let et=J[V];et===void 0&&(et=x.clone(),J[V]=et,P.addEventListener("dispose",L)),x=et}if(x.visible=P.visible,x.wireframe=P.wireframe,g===Kn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:f[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let G=i.properties.get(x);G.light=B}return x}function b(R,P,B,g,x){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let V=t.update(R),J=R.material;if(Array.isArray(J)){let et=V.groups;for(let Y=0,lt=et.length;Y<lt;Y++){let q=et[Y],Q=J[q.materialIndex];if(Q&&Q.visible){let ft=E(R,Q,g,x);R.onBeforeShadow(i,R,P,B,V,ft,q),i.renderBufferDirect(B,null,V,ft,R,q),R.onAfterShadow(i,R,P,B,V,ft,q)}}}else if(J.visible){let et=E(R,J,g,x);R.onBeforeShadow(i,R,P,B,V,et,null),i.renderBufferDirect(B,null,V,et,R,null),R.onAfterShadow(i,R,P,B,V,et,null)}}let G=R.children;for(let V=0,J=G.length;V<J;V++)b(G[V],P,B,g,x)}function L(R){R.target.removeEventListener("dispose",L);for(let B in c){let g=c[B],x=R.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var e0={[_o]:xo,[yo]:So,[Mo]:wo,[ys]:bo,[xo]:_o,[So]:yo,[wo]:Mo,[bo]:ys};function n0(i,t){function e(){let D=!1,ut=new re,Z=null,nt=new re(0,0,0,0);return{setMask:function(_t){Z!==_t&&!D&&(i.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){D=_t},setClear:function(_t,xt,Ht,A,C){C===!0&&(_t*=A,xt*=A,Ht*=A),ut.set(_t,xt,Ht,A),nt.equals(ut)===!1&&(i.clearColor(_t,xt,Ht,A),nt.copy(ut))},reset:function(){D=!1,Z=null,nt.set(-1,0,0,0)}}}function n(){let D=!1,ut=!1,Z=null,nt=null,_t=null;return{setReversed:function(xt){if(ut!==xt){let Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let A=_t;_t=null,this.setClear(A)}ut=xt},getReversed:function(){return ut},setTest:function(xt){xt?dt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!D&&(i.depthMask(xt),Z=xt)},setFunc:function(xt){if(ut&&(xt=e0[xt]),nt!==xt){switch(xt){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=xt}},setLocked:function(xt){D=xt},setClear:function(xt){_t!==xt&&(ut&&(xt=1-xt),i.clearDepth(xt),_t=xt)},reset:function(){D=!1,Z=null,nt=null,_t=null,ut=!1}}}function s(){let D=!1,ut=null,Z=null,nt=null,_t=null,xt=null,Ht=null,A=null,C=null;return{setTest:function(I){D||(I?dt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(I){ut!==I&&!D&&(i.stencilMask(I),ut=I)},setFunc:function(I,O,X){(Z!==I||nt!==O||_t!==X)&&(i.stencilFunc(I,O,X),Z=I,nt=O,_t=X)},setOp:function(I,O,X){(xt!==I||Ht!==O||A!==X)&&(i.stencilOp(I,O,X),xt=I,Ht=O,A=X)},setLocked:function(I){D=I},setClear:function(I){C!==I&&(i.clearStencil(I),C=I)},reset:function(){D=!1,ut=null,Z=null,nt=null,_t=null,xt=null,Ht=null,A=null,C=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],v=null,y=!1,m=null,u=null,T=null,E=null,b=null,L=null,R=null,P=new kt(0,0,0),B=0,g=!1,x=null,S=null,G=null,V=null,J=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,lt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=lt>=1):q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=lt>=2);let Q=null,ft={},Mt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Jt=new re().fromArray(Mt),K=new re().fromArray(Pt);function ot(D,ut,Z,nt){let _t=new Uint8Array(4),xt=i.createTexture();i.bindTexture(D,xt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Z;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ut+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return xt}let ct={};ct[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(ys),Kt(!1),jt(cc),dt(i.CULL_FACE),F(xi);function dt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function gt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,ut){return f[D]!==ut?(i.bindFramebuffer(D,ut),f[D]=ut,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function zt(D,ut){let Z=p,nt=!1;if(D){Z=d.get(ut),Z===void 0&&(Z=[],d.set(ut,Z));let _t=D.textures;if(Z.length!==_t.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ht=_t.length;xt<Ht;xt++)Z[xt]=i.COLOR_ATTACHMENT0+xt;Z.length=_t.length,nt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Z)}function ie(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Vt={[Bi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Vt[Lu]=i.MIN,Vt[Du]=i.MAX;let le={[Uu]:i.ZERO,[Nu]:i.ONE,[Fu]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function F(D,ut,Z,nt,_t,xt,Ht,A,C,I){if(D===xi){y===!0&&(gt(i.BLEND),y=!1);return}if(y===!1&&(dt(i.BLEND),y=!0),D!==Cu){if(D!==m||I!==g){if((u!==Bi||b!==Bi)&&(i.blendEquation(i.FUNC_ADD),u=Bi,b=Bi),I)switch(D){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,E=null,L=null,R=null,P.set(0,0,0),B=0,m=D,g=I}return}_t=_t||ut,xt=xt||Z,Ht=Ht||nt,(ut!==u||_t!==b)&&(i.blendEquationSeparate(Vt[ut],Vt[_t]),u=ut,b=_t),(Z!==T||nt!==E||xt!==L||Ht!==R)&&(i.blendFuncSeparate(le[Z],le[nt],le[xt],le[Ht]),T=Z,E=nt,L=xt,R=Ht),(A.equals(P)===!1||C!==B)&&(i.blendColor(A.r,A.g,A.b,C),P.copy(A),B=C),m=D,g=!1}function Xe(D,ut){D.side===je?gt(i.CULL_FACE):dt(i.CULL_FACE);let Z=D.side===Ie;ut&&(Z=!Z),Kt(Z),D.blending===gs&&D.transparent===!1?F(xi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let nt=D.stencilWrite;a.setTest(nt),nt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(D){x!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),x=D)}function jt(D){D!==Au?(dt(i.CULL_FACE),D!==S&&(D===cc?i.cullFace(i.BACK):D===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),S=D}function Nt(D){D!==G&&(Y&&i.lineWidth(D),G=D)}function de(D,ut,Z){D?(dt(i.POLYGON_OFFSET_FILL),(V!==ut||J!==Z)&&(i.polygonOffset(ut,Z),V=ut,J=Z)):gt(i.POLYGON_OFFSET_FILL)}function Ut(D){D?dt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+et-1),Q!==D&&(i.activeTexture(D),Q=D)}function _(D,ut,Z){Z===void 0&&(Q===null?Z=i.TEXTURE0+et-1:Z=Q);let nt=ft[Z];nt===void 0&&(nt={type:void 0,texture:void 0},ft[Z]=nt),(nt.type!==D||nt.texture!==ut)&&(Q!==Z&&(i.activeTexture(Z),Q=Z),i.bindTexture(D,ut||ct[D]),nt.type=D,nt.texture=ut)}function H(){let D=ft[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(D){Jt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Jt.copy(D))}function wt(D){K.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function Qt(D,ut){let Z=c.get(ut);Z===void 0&&(Z=new WeakMap,c.set(ut,Z));let nt=Z.get(D);nt===void 0&&(nt=i.getUniformBlockIndex(ut,D.name),Z.set(D,nt))}function Gt(D,ut){let nt=c.get(ut).get(D);l.get(ut)!==nt&&(i.uniformBlockBinding(ut,nt,D.__bindingPointIndex),l.set(ut,nt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ft={},f={},d=new WeakMap,p=[],v=null,y=!1,m=null,u=null,T=null,E=null,b=null,L=null,R=null,P=new kt(0,0,0),B=0,g=!1,x=null,S=null,G=null,V=null,J=null,Jt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:gt,bindFramebuffer:Ft,drawBuffers:zt,useProgram:ie,setBlending:F,setMaterial:Xe,setFlipSided:Kt,setCullFace:jt,setLineWidth:Nt,setPolygonOffset:de,setScissorTest:Ut,activeTexture:w,bindTexture:_,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:yt,texImage3D:Lt,updateUBOMapping:Qt,uniformBlockBinding:Gt,texStorage2D:Zt,texStorage3D:ht,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:vt,compressedTexSubImage3D:St,scissor:Ot,viewport:wt,reset:ue}}function ch(i,t,e,n){let s=i0(n);switch(e){case Ah:return i*t;case Ch:return i*t;case Ih:return i*t*2;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lh:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case ei:case wh:return{byteLength:1,components:1};case rr:case Eh:case hr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case Gi:case Ll:case Tn:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,_){return p?new OffscreenCanvas(w,_):Yr("canvas")}function y(w,_,H){let tt=1,rt=Ut(w);if((rt.width>H||rt.height>H)&&(tt=H/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(tt*rt.width),At=Math.floor(tt*rt.height);f===void 0&&(f=v(j,At));let vt=_?v(j,At):f;return vt.width=j,vt.height=At,vt.getContext("2d").drawImage(w,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+At+")."),vt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,_,H,tt,rt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=_;if(_===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),_===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),_===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),_===i.RGBA){let At=rt?va:te.getTransfer(tt);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=At===fe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(w,_){let H;return w?_===null||_===Gi||_===Ss?H=i.DEPTH24_STENCIL8:_===Tn?H=i.DEPTH32F_STENCIL8:_===rr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Gi||_===Ss?H=i.DEPTH_COMPONENT24:_===Tn?H=i.DEPTH_COMPONENT32F:_===rr&&(H=i.DEPTH_COMPONENT16),H}function L(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==On?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){let _=w.target;_.removeEventListener("dispose",R),B(_),_.isVideoTexture&&h.delete(_)}function P(w){let _=w.target;_.removeEventListener("dispose",P),x(_)}function B(w){let _=n.get(w);if(_.__webglInit===void 0)return;let H=w.source,tt=d.get(H);if(tt){let rt=tt[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&g(w),Object.keys(tt).length===0&&d.delete(H)}n.remove(w)}function g(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let H=w.source,tt=d.get(H);delete tt[_.__cacheKey],o.memory.textures--}function x(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(_.__webglFramebuffer[tt]))for(let rt=0;rt<_.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(_.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(_.__webglFramebuffer[tt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[tt])}else{if(Array.isArray(_.__webglFramebuffer))for(let tt=0;tt<_.__webglFramebuffer.length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[tt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let tt=0;tt<_.__webglColorRenderbuffer.length;tt++)_.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[tt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let H=w.textures;for(let tt=0,rt=H.length;tt<rt;tt++){let j=n.get(H[tt]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[tt])}n.remove(w)}let S=0;function G(){S=0}function V(){let w=S;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),S+=1,w}function J(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function et(w,_){let H=n.get(w);if(w.isVideoTexture&&Nt(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){let tt=w.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,w,_);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function Y(w,_){let H=n.get(w);if(w.version>0&&H.__version!==w.version){K(H,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function lt(w,_){let H=n.get(w);if(w.version>0&&H.__version!==w.version){K(H,w,_);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function q(w,_){let H=n.get(w);if(w.version>0&&H.__version!==w.version){ot(H,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}let Q={[sr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},ft={[on]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Mt={[of]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[Uh]:i.LEQUAL,[cf]:i.EQUAL,[ff]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function Pt(w,_){if(_.type===Tn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===On||_.magFilter===Na||_.magFilter===gr||_.magFilter===Hi||_.minFilter===On||_.minFilter===Na||_.minFilter===gr||_.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Q[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Q[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Q[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ft[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ft[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Mt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==gr&&_.minFilter!==Hi||_.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Jt(w,_){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));let tt=_.source,rt=d.get(tt);rt===void 0&&(rt={},d.set(tt,rt));let j=J(_);if(j!==w.__cacheKey){rt[j]===void 0&&(rt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[j].usedTimes++;let At=rt[w.__cacheKey];At!==void 0&&(rt[w.__cacheKey].usedTimes--,At.usedTimes===0&&g(_)),w.__cacheKey=j,w.__webglTexture=rt[j].texture}return H}function K(w,_,H){let tt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=i.TEXTURE_3D);let rt=Jt(w,_),j=_.source;e.bindTexture(tt,w.__webglTexture,i.TEXTURE0+H);let At=n.get(j);if(j.version!==At.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);let vt=te.getPrimaries(te.workingColorSpace),St=_.colorSpace===Fn?null:te.getPrimaries(_.colorSpace),Zt=_.colorSpace===Fn||vt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ht=y(_.image,!1,s.maxTextureSize);ht=de(_,ht);let yt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Ot=E(_.internalFormat,yt,Lt,_.colorSpace,_.isVideoTexture);Pt(tt,_);let wt,Qt=_.mipmaps,Gt=_.isVideoTexture!==!0,ue=At.__version===void 0||rt===!0,D=j.dataReady,ut=L(_,ht);if(_.isDepthTexture)Ot=b(_.format===ws,_.type),ue&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ot,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ht.width,ht.height,0,yt,Lt,null));else if(_.isDataTexture)if(Qt.length>0){Gt&&ue&&e.texStorage2D(i.TEXTURE_2D,ut,Ot,Qt[0].width,Qt[0].height);for(let Z=0,nt=Qt.length;Z<nt;Z++)wt=Qt[Z],Gt?D&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,wt.width,wt.height,yt,Lt,wt.data):e.texImage2D(i.TEXTURE_2D,Z,Ot,wt.width,wt.height,0,yt,Lt,wt.data);_.generateMipmaps=!1}else Gt?(ue&&e.texStorage2D(i.TEXTURE_2D,ut,Ot,ht.width,ht.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,yt,Lt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,ht.width,ht.height,0,yt,Lt,ht.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Gt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ot,Qt[0].width,Qt[0].height,ht.depth);for(let Z=0,nt=Qt.length;Z<nt;Z++)if(wt=Qt[Z],_.format!==vn)if(yt!==null)if(Gt){if(D)if(_.layerUpdates.size>0){let _t=ch(wt.width,wt.height,_.format,_.type);for(let xt of _.layerUpdates){let Ht=wt.data.subarray(xt*_t/wt.data.BYTES_PER_ELEMENT,(xt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,xt,wt.width,wt.height,1,yt,Ht)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,wt.width,wt.height,ht.depth,yt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ot,wt.width,wt.height,ht.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,wt.width,wt.height,ht.depth,yt,Lt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ot,wt.width,wt.height,ht.depth,0,yt,Lt,wt.data)}else{Gt&&ue&&e.texStorage2D(i.TEXTURE_2D,ut,Ot,Qt[0].width,Qt[0].height);for(let Z=0,nt=Qt.length;Z<nt;Z++)wt=Qt[Z],_.format!==vn?yt!==null?Gt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,wt.width,wt.height,yt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Ot,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?D&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,wt.width,wt.height,yt,Lt,wt.data):e.texImage2D(i.TEXTURE_2D,Z,Ot,wt.width,wt.height,0,yt,Lt,wt.data)}else if(_.isDataArrayTexture)if(Gt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ot,ht.width,ht.height,ht.depth),D)if(_.layerUpdates.size>0){let Z=ch(ht.width,ht.height,_.format,_.type);for(let nt of _.layerUpdates){let _t=ht.data.subarray(nt*Z/ht.data.BYTES_PER_ELEMENT,(nt+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,yt,Lt,_t)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,yt,Lt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ht.width,ht.height,ht.depth,0,yt,Lt,ht.data);else if(_.isData3DTexture)Gt?(ue&&e.texStorage3D(i.TEXTURE_3D,ut,Ot,ht.width,ht.height,ht.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,yt,Lt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ht.width,ht.height,ht.depth,0,yt,Lt,ht.data);else if(_.isFramebufferTexture){if(ue)if(Gt)e.texStorage2D(i.TEXTURE_2D,ut,Ot,ht.width,ht.height);else{let Z=ht.width,nt=ht.height;for(let _t=0;_t<ut;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ot,Z,nt,0,yt,Lt,null),Z>>=1,nt>>=1}}else if(Qt.length>0){if(Gt&&ue){let Z=Ut(Qt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Ot,Z.width,Z.height)}for(let Z=0,nt=Qt.length;Z<nt;Z++)wt=Qt[Z],Gt?D&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,yt,Lt,wt):e.texImage2D(i.TEXTURE_2D,Z,Ot,yt,Lt,wt);_.generateMipmaps=!1}else if(Gt){if(ue){let Z=Ut(ht);e.texStorage2D(i.TEXTURE_2D,ut,Ot,Z.width,Z.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Lt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ot,yt,Lt,ht);m(_)&&u(tt),At.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ot(w,_,H){if(_.image.length!==6)return;let tt=Jt(w,_),rt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);let j=n.get(rt);if(rt.version!==j.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);let At=te.getPrimaries(te.workingColorSpace),vt=_.colorSpace===Fn?null:te.getPrimaries(_.colorSpace),St=_.colorSpace===Fn||At===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Zt=_.isCompressedTexture||_.image[0].isCompressedTexture,ht=_.image[0]&&_.image[0].isDataTexture,yt=[];for(let nt=0;nt<6;nt++)!Zt&&!ht?yt[nt]=y(_.image[nt],!0,s.maxCubemapSize):yt[nt]=ht?_.image[nt].image:_.image[nt],yt[nt]=de(_,yt[nt]);let Lt=yt[0],Ot=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),Qt=E(_.internalFormat,Ot,wt,_.colorSpace),Gt=_.isVideoTexture!==!0,ue=j.__version===void 0||tt===!0,D=rt.dataReady,ut=L(_,Lt);Pt(i.TEXTURE_CUBE_MAP,_);let Z;if(Zt){Gt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Qt,Lt.width,Lt.height);for(let nt=0;nt<6;nt++){Z=yt[nt].mipmaps;for(let _t=0;_t<Z.length;_t++){let xt=Z[_t];_.format!==vn?Ot!==null?Gt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Qt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ot,wt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Qt,xt.width,xt.height,0,Ot,wt,xt.data)}}}else{if(Z=_.mipmaps,Gt&&ue){Z.length>0&&ut++;let nt=Ut(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Qt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){Gt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,yt[nt].width,yt[nt].height,Ot,wt,yt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Qt,yt[nt].width,yt[nt].height,0,Ot,wt,yt[nt].data);for(let _t=0;_t<Z.length;_t++){let Ht=Z[_t].image[nt].image;Gt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Ht.width,Ht.height,Ot,wt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Qt,Ht.width,Ht.height,0,Ot,wt,Ht.data)}}else{Gt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,wt,yt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Qt,Ot,wt,yt[nt]);for(let _t=0;_t<Z.length;_t++){let xt=Z[_t];Gt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Ot,wt,xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Qt,Ot,wt,xt.image[nt])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),j.__version=rt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ct(w,_,H,tt,rt,j){let At=r.convert(H.format,H.colorSpace),vt=r.convert(H.type),St=E(H.internalFormat,At,vt,H.colorSpace),Zt=n.get(_),ht=n.get(H);if(ht.__renderTarget=_,!Zt.__hasExternalTextures){let yt=Math.max(1,_.width>>j),Lt=Math.max(1,_.height>>j);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,St,yt,Lt,_.depth,0,At,vt,null):e.texImage2D(rt,j,St,yt,Lt,0,At,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),jt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,ht.__webglTexture,0,Kt(_)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,ht.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(w,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let tt=_.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,j=b(_.stencilBuffer,rt),At=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Kt(_);jt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,j,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,w)}else{let tt=_.textures;for(let rt=0;rt<tt.length;rt++){let j=tt[rt],At=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),St=E(j.internalFormat,At,vt,j.colorSpace),Zt=Kt(_);H&&jt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,St,_.width,_.height):jt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,St,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,St,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(_.depthTexture);tt.__renderTarget=_,(!tt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let rt=tt.__webglTexture,j=Kt(_);if(_.depthTexture.format===vs)jt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(_.depthTexture.format===ws)jt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ft(w){let _=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let tt=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=tt}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");gt(_.__webglFramebuffer,w)}else if(H){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=i.createRenderbuffer(),dt(_.__webglDepthbuffer[tt],w,!1);else{let rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),dt(_.__webglDepthbuffer,w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(w,_,H){let tt=n.get(w);_!==void 0&&ct(tt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ft(w)}function ie(w){let _=w.texture,H=n.get(w),tt=n.get(_);w.addEventListener("dispose",P);let rt=w.textures,j=w.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=_.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[vt]=[];for(let St=0;St<_.mipmaps.length;St++)H.__webglFramebuffer[vt][St]=i.createFramebuffer()}else H.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let vt=0;vt<_.mipmaps.length;vt++)H.__webglFramebuffer[vt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(At)for(let vt=0,St=rt.length;vt<St;vt++){let Zt=n.get(rt[vt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&jt(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let vt=0;vt<rt.length;vt++){let St=rt[vt];H.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[vt]);let Zt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),yt=E(St.internalFormat,Zt,ht,St.colorSpace,w.isXRRenderTarget===!0),Lt=Kt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,yt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,H.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(H.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,_);for(let vt=0;vt<6;vt++)if(_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)ct(H.__webglFramebuffer[vt][St],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else ct(H.__webglFramebuffer[vt],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let vt=0,St=rt.length;vt<St;vt++){let Zt=rt[vt],ht=n.get(Zt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Pt(i.TEXTURE_2D,Zt),ct(H.__webglFramebuffer,w,Zt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(Zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(vt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,tt.__webglTexture),Pt(vt,_),_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)ct(H.__webglFramebuffer[St],w,_,i.COLOR_ATTACHMENT0,vt,St);else ct(H.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,vt,0);m(_)&&u(vt),e.unbindTexture()}w.depthBuffer&&Ft(w)}function Vt(w){let _=w.textures;for(let H=0,tt=_.length;H<tt;H++){let rt=_[H];if(m(rt)){let j=T(w),At=n.get(rt).__webglTexture;e.bindTexture(j,At),u(j),e.unbindTexture()}}}let le=[],F=[];function Xe(w){if(w.samples>0){if(jt(w)===!1){let _=w.textures,H=w.width,tt=w.height,rt=i.COLOR_BUFFER_BIT,j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(w),vt=_.length>1;if(vt)for(let St=0;St<_.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<_.length;St++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Zt=n.get(_[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,H,tt,0,0,H,tt,rt,i.NEAREST),l===!0&&(le.length=0,F.length=0,le.push(i.COLOR_ATTACHMENT0+St),w.depthBuffer&&w.resolveDepthBuffer===!1&&(le.push(j),F.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let St=0;St<_.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Zt=n.get(_[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Kt(w){return Math.min(s.maxSamples,w.samples)}function jt(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Nt(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function de(w,_){let H=w.colorSpace,tt=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Ps&&H!==Fn&&(te.getTransfer(H)===fe?(tt!==vn||rt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function Ut(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=et,this.setTexture2DArray=Y,this.setTexture3D=lt,this.setTextureCube=q,this.rebindTextures=zt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=jt}function r0(i,t){function e(n,s=Fn){let r,o=te.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===vn)return i.RGBA;if(n===Ch)return i.LUMINANCE;if(n===Ih)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Jo||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,v=null,y=new gl,m=e.getContextAttributes(),u=null,T=null,E=[],b=[],L=new ae,R=null,P=new ke;P.viewport=new re;let B=new ke;B.viewport=new re;let g=[P,B],x=new ml,S=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=E[K];return ot===void 0&&(ot=new ir,E[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=E[K];return ot===void 0&&(ot=new ir,E[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=E[K];return ot===void 0&&(ot=new ir,E[K]=ot),ot.getHandSpace()};function V(K){let ot=b.indexOf(K.inputSource);if(ot===-1)return;let ct=E[ot];ct!==void 0&&(ct.update(K.inputSource,K.frame,c||o),ct.dispatchEvent({type:K.type,data:K.inputSource}))}function J(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",et);for(let K=0;K<E.length;K++){let ot=b[K];ot!==null&&(b[K]=null,E[K].disconnect(ot))}S=null,G=null,y.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,T=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",J),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ni(p.framebufferWidth,p.framebufferHeight,{format:vn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,ct=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?ws:vs,ct=m.stencil?Ss:Gi);let gt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ni(d.textureWidth,d.textureHeight,{format:vn,type:ei,depthTexture:new ia(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function et(K){for(let ot=0;ot<K.removed.length;ot++){let ct=K.removed[ot],dt=b.indexOf(ct);dt>=0&&(b[dt]=null,E[dt].disconnect(ct))}for(let ot=0;ot<K.added.length;ot++){let ct=K.added[ot],dt=b.indexOf(ct);if(dt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=b.length){b.push(ct),dt=Ft;break}else if(b[Ft]===null){b[Ft]=ct,dt=Ft;break}if(dt===-1)break}let gt=E[dt];gt&&gt.connect(ct)}}let Y=new z,lt=new z;function q(K,ot,ct){Y.setFromMatrixPosition(ot.matrixWorld),lt.setFromMatrixPosition(ct.matrixWorld);let dt=Y.distanceTo(lt),gt=ot.projectionMatrix.elements,Ft=ct.projectionMatrix.elements,zt=gt[14]/(gt[10]-1),ie=gt[14]/(gt[10]+1),Vt=(gt[9]+1)/gt[5],le=(gt[9]-1)/gt[5],F=(gt[8]-1)/gt[0],Xe=(Ft[8]+1)/Ft[0],Kt=zt*F,jt=zt*Xe,Nt=dt/(-F+Xe),de=Nt*-F;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(de),K.translateZ(Nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),gt[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Ut=zt+Nt,w=ie+Nt,_=Kt-de,H=jt+(dt-de),tt=Vt*ie/w*Ut,rt=le*ie/w*Ut;K.projectionMatrix.makePerspective(_,H,tt,rt,Ut,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,ct=K.far;y.texture!==null&&(y.depthNear>0&&(ot=y.depthNear),y.depthFar>0&&(ct=y.depthFar)),x.near=B.near=P.near=ot,x.far=B.far=P.far=ct,(S!==x.near||G!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,G=x.far),P.layers.mask=K.layers.mask|2,B.layers.mask=K.layers.mask|4,x.layers.mask=P.layers.mask|B.layers.mask;let dt=K.parent,gt=x.cameras;Q(x,dt);for(let Ft=0;Ft<gt.length;Ft++)Q(gt[Ft],dt);gt.length===2?q(x,P,B):x.projectionMatrix.copy(P.projectionMatrix),ft(K,x,dt)};function ft(K,ot,ct){ct===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=el*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Mt=null;function Pt(K,ot){if(h=ot.getViewerPose(c||o),v=ot,h!==null){let ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let dt=!1;ct.length!==x.cameras.length&&(x.cameras.length=0,dt=!0);for(let Ft=0;Ft<ct.length;Ft++){let zt=ct[Ft],ie=null;if(p!==null)ie=p.getViewport(zt);else{let le=f.getViewSubImage(d,zt);ie=le.viewport,Ft===0&&(t.setRenderTargetTextures(T,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(T))}let Vt=g[Ft];Vt===void 0&&(Vt=new ke,Vt.layers.enable(Ft),Vt.viewport=new re,g[Ft]=Vt),Vt.matrix.fromArray(zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ft===0&&(x.matrix.copy(Vt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),dt===!0&&x.cameras.push(Vt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let Ft=f.getDepthInformation(ct[0]);Ft&&Ft.isValid&&Ft.texture&&y.init(t,Ft,s.renderState)}}for(let ct=0;ct<E.length;ct++){let dt=b[ct],gt=E[ct];dt!==null&&gt!==void 0&&gt.update(dt,ot,c||o)}Mt&&Mt(K,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),v=null}let Jt=new Bh;Jt.setAnimationLoop(Pt),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}},Fi=new ln,c0=new Yt;function h0(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Oh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,E,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ie&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ie&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),E=T.envMap,b=T.envMapRotation;E&&(m.envMap.value=E,Fi.copy(b),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(Fi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ie&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){let b=E.program;n.uniformBlockBinding(T,b)}function c(T,E){let b=s[T.id];b===void 0&&(v(T),b=h(T),s[T.id]=b,T.addEventListener("dispose",m));let L=E.program;n.updateUBOMapping(T,L);let R=t.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let E=f();T.__bindingPointIndex=E;let b=i.createBuffer(),L=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let E=s[T.id],b=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,P=b.length;R<P;R++){let B=Array.isArray(b[R])?b[R]:[b[R]];for(let g=0,x=B.length;g<x;g++){let S=B[g];if(p(S,R,g,L)===!0){let G=S.__offset,V=Array.isArray(S.value)?S.value:[S.value],J=0;for(let et=0;et<V.length;et++){let Y=V[et],lt=y(Y);typeof Y=="number"||typeof Y=="boolean"?(S.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+J,S.__data)):Y.isMatrix3?(S.__data[0]=Y.elements[0],S.__data[1]=Y.elements[1],S.__data[2]=Y.elements[2],S.__data[3]=0,S.__data[4]=Y.elements[3],S.__data[5]=Y.elements[4],S.__data[6]=Y.elements[5],S.__data[7]=0,S.__data[8]=Y.elements[6],S.__data[9]=Y.elements[7],S.__data[10]=Y.elements[8],S.__data[11]=0):(Y.toArray(S.__data,J),J+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,b,L){let R=T.value,P=E+"_"+b;if(L[P]===void 0)return typeof R=="number"||typeof R=="boolean"?L[P]=R:L[P]=R.clone(),!0;{let B=L[P];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return L[P]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function v(T){let E=T.uniforms,b=0,L=16;for(let P=0,B=E.length;P<B;P++){let g=Array.isArray(E[P])?E[P]:[E[P]];for(let x=0,S=g.length;x<S;x++){let G=g[x],V=Array.isArray(G.value)?G.value:[G.value];for(let J=0,et=V.length;J<et;J++){let Y=V[J],lt=y(Y),q=b%L,Q=q%lt.boundary,ft=q+Q;b+=Q,ft!==0&&L-ft<lt.storage&&(b+=L-ft),G.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=lt.storage}}}let R=b%L;return R>0&&(b+=L-R),T.__size=b,T.__cache={},this}function y(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){let E=T.target;E.removeEventListener("dispose",m);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var sa=class{constructor(t={}){let{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,L=!1,R=0,P=0,B=null,g=-1,x=null,S=new re,G=new re,V=null,J=new kt(0),et=0,Y=e.width,lt=e.height,q=1,Q=null,ft=null,Mt=new re(0,0,Y,lt),Pt=new re(0,0,Y,lt),Jt=!1,K=new ar,ot=!1,ct=!1,dt=new Yt,gt=new Yt,Ft=new z,zt=new re,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function le(){return B===null?q:1}let F=n;function Xe(M,N){return e.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let N="webgl2";if(F=Xe(N,M),F===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Kt,jt,Nt,de,Ut,w,_,H,tt,rt,j,At,vt,St,Zt,ht,yt,Lt,Ot,wt,Qt,Gt,ue,D;function ut(){Kt=new Am(F),Kt.init(),Gt=new r0(F,Kt),jt=new Mm(F,Kt,t,Gt),Nt=new n0(F,Kt),jt.reverseDepthBuffer&&d&&Nt.buffers.depth.setReversed(!0),de=new Im(F),Ut=new Gg,w=new s0(F,Kt,Nt,Ut,jt,Gt,de),_=new Sm(b),H=new Tm(b),tt=new Of(F),ue=new xm(F,tt),rt=new Rm(F,tt,de,ue),j=new Lm(F,rt,tt,de),Ot=new Pm(F,jt,w),ht=new bm(Ut),At=new Hg(b,_,H,Kt,jt,ue,ht),vt=new h0(b,Ut),St=new Xg,Zt=new Kg(Kt),Lt=new _m(b,_,H,Nt,j,p,l),yt=new t0(b,j,jt),D=new u0(F,de,jt,Nt),wt=new ym(F,Kt,de),Qt=new Cm(F,Kt,de),de.programs=At.programs,b.capabilities=jt,b.extensions=Kt,b.properties=Ut,b.renderLists=St,b.shadowMap=yt,b.state=Nt,b.info=de}ut();let Z=new vl(b,F);this.xr=Z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=Kt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Kt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(Y,lt,!1))},this.getSize=function(M){return M.set(Y,lt)},this.setSize=function(M,N,k=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,lt=N,e.width=Math.floor(M*q),e.height=Math.floor(N*q),k===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Y*q,lt*q).floor()},this.setDrawingBufferSize=function(M,N,k){Y=M,lt=N,q=k,e.width=Math.floor(M*k),e.height=Math.floor(N*k),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(S)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,N,k,W){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,N,k,W),Nt.viewport(S.copy(Mt).multiplyScalar(q).round())},this.getScissor=function(M){return M.copy(Pt)},this.setScissor=function(M,N,k,W){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,N,k,W),Nt.scissor(G.copy(Pt).multiplyScalar(q).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(M){Nt.setScissorTest(Jt=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(M=!0,N=!0,k=!0){let W=0;if(M){let U=!1;if(B!==null){let it=B.texture.format;U=it===Bl||it===Ol||it===Fl}if(U){let it=B.texture.type,pt=it===ei||it===Gi||it===rr||it===Ss||it===Dl||it===Ul,Et=Lt.getClearColor(),It=Lt.getClearAlpha(),Ct=Et.r,Bt=Et.g,Tt=Et.b;pt?(v[0]=Ct,v[1]=Bt,v[2]=Tt,v[3]=It,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ct,y[1]=Bt,y[2]=Tt,y[3]=It,F.clearBufferiv(F.COLOR,0,y))}else W|=F.COLOR_BUFFER_BIT}N&&(W|=F.DEPTH_BUFFER_BIT),k&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),Zt.dispose(),Ut.dispose(),_.dispose(),H.dispose(),j.dispose(),ue.dispose(),D.dispose(),At.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",$),Z.removeEventListener("sessionend",Rt),at.stop()};function nt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let M=de.autoReset,N=yt.enabled,k=yt.autoUpdate,W=yt.needsUpdate,U=yt.type;ut(),de.autoReset=M,yt.enabled=N,yt.autoUpdate=k,yt.needsUpdate=W,yt.type=U}function xt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ht(M){let N=M.target;N.removeEventListener("dispose",Ht),A(N)}function A(M){C(M),Ut.remove(M)}function C(M){let N=Ut.get(M).programs;N!==void 0&&(N.forEach(function(k){At.releaseProgram(k)}),M.isShaderMaterial&&At.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,k,W,U,it){N===null&&(N=ie);let pt=U.isMesh&&U.matrixWorld.determinant()<0,Et=en(M,N,k,W,U);Nt.setMaterial(W,pt);let It=k.index,Ct=1;if(W.wireframe===!0){if(It=rt.getWireframeAttribute(k),It===void 0)return;Ct=2}let Bt=k.drawRange,Tt=k.attributes.position,ne=Bt.start*Ct,ge=(Bt.start+Bt.count)*Ct;it!==null&&(ne=Math.max(ne,it.start*Ct),ge=Math.min(ge,(it.start+it.count)*Ct)),It!==null?(ne=Math.max(ne,0),ge=Math.min(ge,It.count)):Tt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Tt.count));let ve=ge-ne;if(ve<0||ve===1/0)return;ue.setup(U,W,Et,k,It);let Ze,ce=wt;if(It!==null&&(Ze=tt.get(It),ce=Qt,ce.setIndex(Ze)),U.isMesh)W.wireframe===!0?(Nt.setLineWidth(W.wireframeLinewidth*le()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(U.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),Nt.setLineWidth(Dt*le()),U.isLineSegments?ce.setMode(F.LINES):U.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else U.isPoints?ce.setMode(F.POINTS):U.isSprite&&ce.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ce.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ce.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Dt=U._multiDrawStarts,Xn=U._multiDrawCounts,he=U._multiDrawCount,bn=It?tt.get(It).bytesPerElement:1,Qi=Ut.get(W).currentProgram.getUniforms();for(let nn=0;nn<he;nn++)Qi.setValue(F,"_gl_DrawID",nn),ce.render(Dt[nn]/bn,Xn[nn])}else if(U.isInstancedMesh)ce.renderInstances(ne,ve,U.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Xn=Math.min(k.instanceCount,Dt);ce.renderInstances(ne,ve,Xn)}else ce.render(ne,ve)};function I(M,N,k){M.transparent===!0&&M.side===je&&M.forceSinglePass===!1?(M.side=Ie,M.needsUpdate=!0,Me(M,N,k),M.side=Mi,M.needsUpdate=!0,Me(M,N,k),M.side=je):Me(M,N,k)}this.compile=function(M,N,k=null){k===null&&(k=M),u=Zt.get(k),u.init(N),E.push(u),k.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),M!==k&&M.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let W=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){let Et=it[pt];I(Et,k,U),W.add(Et)}else I(it,k,U),W.add(it)}),E.pop(),u=null,W},this.compileAsync=function(M,N,k=null){let W=this.compile(M,N,k);return new Promise(U=>{function it(){if(W.forEach(function(pt){Ut.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){U(M);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let O=null;function X(M){O&&O(M)}function $(){at.stop()}function Rt(){at.start()}let at=new Bh;at.setAnimationLoop(X),typeof self<"u"&&at.setContext(self),this.setAnimationLoop=function(M){O=M,Z.setAnimationLoop(M),M===null?at.stop():at.start()},Z.addEventListener("sessionstart",$),Z.addEventListener("sessionend",Rt),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,N,B),u=Zt.get(M,E.length),u.init(N),E.push(u),gt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(gt),ct=this.localClippingEnabled,ot=ht.init(this.clippingPlanes,ct),m=St.get(M,T.length),m.init(),T.push(m),Z.enabled===!0&&Z.isPresenting===!0){let it=b.xr.getDepthSensingMesh();it!==null&&Xt(it,N,-1/0,b.sortObjects)}Xt(M,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Q,ft),Vt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Vt&&Lt.addToRenderList(m,M),this.info.render.frame++,ot===!0&&ht.beginShadows();let k=u.state.shadowsArray;yt.render(k,M,N),ot===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,U=m.transmissive;if(u.setupLights(),N.isArrayCamera){let it=N.cameras;if(U.length>0)for(let pt=0,Et=it.length;pt<Et;pt++){let It=it[pt];be(W,U,M,It)}Vt&&Lt.render(M);for(let pt=0,Et=it.length;pt<Et;pt++){let It=it[pt];ee(m,M,It,It.viewport)}}else U.length>0&&be(W,U,M,N),Vt&&Lt.render(M),ee(m,M,N);B!==null&&(w.updateMultisampleRenderTarget(B),w.updateRenderTargetMipmap(B)),M.isScene===!0&&M.onAfterRender(b,M,N),ue.resetDefaultState(),g=-1,x=null,E.pop(),E.length>0?(u=E[E.length-1],ot===!0&&ht.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Xt(M,N,k,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){W&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);let pt=j.update(M),Et=M.material;Et.visible&&m.push(M,pt,Et,k,zt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){let pt=j.update(M),Et=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),zt.copy(pt.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(Et)){let It=pt.groups;for(let Ct=0,Bt=It.length;Ct<Bt;Ct++){let Tt=It[Ct],ne=Et[Tt.materialIndex];ne&&ne.visible&&m.push(M,pt,ne,k,zt.z,Tt)}}else Et.visible&&m.push(M,pt,Et,k,zt.z,null)}}let it=M.children;for(let pt=0,Et=it.length;pt<Et;pt++)Xt(it[pt],N,k,W)}function ee(M,N,k,W){let U=M.opaque,it=M.transmissive,pt=M.transparent;u.setupLightsView(k),ot===!0&&ht.setGlobalState(b.clippingPlanes,k),W&&Nt.viewport(S.copy(W)),U.length>0&&se(U,N,k),it.length>0&&se(it,N,k),pt.length>0&&se(pt,N,k),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function be(M,N,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new ni(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?hr:ei,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let it=u.state.transmissionRenderTarget[W.id],pt=W.viewport||S;it.setSize(pt.z,pt.w);let Et=b.getRenderTarget();b.setRenderTarget(it),b.getClearColor(J),et=b.getClearAlpha(),et<1&&b.setClearColor(16777215,.5),b.clear(),Vt&&Lt.render(k);let It=b.toneMapping;b.toneMapping=yi;let Ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),ot===!0&&ht.setGlobalState(b.clippingPlanes,W),se(M,k,W),w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Tt=0,ne=N.length;Tt<ne;Tt++){let ge=N[Tt],ve=ge.object,Ze=ge.geometry,ce=ge.material,Dt=ge.group;if(ce.side===je&&ve.layers.test(W.layers)){let Xn=ce.side;ce.side=Ie,ce.needsUpdate=!0,me(ve,k,W,Ze,ce,Dt),ce.side=Xn,ce.needsUpdate=!0,Bt=!0}}Bt===!0&&(w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it))}b.setRenderTarget(Et),b.setClearColor(J,et),Ct!==void 0&&(W.viewport=Ct),b.toneMapping=It}function se(M,N,k){let W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,it=M.length;U<it;U++){let pt=M[U],Et=pt.object,It=pt.geometry,Ct=W===null?pt.material:W,Bt=pt.group;Et.layers.test(k.layers)&&me(Et,N,k,It,Ct,Bt)}}function me(M,N,k,W,U,it){M.onBeforeRender(b,N,k,W,U,it),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(b,N,k,W,M,it),U.transparent===!0&&U.side===je&&U.forceSinglePass===!1?(U.side=Ie,U.needsUpdate=!0,b.renderBufferDirect(k,N,W,U,M,it),U.side=Mi,U.needsUpdate=!0,b.renderBufferDirect(k,N,W,U,M,it),U.side=je):b.renderBufferDirect(k,N,W,U,M,it),M.onAfterRender(b,N,k,W,U,it)}function Me(M,N,k){N.isScene!==!0&&(N=ie);let W=Ut.get(M),U=u.state.lights,it=u.state.shadowsArray,pt=U.state.version,Et=At.getParameters(M,U.state,it,N,k),It=At.getProgramCacheKey(Et),Ct=W.programs;W.environment=M.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(M.isMeshStandardMaterial?H:_).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",Ht),Ct=new Map,W.programs=Ct);let Bt=Ct.get(It);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===pt)return Oe(M,Et),Bt}else Et.uniforms=At.getUniforms(M),M.onBeforeCompile(Et,b),Bt=At.acquireProgram(Et,It),Ct.set(It,Bt),W.uniforms=Et.uniforms;let Tt=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Tt.clippingPlanes=ht.uniform),Oe(M,Et),W.needsLights=Ws(M),W.lightsStateVersion=pt,W.needsLights&&(Tt.ambientLightColor.value=U.state.ambient,Tt.lightProbe.value=U.state.probe,Tt.directionalLights.value=U.state.directional,Tt.directionalLightShadows.value=U.state.directionalShadow,Tt.spotLights.value=U.state.spot,Tt.spotLightShadows.value=U.state.spotShadow,Tt.rectAreaLights.value=U.state.rectArea,Tt.ltc_1.value=U.state.rectAreaLTC1,Tt.ltc_2.value=U.state.rectAreaLTC2,Tt.pointLights.value=U.state.point,Tt.pointLightShadows.value=U.state.pointShadow,Tt.hemisphereLights.value=U.state.hemi,Tt.directionalShadowMap.value=U.state.directionalShadowMap,Tt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Tt.spotShadowMap.value=U.state.spotShadowMap,Tt.spotLightMatrix.value=U.state.spotLightMatrix,Tt.spotLightMap.value=U.state.spotLightMap,Tt.pointShadowMap.value=U.state.pointShadowMap,Tt.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function Te(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=xs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Oe(M,N){let k=Ut.get(M);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function en(M,N,k,W,U){N.isScene!==!0&&(N=ie),w.resetTextureUnits();let it=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,Et=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ps,It=(W.isMeshStandardMaterial?H:_).get(W.envMap||pt),Ct=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Bt=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!k.morphAttributes.position,ne=!!k.morphAttributes.normal,ge=!!k.morphAttributes.color,ve=yi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ve=b.toneMapping);let Ze=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=Ze!==void 0?Ze.length:0,Dt=Ut.get(W),Xn=u.state.lights;if(ot===!0&&(ct===!0||M!==x)){let mn=M===x&&W.id===g;ht.setState(W,M,mn)}let he=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Xn.state.version||Dt.outputColorSpace!==Et||U.isBatchedMesh&&Dt.batching===!1||!U.isBatchedMesh&&Dt.batching===!0||U.isBatchedMesh&&Dt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Dt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Dt.instancing===!1||!U.isInstancedMesh&&Dt.instancing===!0||U.isSkinnedMesh&&Dt.skinning===!1||!U.isSkinnedMesh&&Dt.skinning===!0||U.isInstancedMesh&&Dt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Dt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Dt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Dt.instancingMorph===!1&&U.morphTexture!==null||Dt.envMap!==It||W.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ht.numPlanes||Dt.numIntersection!==ht.numIntersection)||Dt.vertexAlphas!==Ct||Dt.vertexTangents!==Bt||Dt.morphTargets!==Tt||Dt.morphNormals!==ne||Dt.morphColors!==ge||Dt.toneMapping!==ve||Dt.morphTargetsCount!==ce)&&(he=!0):(he=!0,Dt.__version=W.version);let bn=Dt.currentProgram;he===!0&&(bn=Me(W,N,U));let Qi=!1,nn=!1,Xs=!1,_e=bn.getUniforms(),Un=Dt.uniforms;if(Nt.useProgram(bn.program)&&(Qi=!0,nn=!0,Xs=!0),W.id!==g&&(g=W.id,nn=!0),Qi||x!==M){Nt.buffers.depth.getReversed()?(dt.copy(M.projectionMatrix),vf(dt),_f(dt),_e.setValue(F,"projectionMatrix",dt)):_e.setValue(F,"projectionMatrix",M.projectionMatrix),_e.setValue(F,"viewMatrix",M.matrixWorldInverse);let ui=_e.map.cameraPosition;ui!==void 0&&ui.setValue(F,Ft.setFromMatrixPosition(M.matrixWorld)),jt.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,nn=!0,Xs=!0)}if(U.isSkinnedMesh){_e.setOptional(F,U,"bindMatrix"),_e.setOptional(F,U,"bindMatrixInverse");let mn=U.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),_e.setValue(F,"boneTexture",mn.boneTexture,w))}U.isBatchedMesh&&(_e.setOptional(F,U,"batchingTexture"),_e.setValue(F,"batchingTexture",U._matricesTexture,w),_e.setOptional(F,U,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",U._indirectTexture,w),_e.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",U._colorsTexture,w));let qs=k.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Ot.update(U,k,bn),(nn||Dt.receiveShadow!==U.receiveShadow)&&(Dt.receiveShadow=U.receiveShadow,_e.setValue(F,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Un.envMap.value=It,Un.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Un.envMapIntensity.value=N.environmentIntensity),nn&&(_e.setValue(F,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&xe(Un,Xs),it&&W.fog===!0&&vt.refreshFogUniforms(Un,it),vt.refreshMaterialUniforms(Un,W,q,lt,u.state.transmissionRenderTarget[M.id]),xs.upload(F,Te(Dt),Un,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xs.upload(F,Te(Dt),Un,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(F,"center",U.center),_e.setValue(F,"modelViewMatrix",U.modelViewMatrix),_e.setValue(F,"normalMatrix",U.normalMatrix),_e.setValue(F,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mn=W.uniformsGroups;for(let ui=0,fi=mn.length;ui<fi;ui++){let lc=mn[ui];D.update(lc,bn),D.bind(lc,bn)}}return bn}function xe(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Ws(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,N,k){Ut.get(M.texture).__webglTexture=N,Ut.get(M.depthTexture).__webglTexture=k;let W=Ut.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let k=Ut.get(M);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,k=0){B=M,R=N,P=k;let W=!0,U=null,it=!1,pt=!1;if(M){let It=Ut.get(M);if(It.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(It.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(It.__hasExternalTextures)w.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Tt=M.depthTexture;if(It.__boundDepthTexture!==Tt){if(Tt!==null&&Ut.has(Tt)&&(M.width!==Tt.image.width||M.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let Ct=M.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(pt=!0);let Bt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?U=Bt[N][k]:U=Bt[N],it=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?U=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Bt)?U=Bt[k]:U=Bt,S.copy(M.viewport),G.copy(M.scissor),V=M.scissorTest}else S.copy(Mt).multiplyScalar(q).floor(),G.copy(Pt).multiplyScalar(q).floor(),V=Jt;if(Nt.bindFramebuffer(F.FRAMEBUFFER,U)&&W&&Nt.drawBuffers(M,U),Nt.viewport(S),Nt.scissor(G),Nt.setScissorTest(V),it){let It=Ut.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,It.__webglTexture,k)}else if(pt){let It=Ut.get(M.texture),Ct=N||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,k||0,Ct)}g=-1},this.readRenderTargetPixels=function(M,N,k,W,U,it,pt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pt!==void 0&&(Et=Et[pt]),Et){Nt.bindFramebuffer(F.FRAMEBUFFER,Et);try{let It=M.texture,Ct=It.format,Bt=It.type;if(!jt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&k>=0&&k<=M.height-U&&F.readPixels(N,k,W,U,Gt.convert(Ct),Gt.convert(Bt),it)}finally{let It=B!==null?Ut.get(B).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(M,N,k,W,U,it,pt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pt!==void 0&&(Et=Et[pt]),Et){let It=M.texture,Ct=It.format,Bt=It.type;if(!jt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-W&&k>=0&&k<=M.height-U){Nt.bindFramebuffer(F.FRAMEBUFFER,Et);let Tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(N,k,W,U,Gt.convert(Ct),Gt.convert(Bt),0);let ne=B!==null?Ut.get(B).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,ne);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gf(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(Tt),F.deleteSync(ge),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,k=0){M.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let W=Math.pow(2,-k),U=Math.floor(M.image.width*W),it=Math.floor(M.image.height*W),pt=N!==null?N.x:0,Et=N!==null?N.y:0;w.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,pt,Et,U,it),Nt.unbindTexture()},this.copyTextureToTexture=function(M,N,k=null,W=null,U=0){M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],N=arguments[2],U=arguments[3]||0,k=null);let it,pt,Et,It,Ct,Bt,Tt,ne,ge,ve=M.isCompressedTexture?M.mipmaps[U]:M.image;k!==null?(it=k.max.x-k.min.x,pt=k.max.y-k.min.y,Et=k.isBox3?k.max.z-k.min.z:1,It=k.min.x,Ct=k.min.y,Bt=k.isBox3?k.min.z:0):(it=ve.width,pt=ve.height,Et=ve.depth||1,It=0,Ct=0,Bt=0),W!==null?(Tt=W.x,ne=W.y,ge=W.z):(Tt=0,ne=0,ge=0);let Ze=Gt.convert(N.format),ce=Gt.convert(N.type),Dt;N.isData3DTexture?(w.setTexture3D(N,0),Dt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Dt=F.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Dt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Xn=F.getParameter(F.UNPACK_ROW_LENGTH),he=F.getParameter(F.UNPACK_IMAGE_HEIGHT),bn=F.getParameter(F.UNPACK_SKIP_PIXELS),Qi=F.getParameter(F.UNPACK_SKIP_ROWS),nn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Bt);let Xs=M.isDataArrayTexture||M.isData3DTexture,_e=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Un=Ut.get(M),qs=Ut.get(N),mn=Ut.get(Un.__renderTarget),ui=Ut.get(qs.__renderTarget);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let fi=0;fi<Et;fi++)Xs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,U,Bt+fi),M.isDepthTexture?(_e&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,U,ge+fi),F.blitFramebuffer(It,Ct,it,pt,Tt,ne,it,pt,F.DEPTH_BUFFER_BIT,F.NEAREST)):_e?F.copyTexSubImage3D(Dt,U,Tt,ne,ge+fi,It,Ct,it,pt):F.copyTexSubImage2D(Dt,U,Tt,ne,ge+fi,It,Ct,it,pt);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _e?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Dt,U,Tt,ne,ge,it,pt,Et,Ze,ce,ve.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,U,Tt,ne,ge,it,pt,Et,Ze,ve.data):F.texSubImage3D(Dt,U,Tt,ne,ge,it,pt,Et,Ze,ce,ve):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,Tt,ne,it,pt,Ze,ce,ve.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,Tt,ne,ve.width,ve.height,Ze,ve.data):F.texSubImage2D(F.TEXTURE_2D,U,Tt,ne,it,pt,Ze,ce,ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),F.pixelStorei(F.UNPACK_SKIP_PIXELS,bn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,nn),U===0&&N.generateMipmaps&&F.generateMipmap(Dt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(M,N,k=null,W=null,U=0){return M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,W=arguments[1]||null,M=arguments[2],N=arguments[3],U=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,k,W,U)},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Nt.unbindTexture()},this.resetState=function(){R=0,P=0,B=null,Nt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hh=new z,uh=new re,fh=new re,f0=new z,dh=new Yt,Or=new z,uo=new ii,ph=new Yt,fo=new $r,aa=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingBox.expandByPoint(Or)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingSphere.expandByPoint(Or)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(s),t.ray.intersectsSphere(uo)!==!1&&(ph.copy(s).invert(),fo.copy(t.ray).applyMatrix4(ph),!(this.boundingBox!==null&&fo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;uh.fromBufferAttribute(s.attributes.skinIndex,t),fh.fromBufferAttribute(s.attributes.skinWeight,t),hh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=fh.getComponent(r);if(o!==0){let a=uh.getComponent(r);dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(f0.copy(hh).applyMatrix4(dh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},or=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},oa=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,h=on,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mh=new Yt,d0=new Yt,la=class i{constructor(t=[],e=[]){this.uuid=Ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:d0;mh.multiplyMatrices(a,e[r]),mh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new oa(e,t,t,vn,Tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new or),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ca=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new Yt,gh=new Yt,Br=[],vh=new Bn,p0=new Yt,js=new $t,Qs=new ii,Cs=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),vh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Qs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),gh.multiplyMatrices(n,ps),js.matrixWorld=gh,js.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Nl,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ha=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ua=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,d=new z,p=[],v=[],y=[],m=[];for(let u=0;u<=n;u++){let T=[],E=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){let R=L/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+E*a),f.y=t*Math.cos(o+E*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+E*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(R+b,1-E),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let E=h[u][T+1],b=h[u][T],L=h[u+1][T],R=h[u+1][T+1];(u!==0||o>0)&&p.push(E,b,R),(u!==n-1||l<Math.PI)&&p.push(b,L,R)}this.setIndex(p),this.setAttribute("position",new De(v,3)),this.setAttribute("normal",new De(y,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class extends Wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:r=t,a=2*e-n;break;case gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:o=t,l=2*n-e;break;case gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),y=v*v,m=y*v,u=-d*m+2*d*y-d*v,T=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*v+1,E=(-1-p)*m+(1.5+p)*y+.5*v,b=p*m-p*y;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+T*o[c+L]+E*o[l+L]+b*o[f+L];return r}},xl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},yl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let v=0;v!==n;++v){let y=e[f+v];if(y!==e[d+v]||y!==e[p+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=tl;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Xr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Rn{};Ml.prototype.ValueTypeName="color";var bl=class extends Rn{};bl.prototype.ValueTypeName="number";var Sl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends Rn{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Xr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Rn{};wl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},g0=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},po=new Yt,_h=new z,xh=new z,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yh=new Yt,tr=new z,mo=new z,Al=class extends pa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),yh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh)}},ma=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends pa{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",v0=new RegExp("["+kl+"]","g"),Vl="[^"+kl+"]",_0="[^"+kl.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",Vl),y0=/(WCOD+)?/.source.replace("WCOD",_0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),S0=new RegExp("^"+x0+y0+M0+b0+"$"),w0=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Cl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xa=class extends Rs{constructor(){super();let t=new An;t.deleteAttribute("uv");let e=new He({side:Ie}),n=new He,s=new ma(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $t(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new $t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new $t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new $t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new $t(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new $t(t,Us(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new $t(t,Us(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let v=new $t(t,Us(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let y=new $t(t,Us(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new $t(t,Us(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new $t(t,Us(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Us(i){let t=new Si;return t.color.setScalar(i),t}var hn=Uint8Array,Ns=Uint16Array,E0=Int32Array,Gh=new hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wh=new hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),T0=new hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xh=function(i,t){for(var e=new Ns(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new E0(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},qh=Xh(Gh,2),Yh=qh.b,A0=qh.r;Yh[28]=258,A0[258]=28;var Zh=Xh(Wh,0),R0=Zh.b,xv=Zh.r,Xl=new Ns(32768);for(oe=0;oe<32768;++oe)si=(oe&43690)>>1|(oe&21845)<<1,si=(si&52428)>>2|(si&13107)<<2,si=(si&61680)>>4|(si&3855)<<4,Xl[oe]=((si&65280)>>8|(si&255)<<8)>>1;var si,oe,ur=(function(i,t,e){for(var n=i.length,s=0,r=new Ns(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Ns(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Ns(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=o[i[s]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)a[Xl[f]>>l]=c}else for(a=new Ns(n),s=0;s<n;++s)i[s]&&(a[s]=Xl[o[i[s]-1]++]>>15-i[s]);return a}),fr=new hn(288);for(oe=0;oe<144;++oe)fr[oe]=8;var oe;for(oe=144;oe<256;++oe)fr[oe]=9;var oe;for(oe=256;oe<280;++oe)fr[oe]=7;var oe;for(oe=280;oe<288;++oe)fr[oe]=8;var oe,Jh=new hn(32);for(oe=0;oe<32;++oe)Jh[oe]=5;var oe;var C0=ur(fr,9,1);var I0=ur(Jh,5,1),Gl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Cn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Wl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},P0=function(i){return(i+7)/8|0},L0=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new hn(i.subarray(t,e))};var D0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],In=function(i,t,e){var n=new Error(t||D0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,In),!e)throw n;return n},U0=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,f=t.p||0,d=t.b||0,p=t.l,v=t.d,y=t.m,m=t.n;if(!s||h&&!p)return a?new hn(0):e.subarray(0,t.b||0);a&&(e=new hn(s*3));var u=function(ie){var Vt=e.length;if(ie>Vt){var le=new hn(Math.max(Vt*2,ie));le.set(e),e=le}};do{if(!p){h=Cn(i,f,1);var T=Cn(i,f+1,3);if(f+=3,T)if(T==1)p=C0,v=I0,y=9,m=5;else if(T==2){var R=Cn(i,f,31)+257,P=Cn(i,f+10,15)+4,B=R+Cn(i,f+5,31)+1;f+=14;for(var g=new hn(B),x=new hn(19),S=0;S<P;++S)x[T0[S]]=Cn(i,f+S*3,7);f+=P*3;for(var G=Gl(x),V=(1<<G)-1,J=ur(x,G,1),S=0;S<B;){var et=J[Cn(i,f,V)];f+=et&15;var E=et>>4;if(E<16)g[S++]=E;else{var Y=0,lt=0;for(E==16?(lt=3+Cn(i,f,3),f+=2,Y=g[S-1]):E==17?(lt=3+Cn(i,f,7),f+=3):E==18&&(lt=11+Cn(i,f,127),f+=7);lt--;)g[S++]=Y}}var q=g.subarray(0,R),Q=g.subarray(R);y=Gl(q),m=Gl(Q),p=ur(q,y,1),v=ur(Q,m,1)}else In(1);else{var E=P0(f)+4,b=i[E-4]|i[E-3]<<8,L=E+b;if(L>s){l&&In(0);break}c&&u(d+b),e.set(i.subarray(E,Math.min(L,E+e.length-d)),d),t.b=d+=b,t.p=f=L*8,t.f=h;continue}if(f>o){l&&In(0);break}}c&&u(d+131072);for(var ft=(1<<y)-1,Mt=(1<<m)-1,Pt=f;;Pt=f){var Y=p[Wl(i,f)&ft],Jt=Y>>4;if(f+=Y&15,f>o){l&&In(0);break}if(Y||In(2),Jt<256)e[d++]=Jt;else if(Jt==256){Pt=f,p=null;break}else{var K=Jt-254;if(Jt>264){var S=Jt-257,ot=Gh[S];K=Cn(i,f,(1<<ot)-1)+Yh[S],f+=ot}var ct=v[Wl(i,f)&Mt],dt=ct>>4;ct||In(3),f+=ct&15;var Q=R0[dt];if(dt>3){var ot=Wh[dt];Q+=Wl(i,f)&(1<<ot)-1,f+=ot}if(f>o){l&&In(0);break}c&&u(d+131072);var gt=d+K;if(d<Q){var Ft=r-Q,zt=Math.min(Q,gt);for(Ft+d<0&&In(3);d<zt;++d)e[d]=n[Ft+d]}for(;d<gt;++d)e[d]=e[d-Q]}}t.l=p,t.p=Pt,t.b=d,t.f=h,p&&(h=1,t.m=y,t.d=v,t.n=m)}while(!h&&(c||d<e.length));return d!=e.length&&a?L0(e,0,d):e.subarray(0,d)};var N0=new hn(0);var F0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&In(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},O0=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function $h(i,t){var e=F0(i),n=i.length-e-8,s=O0(i);return(n<0||s>n*1032)&&In(6,"invalid gzip data"),U0(i.subarray(e,-8),{i:2},t&&t.out||new hn(s),t&&t.dictionary)}var B0=typeof TextDecoder<"u"&&new TextDecoder,z0=0;try{B0.decode(N0,{stream:!0}),z0=1}catch{}var bv={skin:{value:new kt("#ffffff")},bag:{value:new kt("#ffffff")}};function Fs(i={}){let t={tSkin:{value:new kt(1,1,1)},tBag:{value:new kt(1,1,1)}},e=new He({roughness:1,metalness:1,...i});return e.userData.U=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col; attribute vec4 mt; varying vec4 vC; varying vec4 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=col; vM=mt;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; uniform vec3 tSkin; uniform vec3 tBag;`).replace("#include <color_fragment>","vec3 c0=pow(vC.rgb,vec3(2.15)); float tg=vM.x*255./40.; if(tg>.5&&tg<1.5) c0*=tSkin; else if(tg>1.5&&tg<2.5) c0*=tBag; diffuseColor.rgb*=c0;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vC.a,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=c0*vM.y*4.;").replace("#include <aomap_fragment>","float ao=mix(.38,1.,vM.w); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao; reflectedLight.directDiffuse*=mix(.55,1.,vM.w);")},e}async function ya(i){let t=await fetch(i);if(!t.ok)throw new Error(i);return k0($h(new Uint8Array(await t.arrayBuffer())))}function k0(i){let t=new DataView(i.buffer,i.byteOffset),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={x:n.x,g:{}};for(let[o,a,l,c]of n.g){let h=n.x.H?3:0,f=18+h,d=i.subarray(s,s+a*f);s+=a*f;let p=new Float32Array(a*3),v=new Float32Array(a*3),y=new Uint8Array(a*4),m=new Uint8Array(a*4),u=h&&new Uint8Array(a*4),T=h&&new Float32Array(a*4);for(let L=0;L<a;L++){for(let R=0;R<3;R++){p[L*3+R]=n.lo[R]+n.s[R]*(d[a*(R*2)+L]+d[a*(R*2+1)+L]*256);let P=d[a*(6+R)+L];v[L*3+R]=(P>127?P-256:P)/127}for(let R=0;R<4;R++)y[L*4+R]=d[a*(10+R)+L],m[L*4+R]=d[a*(14+R)+L];if(h){u[L*4]=d[a*18+L],u[L*4+1]=d[a*19+L];let R=d[a*20+L]/255;T[L*4]=1-R,T[L*4+1]=R}}let E=c?new Uint32Array(i.slice(s,s+l*4).buffer):new Uint16Array(i.slice(s,s+l*2).buffer);s+=l*(c?4:2);let b=new cn;b.setAttribute("position",new Se(p,3)),b.setAttribute("normal",new Se(v,3)),b.setAttribute("col",new Se(y,4,!0)),b.setAttribute("mt",new Se(m,4,!0)),h&&(b.setAttribute("skinIndex",new Se(u,4)),b.setAttribute("skinWeight",new Se(T,4))),b.setIndex(new Se(E,1)),r.g[o]=b}return r}var Kh=new ln,jh=new Ye,zn=z,dr=class{constructor(t,e,n){let s=t.x,r=[],o=(d,p)=>{let v=new or;d>=0?(r[d].add(v),v.position.copy(p).sub(r[d].userData.w)):v.position.copy(p),v.userData.w=p.clone(),r.push(v)},a=Math.sin(s.AB),l=Math.cos(s.AB),c=d=>new zn(d*s.sh[0],s.H+s.sh[1],-.004),h=d=>c(d).add(new zn(d*a*s.el,-l*s.el,0));o(-1,new zn(0,s.H,0)),o(0,new zn(0,s.H,0)),o(1,new zn(0,s.H+.53,0));for(let d of[1,-1])o(0,new zn(d*.07,s.H,0)),o(r.length-1,new zn(d*.07,s.KN,0)),o(r.length-1,new zn(d*.07,s.AN,0));for(let d of[1,-1])o(1,c(d)),o(r.length-1,h(d));this.B=r,this.x=s,this.root=new an,this.mat=n;let f=new la(r);this.meshes={},this.root.add(r[0]),r[0].updateMatrixWorld(!0),f.calculateInverses(),this.sk=f;for(let d of e){let p=new aa(t.g[d],n);p.bind(f,new Yt),p.frustumCulled=!1,p.castShadow=!0,p.receiveShadow=!0,this.root.add(p),this.meshes[d]=p}this.P={},this.T={hL:0,kL:0,hR:0,kR:0,aL:0,eL:.18,aR:0,eR:.18,bL:.14,bR:.14,iL:0,iR:0,ln:0,tw:0,hx:0,hy:0,hz:0,bob:0},Object.assign(this.P,this.T),this.apply()}apply(){let t=this.P,e=this.B,n=this.x;e[0].position.y=n.H+t.bob,e[1].rotation.set(t.ln,t.tw,0),e[2].rotation.set(t.hx,t.hy,t.hz),e[3].rotation.x=-t.hL,e[4].rotation.x=t.kL,e[5].rotation.x=(t.hL-t.kL)*.5,e[6].rotation.x=-t.hR,e[7].rotation.x=t.kR,e[8].rotation.x=(t.hR-t.kR)*.5;for(let[s,r,o,a,l,c]of[[9,1,t.aL,t.bL,t.eL,t.iL],[11,-1,t.aR,t.bR,t.eR,t.iR]]){Kh.set(-o,0,r*a,"XZY"),jh.setFromEuler(new ln(0,0,-r*n.AB)),e[s].quaternion.setFromEuler(Kh).multiply(jh);let h=new zn(-Math.cos(n.AB),-r*Math.sin(n.AB),0);e[s+1].quaternion.setFromAxisAngle(h,l),c&&e[s+1].quaternion.premultiply(new Ye().setFromAxisAngle(new zn(r*Math.sin(n.AB),-Math.cos(n.AB),0),c))}}walk(t,e=1){let n=Math.sin(t),s=Math.cos(t),r=this.T;r.hL=(.5*n+.04)*e,r.hR=(-.5*n+.04)*e,r.kL=(.08+.85*Math.pow(Math.max(0,s),1.6))*e,r.kR=(.08+.85*Math.pow(Math.max(0,-s),1.6))*e,r.aL=-.45*n*e,r.aR=.45*n*e,r.eL=.32,r.eR=.32,r.bL=r.bR=.12,r.iL=r.iR=0,r.ln=.05*e,r.tw=.1*n*e,r.bob=-.028*e+.024*Math.abs(s)*e,r.hx=r.hz=0,r.hy=-.06*n*e,Object.assign(this.P,r),this.apply()}ease(t){for(let e in this.T)this.P[e]+=(this.T[e]-this.P[e])*t;this.apply()}},kn={calm:{aL:-.03,eL:.18,aR:.02,eR:.22,bL:.14,bR:.14,hx:0,hy:0,hz:0,ln:0},happy:{aL:1,eL:1.6,aR:2.6,eR:.45,bL:.45,bR:.55,hx:-.06,hz:.06,ln:-.05},think:{aL:.4,eL:1.35,aR:.85,eR:2.05,bL:.05,bR:-.05,iL:.5,iR:-.35,hx:-.02,hz:-.12,ln:.02},sure:{aL:.02,eL:.5,aR:.85,eR:1.9,bL:.35,bR:.32,hx:.05,hz:0,ln:-.03},shock:{aL:.75,eL:1.65,aR:.8,eR:1.7,bL:.5,bR:.5,hx:-.08,hz:0,ln:-.12},sad:{aL:.06,eL:.12,aR:.06,eR:.12,bL:.08,bR:.08,hx:.16,hz:.05,ln:.09},ask:{aL:.35,eL:1.2,aR:.55,eR:1.25,bL:.25,bR:.35,hx:.03,hz:.04,ln:.03}};for(let i in kn)kn[i]={hL:0,kL:.02,hR:0,kR:.02,iL:0,iR:0,tw:0,hy:0,bob:0,...kn[i]};var Os=z;var wi=4.8,ba=30,Sa=5,xn=i=>Sa+i*wi,Ma=[],Ue=Sa+ba*wi+16;{let i=0,t=0,e=.25;for(let n=-14;n<=Ue+14;n+=e){let s=.42*Math.sin(n/13)+.22*Math.sin(n/6.1+1);Ma.push([n,i,t,s]),i+=Math.sin(s)*e,t-=Math.cos(s)*e}}function fn(i,t=0){let e=Math.min(Ma.length-1.001,Math.max(0,(i+14)/.25)),n=e|0,s=e-n,r=Ma[n],o=Ma[n+1],a=r[1]+(o[1]-r[1])*s,l=r[2]+(o[2]-r[2])*s,c=r[3]+(o[3]-r[3])*s;return{x:a+Math.cos(c)*t,z:l+Math.sin(c)*t,a:c,p:new Os(a+Math.cos(c)*t,0,l+Math.sin(c)*t),d:new Os(Math.sin(c),0,-Math.cos(c)),r:new Os(Math.cos(c),0,Math.sin(c))}}var Ei=i=>Math.atan2(i.x,i.z),V0=i=>Math.min(4,Math.max(0,Math.floor((i-Sa+wi*.6)/(wi*6))));function ql(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ha(s);return r.colorSpace=$e,r.wrapS=r.wrapT=sr,r.anisotropy=4,r}var un=(i=>()=>(i=i*16807%2147483647)/2147483647)(77),H0=()=>ql(512,512,(i,t,e)=>{i.fillStyle="#a08c74",i.fillRect(0,0,t,e);let n=["#d8c3a6","#cfb798","#e0cdb2","#c8af90","#d3bb9c"],s=8,r=t/s;for(let o=0;o<s*2;o++)for(let a=-1;a<s;a++){let l=a*r+o%2*r/2,c=o*r/2;i.fillStyle=n[un()*5|0],i.beginPath(),i.roundRect(l+2,c+2,r-4,r/2-4,4),i.fill(),i.fillStyle="#ffffff22",i.fillRect(l+4,c+3,r-10,2)}}),G0=()=>ql(256,256,(i,t,e)=>{i.fillStyle="#86ae5a",i.fillRect(0,0,t,e);for(let n=0;n<900;n++)i.fillStyle=["#7ba34e","#90b863","#739a48","#9cc270"][un()*4|0],i.globalAlpha=.55,i.beginPath(),i.ellipse(un()*t,un()*e,2+un()*7,1+un()*3,un()*3,0,7),i.fill()});function ri(i,t,e,n,s=-13,r=Ue+12,o=.8,a=3,l=3,c){let h=[],f=[],d=[],p=[],v=0;for(let u=s;u<=r;u+=o){let T=fn(u,i),E=fn(u,t);if(h.push(T.x,e+(c?c(u,0):0),T.z,E.x,e+(c?c(u,1):0),E.z),f.push(i/l,u/a,t/l,u/a),p.push(0,1,0,0,1,0),v){let b=v*2;d.push(b-2,b-1,b,b-1,b+1,b)}v++}let y=new cn;y.setAttribute("position",new De(h,3)),y.setAttribute("uv",new De(f,2)),y.setAttribute("normal",new De(p,3)),y.setIndex(d);let m=new $t(y,n);return m.receiveShadow=!0,m}function Qh(i){let t=new An(.16,.13,.94),e=new Cs(t,new He({roughness:.8}),220),n=new Yt,s=new Ye,r=new kt,o=0;for(let a=-12;a<Ue+10&&o<220;a+=.96){let l=fn(a,i);s.setFromAxisAngle(new Os(0,1,0),-l.a),n.compose(new Os(l.x,.045,l.z),s,new Os(1,1,1)),e.setMatrixAt(o,n),e.setColorAt(o,r.set(o%2?"#f3eee2":"#d5574a")),o++}return e.count=o,e.receiveShadow=!0,e.frustumCulled=!1,e}async function tu(i,t,e){let n=new an;i.add(n);let s=G0(),r=H0();s.repeat.set(1,1);let o=new He({map:s,roughness:1}),a=new He({map:r,roughness:.9});n.add(ri(-40,40,-.03,o,-13,Ue+12,2,4,4));let l=new $t(new Ts(400,400),new He({color:"#86ae5a",roughness:1}));l.rotation.x=-Math.PI/2,l.position.set(0,-.08,-70),n.add(l),n.add(ri(-1.55,1.55,0,a,-13,Ue+12,.6,2.2,2.2),Qh(-1.62),Qh(1.62));let c=wi*6,h=g=>Sa-wi*.6+c*g,f=a.clone();f.color.set("#e9dcc8"),n.add(ri(-3.4,-1.7,-.006,f,-13,h(1)+1,.8,2.2,2.2),ri(1.7,8,-.006,f,-13,h(1)-2,.8,2.2,2.2),ri(-9,-1.7,-.006,f,h(4)+2,Ue+12,.8,2.2,2.2),ri(1.7,9,-.006,f,h(4)+3,Ue+12,.8,2.2,2.2),ri(-9,9,-.009,f,Ue-13,Ue+12,.8,2.2,2.2));let d=new He({color:"#4fa3b8",roughness:.12,metalness:.15,transparent:!0,opacity:.93}),p=ql(256,256,(g,x,S)=>{g.fillStyle="#808080",g.fillRect(0,0,x,S);for(let G=0;G<260;G++){g.strokeStyle=un()>.5?"#a5a5a5":"#5c5c5c",g.lineWidth=1+un()*2,g.beginPath();let V=un()*x,J=un()*S;g.moveTo(V,J),g.quadraticCurveTo(V+14,J+3-un()*6,V+28+un()*20,J),g.stroke()}});p.colorSpace=Fn,d.bumpMap=p,d.bumpScale=1.2;let v=ri(5.6,34,.012,d,h(3)-5,h(4)+1,.8,5,5);n.add(v);let y=new He({color:"#cbbfa8",roughness:.9});n.add(ri(5.2,5.7,.03,y,h(3)-5,h(4)+1,.8));for(let[g,x,S,G]of[[62,11,"#a9c4d8",46],[48,6.5,"#9cc0a4",52]]){let V=[],J=[];for(let lt of[-1,1]){let q=V.length/3;for(let Q=0;Q<=G;Q++){let ft=40-Q*(260/G),Mt=x*(.45+.3*Math.sin(Q*.9+lt*2+g)+.25*Math.sin(Q*.37+g*2));if(V.push(lt*g,-1,ft,lt*(g+6),Math.max(1,Mt),ft),Q<G){let Pt=q+Q*2;lt<0?J.push(Pt,Pt+2,Pt+1,Pt+1,Pt+2,Pt+3):J.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}}}{let lt=V.length/3;for(let q=0;q<=G;q++){let Q=-70+q*(140/G),ft=x*(.6+.3*Math.sin(q*.8+g)+.25*Math.sin(q*.33));if(V.push(Q,-1,-Ue-g+20,Q,Math.max(1.5,ft),-Ue-g+14),q<G){let Mt=lt+q*2;J.push(Mt,Mt+2,Mt+1,Mt+1,Mt+2,Mt+3)}}}let et=new cn;et.setAttribute("position",new De(V,3)),et.setIndex(J),et.computeVertexNormals();let Y=new $t(et,new Si({color:S,side:je,fog:!1}));Y.frustumCulled=!1,n.add(Y)}let m=new $t(new ua(150,24,14),new _n({side:Ie,depthWrite:!1,fog:!1,uniforms:{t:{value:0}},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ float y=max(d.y,0.); vec3 c=mix(vec3(1.,.93,.80),vec3(.55,.80,.96),smoothstep(0.,.22,y)); c=mix(c,vec3(.25,.58,.90),smoothstep(.2,.8,y)); vec2 p=d.xz/(y+.22)*1.3+vec2(t*.01,0.); float f=n(p)*.5+n(p*2.1)*.28+n(p*4.3)*.14+n(p*8.7)*.08; c=mix(c,vec3(1.,.985,.96),smoothstep(.50,.72,f)*smoothstep(.02,.2,y)*.92); gl_FragColor=vec4(pow(c,vec3(1.)),1.); }`}));m.renderOrder=-1,i.add(m);let u=Fs({side:je}),T=["shopA","shopB","shopC","shopD","shopE","tree","tree2","cart","palm","pot","lamp","pole","flag","stall","fence","wallT","school","temple","chedi","hall","boat","board"],E={};await Promise.all(T.map(async g=>{E[g]=(await ya("m/s_"+g+".bin")).g.m,e&&e()}));let b=[],L=(g,x,S,G=1,V=0,J={})=>{let et=fn(x,S),Y=new $t(E[g],u);return Y.position.set(et.x,J.y||0,et.z),Y.rotation.y=-et.a+(S<0?Math.PI/2:-Math.PI/2)+V,Y.scale.setScalar(G),Y.castShadow=!J.ns,Y.receiveShadow=!0,n.add(Y),b.push(Y),Y.userData.r=J.far||46,Y},R=g=>xn(g*6+5)+1.9,P=(g,x)=>[0,1,2,3,4].every(S=>Math.abs(g-R(S)-.2)>x),B=(g,x=1.5)=>{for(let S=0;S<ba;S++)if(S%6<5&&Math.abs(g-xn(S)-.1)<x)return!1;return!0};{let g=["shopA","shopB","shopC","shopE","shopD","shopB"],x=0;for(let S=-10;S<h(1)-1;S+=3.15)P(S,2.6)&&L(g[x++%6],S,-3.5,1.6);for(let S=-8,G=0;S<h(1)-2;S+=3.3,G++)L(["stall","shopD","stall","shopC"][G%4],S,G%2?10.5:8.2,G%2?1.6:1.25);for(let S=-7;S<h(1);S+=4.8)L("tree2",S,5.9,1.15,S);for(let S=0;S<6;S+=2)L("pot",xn(S)+2.4,-2.2,1.1);L("cart",xn(1)+2.35,-2.75,1.15,.2)}{for(let g=h(1)+.4;g<h(2)-2;g+=3.12)P(g,2.3)&&L("fence",g,-2.7,1.3);L("school",h(1)+8,-8.2,1.5,0,{far:60}),L("school",h(1)+20,-8.6,1.5,0,{far:60}),L("flag",h(1)+14,-5.4,1.35);for(let g=h(1)+2;g<h(2)-1;g+=4.6)L(g%2>1?"tree":"tree2",g,-4.9,1.15,g);for(let g=h(1)+1;g<h(2);g+=5.2)L("tree",g,7.2,1.35,g);L("board",xn(8)+2.4,-2.1,1);for(let g=h(1)+4;g<h(2);g+=6.3)L("shopB",g,11.5,1.6)}{for(let g=h(2)+.6;g<h(3)-1.5;g+=2.9)P(g,2.3)&&L("wallT",g,-2.8,1.2);L("temple",h(2)+8,-7.6,1.75,0,{far:60}),L("chedi",h(2)+16.5,-7.2,1.8,0,{far:60}),L("temple",h(2)+24,-8.4,1.35,0,{far:60});for(let g=h(2)+2;g<h(3)-1;g+=5.1)L("tree",g,-5,1.2,g*2);for(let g=h(2)+1;g<h(3);g+=3.7)L(g%3>1.4?"palm":"tree2",g,6.6+g%2,1.35,g)}{let g=["shopE","shopA"],x=0;for(let S=h(3)+1.5;S<h(4)-1.5;S+=4.3)P(S,2.8)&&L(g[x++%2],S,-3.9,1.6),L("palm",S+2.1,-5.2,1.5,S);for(let S=h(3);S<h(4)-1;S+=4.8)B(S+2.4,1.3)&&L("lamp",S+2.4,-2.1,1.35);[2,9,15,22].forEach((S,G)=>{let V=L("boat",h(3)+S,8.2+G%2*2.6,1.7,1.2+G*.4,{y:.06});V.userData.bob=G});for(let S=h(3)-3;S<h(4);S+=3.6)L(S%2>1?"tree":"palm",S,30,2.2,S,{far:70,ns:1})}{for(let S=h(4)+2.4;S<Ue-9;S+=4.8)P(S,2.2)&&L("tree",S,-3.6,1.2,S),B(S,1.2)&&L("lamp",S,-2.2,1.35),L("pot",S+1.4,-2.3,1.2);for(let S=h(4)+3;S<Ue-8;S+=3.9)L(["shopB","shopD","shopC"][(S|0)%3],S,9.2,1.6);for(let S=h(4)+3;S<Ue-10;S+=3.9)P(S,2)&&L(["shopD","shopB","shopA"][(S|0)%3],S,-6.4,1.6);let g=fn(Ue-3.4,0),x=new $t(E.hall,u);x.position.copy(g.p),x.rotation.y=Math.atan2(-g.d.x,-g.d.z),x.scale.setScalar(1.9),x.castShadow=x.receiveShadow=!0,x.userData.r=90,n.add(x),b.push(x);for(let S of[-3,3]){let G=L("flag",Ue-7,S,1.5);G.userData.r=80}}for(let g=-4;g<Ue-6;g+=13.7)B(g,1.6)&&V0(g)!==3&&L("pole",g,-1.95,1.35);return{G:n,items:b,river:v,sky:m,foeS:R,tick(g,x,S){m.position.set(x.x,0,x.z),m.material.uniforms.t.value=g,p.offset.set(g*.012,g*.02);for(let G of b)G.visible=(G.position.x-x.x)**2+(G.position.z-x.z)**2<G.userData.r**2,G.userData.bob!==void 0&&(G.position.y=.06+Math.sin(g*1.3+G.userData.bob*2)*.03)}}}var W0=[[1.05,1.08,1.1],[.97,.94,.89],[.81,.71,.61],[.56,.46,.38]],X0=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"];function Yl(i,t,e){let n=i.userData.U,s=W0[t];n.tSkin.value.setRGB(...s.map(r=>Math.pow(r,2.2))),n.tBag.value.set(X0[e]).multiplyScalar(1.7)}var ai={yai:"\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C",daeng:"\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07",lung:"\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19",kru:"\u0E04\u0E23\u0E39\u0E2A\u0E31\u0E07\u0E04\u0E21",jao:"\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25",mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",praew:"\u0E41\u0E1E\u0E23\u0E27",nam:"\u0E19\u0E49\u0E33",phum:"\u0E20\u0E39\u0E21\u0E34",tonkhao:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},eu={yai:1,daeng:2,lung:2,kru:1,jao:1,mind:0,praew:1,nam:1,phum:2,tonkhao:1},Bs={1:["daeng","kru","yai","lung","jao"],2:["nam","phum","mind","praew","tonkhao"],3:["daeng","mind","yai","phum","jao"],4:["lung","praew","nam","yai","kru"],5:["phum","kru","tonkhao","daeng","jao"],6:["lung","mind","praew","nam","jao"],7:["daeng","tonkhao","yai","lung","kru"]};var nu=["\u0E01\u0E01","\u0E01\u0E02\u0E04\u0E07","\u0E01\u0E02\u0E04\u0E07\u0E08","\u0E01\u0E0E","\u0E01\u0E0E\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E01\u0E0E\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22\u0E21\u0E2B\u0E32\u0E0A\u0E19","\u0E01\u0E0E\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E01\u0E14","\u0E01\u0E14\u0E14\u0E31\u0E19","\u0E01\u0E15\u0E31\u0E0D\u0E0D\u0E39","\u0E01\u0E15\u0E34\u0E01\u0E32","\u0E01\u0E23\u0E07","\u0E01\u0E23\u0E13\u0E35","\u0E01\u0E23\u0E21","\u0E01\u0E23\u0E21\u0E18\u0E23\u0E23\u0E21\u0E4C","\u0E01\u0E23\u0E21\u0E2A\u0E23\u0E23\u0E1E\u0E32\u0E01\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E42\u0E0A\u0E01","\u0E01\u0E23\u0E23\u0E44\u0E01\u0E23","\u0E01\u0E23\u0E2D\u0E01","\u0E01\u0E23\u0E2D\u0E1A","\u0E01\u0E23\u0E30","\u0E01\u0E23\u0E30\u0E08\u0E01","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E02\u0E49\u0E32\u0E07","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E23\u0E16","\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E1A","\u0E01\u0E23\u0E30\u0E0A\u0E32\u0E01","\u0E01\u0E23\u0E30\u0E14\u0E32\u0E29","\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E23\u0E27\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E23\u0E30\u0E17\u0E37\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E39\u0E49\u0E16\u0E32\u0E21","\u0E01\u0E23\u0E30\u0E1A\u0E27\u0E19\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E30\u0E1A\u0E35\u0E48","\u0E01\u0E23\u0E30\u0E1B\u0E38\u0E01\u0E2D\u0E2D\u0E21\u0E2A\u0E34\u0E19","\u0E01\u0E23\u0E30\u0E2A\u0E2D\u0E1A\u0E17\u0E23\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32","\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01","\u0E01\u0E23\u0E32\u0E1A\u0E1E\u0E23\u0E30","\u0E01\u0E23\u0E35\u0E14","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E21\u0E2B\u0E32\u0E19\u0E04\u0E23","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F","\u0E01\u0E23\u0E38\u0E48\u0E19","\u0E01\u0E23\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E1A","\u0E01\u0E25\u0E21\u0E01\u0E25\u0E37\u0E19","\u0E01\u0E25\u0E31\u0E1A","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32","\u0E01\u0E25\u0E31\u0E27","\u0E01\u0E25\u0E31\u0E48\u0E19\u0E41\u0E01\u0E25\u0E49\u0E07","\u0E01\u0E25\u0E31\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E43\u0E08","\u0E01\u0E25\u0E32\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E08\u0E49\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E14\u0E14","\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19\u0E2B\u0E2D\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E04\u0E19","\u0E01\u0E25\u0E44\u0E01","\u0E01\u0E25\u0E48\u0E2D\u0E07","\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E42\u0E1F\u0E21","\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E16\u0E36\u0E07","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E27\u0E48\u0E32","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E2B\u0E32","\u0E01\u0E25\u0E49\u0E2D\u0E07","\u0E01\u0E25\u0E49\u0E2D\u0E07\u0E27\u0E07\u0E08\u0E23\u0E1B\u0E34\u0E14","\u0E01\u0E25\u0E49\u0E32","\u0E01\u0E25\u0E49\u0E32\u0E2B\u0E32\u0E0D","\u0E01\u0E27\u0E48\u0E32","\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E01\u0E2A\u0E21","\u0E01\u0E2A\u0E34\u0E13","\u0E01\u0E2D\u0E07","\u0E01\u0E2D\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E1A\u0E01","\u0E01\u0E30","\u0E01\u0E31\u0E01\u0E02\u0E31\u0E07","\u0E01\u0E31\u0E07\u0E27\u0E25","\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E19\u0E0A\u0E19","\u0E01\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E31\u0E19\u0E19\u0E49\u0E33","\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E01\u0E31\u0E19\u0E40\u0E2D\u0E07","\u0E01\u0E31\u0E19\u0E41\u0E25\u0E30\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E1A","\u0E01\u0E31\u0E21\u0E1E\u0E39\u0E0A\u0E32","\u0E01\u0E31\u0E49\u0E19","\u0E01\u0E32","\u0E01\u0E32\u0E0A\u0E32\u0E14","\u0E01\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E32\u0E23\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E01\u0E38\u0E28\u0E25","\u0E01\u0E32\u0E23\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E04\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E01\u0E32\u0E23\u0E16\u0E21","\u0E01\u0E32\u0E23\u0E16\u0E48\u0E27\u0E07","\u0E01\u0E32\u0E23\u0E17\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E17\u0E2D","\u0E01\u0E32\u0E23\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E14\u0E35","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E18\u0E33\u0E23\u0E07","\u0E01\u0E32\u0E23\u0E19\u0E33","\u0E01\u0E32\u0E23\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E21\u0E39\u0E25","\u0E01\u0E32\u0E23\u0E1B\u0E30\u0E17\u0E30","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E31\u0E01","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E34\u0E15","\u0E01\u0E32\u0E23\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E19\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E01\u0E32\u0E23\u0E1F\u0E49\u0E2D\u0E19\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E01\u0E32\u0E23\u0E22\u0E37\u0E21","\u0E01\u0E32\u0E23\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E30\u0E07\u0E31\u0E1A","\u0E01\u0E32\u0E23\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E25\u0E30\u0E40\u0E25\u0E48\u0E19","\u0E01\u0E32\u0E23\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E01\u0E32\u0E23\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E19","\u0E01\u0E32\u0E23\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E01\u0E32\u0E23\u0E2D\u0E1A\u0E23\u0E21","\u0E01\u0E32\u0E23\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E32\u0E23\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E01\u0E32\u0E23\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E17\u0E22\u0E4C","\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07","\u0E01\u0E32\u0E23\u0E41\u0E2B\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E2D\u0E1A","\u0E01\u0E32\u0E23\u0E42\u0E04\u0E49\u0E07","\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E4C\u0E14","\u0E01\u0E32\u0E23\u0E4C\u0E15\u0E39\u0E19","\u0E01\u0E33\u0E01\u0E31\u0E1A","\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30","\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E43\u0E2B\u0E49","\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E01\u0E33\u0E41\u0E1E\u0E07","\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E01\u0E34\u0E08\u0E01\u0E32\u0E23","\u0E01\u0E34\u0E19","\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E01\u0E34\u0E42\u0E25\u0E40\u0E21\u0E15\u0E23","\u0E01\u0E34\u0E48\u0E07","\u0E01\u0E34\u0E48\u0E07\u0E44\u0E21\u0E49","\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E35\u0E2C\u0E32","\u0E01\u0E35\u0E48","\u0E01\u0E38\u0E21\u0E20\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E01\u0E39\u0E49","\u0E01\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E01\u0E39\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E47","\u0E01\u0E47\u0E15\u0E32\u0E21","\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E01\u0E48\u0E2D","\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E49\u0E07","\u0E01\u0E48\u0E2D\u0E19","\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E01\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E01\u0E49\u0E2D\u0E07","\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19","\u0E01\u0E49\u0E32\u0E27","\u0E01\u0E49\u0E32\u0E27\u0E01\u0E48\u0E32\u0E22","\u0E01\u0E49\u0E32\u0E27\u0E23\u0E49\u0E32\u0E27","\u0E01\u0E4B\u0E27\u0E22","\u0E02\u0E08\u0E31\u0E14","\u0E02\u0E13\u0E30","\u0E02\u0E13\u0E30\u0E17\u0E35\u0E48","\u0E02\u0E19","\u0E02\u0E19\u0E21","\u0E02\u0E19\u0E21\u0E08\u0E32\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E40\u0E25\u0E47\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u0E02\u0E22\u0E30","\u0E02\u0E22\u0E31\u0E19","\u0E02\u0E22\u0E32\u0E22","\u0E02\u0E27\u0E14","\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E27\u0E49\u0E32\u0E07","\u0E02\u0E2D","\u0E02\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E02\u0E2D\u0E07","\u0E02\u0E2D\u0E07\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E2D\u0E07\u0E08\u0E23\u0E34\u0E07","\u0E02\u0E2D\u0E07\u0E14\u0E35","\u0E02\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E02\u0E2D\u0E07\u0E16\u0E27\u0E32\u0E22","\u0E02\u0E2D\u0E07\u0E27\u0E31\u0E14","\u0E02\u0E2D\u0E07\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E02\u0E2D\u0E07\u0E40\u0E01\u0E48\u0E32","\u0E02\u0E2D\u0E07\u0E41\u0E17\u0E49","\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","\u0E02\u0E2D\u0E1A\u0E40\u0E02\u0E15","\u0E02\u0E2D\u0E1D\u0E19","\u0E02\u0E2D\u0E1E\u0E23","\u0E02\u0E2D\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E02\u0E2D\u0E41\u0E2A\u0E14\u0E07\u0E04\u0E27\u0E32\u0E21\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E02\u0E2D\u0E42\u0E17\u0E29","\u0E02\u0E2D\u0E43\u0E2B\u0E49","\u0E02\u0E31\u0E07","\u0E02\u0E31\u0E14","\u0E02\u0E31\u0E14\u0E01\u0E31\u0E19","\u0E02\u0E31\u0E14\u0E02\u0E27\u0E32\u0E07","\u0E02\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E02\u0E31\u0E14\u0E40\u0E01\u0E25\u0E32","\u0E02\u0E31\u0E14\u0E41\u0E22\u0E49\u0E07","\u0E02\u0E31\u0E19\u0E42\u0E15\u0E01","\u0E02\u0E31\u0E1A","\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E02\u0E31\u0E1A\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E48\u0E33","\u0E02\u0E31\u0E49\u0E27","\u0E02\u0E32","\u0E02\u0E32\u0E14","\u0E02\u0E32\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E02\u0E32\u0E14\u0E41\u0E04\u0E25\u0E19","\u0E02\u0E32\u0E22","\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E02\u0E32\u0E22\u0E15\u0E48\u0E2D","\u0E02\u0E32\u0E22\u0E1D\u0E32\u0E01","\u0E02\u0E32\u0E22\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E02\u0E32\u0E27","\u0E02\u0E33","\u0E02\u0E35\u0E48","\u0E02\u0E35\u0E49\u0E42\u0E01\u0E07","\u0E02\u0E36\u0E49\u0E19","\u0E02\u0E36\u0E49\u0E19\u0E01\u0E31\u0E1A","\u0E02\u0E36\u0E49\u0E19\u0E0A\u0E37\u0E48\u0E2D","\u0E02\u0E36\u0E49\u0E19\u0E28\u0E32\u0E25","\u0E02\u0E36\u0E49\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B","\u0E02\u0E39\u0E48","\u0E02\u0E42\u0E21\u0E22","\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E02\u0E48\u0E32\u0E27","\u0E02\u0E48\u0E32\u0E27\u0E14\u0E48\u0E27\u0E19","\u0E02\u0E48\u0E32\u0E27\u0E1B\u0E25\u0E2D\u0E21","\u0E02\u0E48\u0E32\u0E27\u0E25\u0E37\u0E2D","\u0E02\u0E48\u0E32\u0E27\u0E2A\u0E32\u0E23","\u0E02\u0E49\u0E2D","\u0E02\u0E49\u0E2D\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21","\u0E02\u0E49\u0E2D\u0E04\u0E34\u0E14","\u0E02\u0E49\u0E2D\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E02\u0E49\u0E2D\u0E14\u0E35","\u0E02\u0E49\u0E2D\u0E15\u0E01\u0E25\u0E07","\u0E02\u0E49\u0E2D\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E02\u0E49\u0E2D\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E02\u0E49\u0E2D\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E02\u0E49\u0E2D\u0E22\u0E01\u0E40\u0E27\u0E49\u0E19","\u0E02\u0E49\u0E2D\u0E2A\u0E23\u0E38\u0E1B","\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E02\u0E49\u0E2D\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E02\u0E49\u0E2D\u0E2D\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D","\u0E02\u0E49\u0E2D\u0E41\u0E01\u0E49\u0E15\u0E31\u0E27","\u0E02\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E15\u0E49\u0E19","\u0E02\u0E49\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E25\u0E48\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E49\u0E32\u0E21","\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E02\u0E49\u0E32\u0E21\u0E16\u0E19\u0E19","\u0E02\u0E49\u0E32\u0E21\u0E1E\u0E23\u0E21\u0E41\u0E14\u0E19","\u0E02\u0E49\u0E32\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E02\u0E49\u0E32\u0E27","\u0E02\u0E49\u0E32\u0E27\u0E15\u0E49\u0E2D\u0E07","\u0E02\u0E49\u0E32\u0E27\u0E40\u0E22\u0E47\u0E19","\u0E02\u0E49\u0E32\u0E27\u0E42\u0E1E\u0E14","\u0E02\u0E49\u0E32\u0E2B\u0E25\u0E27\u0E07\u0E43\u0E2B\u0E0D\u0E48","\u0E04\u0E07","\u0E04\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E04\u0E13\u0E30","\u0E04\u0E13\u0E30\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E04\u0E13\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E04\u0E14\u0E35","\u0E04\u0E14\u0E35\u0E2D\u0E32\u0E0D\u0E32","\u0E04\u0E14\u0E35\u0E41\u0E1E\u0E48\u0E07","\u0E04\u0E15\u0E07","\u0E04\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E19","\u0E04\u0E19\u0E02\u0E31\u0E1A","\u0E04\u0E19\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E04\u0E19\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E04\u0E19\u0E07\u0E32\u0E19","\u0E04\u0E19\u0E14\u0E35","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E14\u0E49\u0E32\u0E27","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E04\u0E19\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E04\u0E19\u0E23\u0E49\u0E32\u0E22","\u0E04\u0E19\u0E25\u0E30","\u0E04\u0E19\u0E2B\u0E19\u0E38\u0E48\u0E21\u0E2A\u0E32\u0E27","\u0E04\u0E19\u0E2D\u0E37\u0E48\u0E19","\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E04\u0E19\u0E42\u0E15","\u0E04\u0E19\u0E43\u0E14","\u0E04\u0E19\u0E43\u0E14\u0E04\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E04\u0E19\u0E43\u0E19","\u0E04\u0E19\u0E44\u0E17\u0E22","\u0E04\u0E1A\u0E2B\u0E32","\u0E04\u0E23\u0E1A","\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19","\u0E04\u0E23\u0E1A\u0E27\u0E32\u0E23\u0E30","\u0E04\u0E23\u0E1A\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E04\u0E23\u0E2D\u0E07\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E04\u0E23\u0E2D\u0E1A","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E25\u0E38\u0E21","\u0E04\u0E23\u0E31\u0E1A","\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E04\u0E23\u0E32\u0E27","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01","\u0E04\u0E23\u0E36\u0E48\u0E07","\u0E04\u0E23\u0E39","\u0E04\u0E25\u0E2D\u0E07","\u0E04\u0E25\u0E2D\u0E14","\u0E04\u0E25\u0E31\u0E07","\u0E04\u0E25\u0E32\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E04\u0E25\u0E34\u0E1B","\u0E04\u0E25\u0E37\u0E48\u0E19","\u0E04\u0E25\u0E49\u0E32\u0E22","\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E04\u0E27\u0E1A\u0E04\u0E39\u0E48","\u0E04\u0E27\u0E23","\u0E04\u0E27\u0E31\u0E19","\u0E04\u0E27\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E04\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E33","\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E2D\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E39\u0E41\u0E25","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E48\u0E32\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E1A\u0E31\u0E19\u0E40\u0E17\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E1E\u0E2D\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E31\u0E01","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E07\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E19\u0E43\u0E08","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E01\u0E23\u0E07\u0E01\u0E25\u0E31\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E08\u0E23\u0E34\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E09\u0E37\u0E48\u0E2D\u0E22\u0E0A\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2B\u0E47\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2D\u0E37\u0E49\u0E2D\u0E40\u0E1F\u0E37\u0E49\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E43\u0E19","\u0E04\u0E2D\u0E19\u0E40\u0E2A\u0E34\u0E23\u0E4C\u0E15","\u0E04\u0E2D\u0E21\u0E21\u0E2D\u0E19\u0E2A\u0E4C","\u0E04\u0E2D\u0E21\u0E21\u0E34\u0E27\u0E19\u0E34\u0E2A\u0E15\u0E4C","\u0E04\u0E2D\u0E22","\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C","\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E04\u0E31\u0E14\u0E04\u0E49\u0E32\u0E19","\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E41\u0E22\u0E01","\u0E04\u0E31\u0E1F","\u0E04\u0E32\u0E14","\u0E04\u0E32\u0E14\u0E2B\u0E27\u0E31\u0E07","\u0E04\u0E32\u0E1A","\u0E04\u0E33","\u0E04\u0E33\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E04\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E04\u0E33\u0E02\u0E2D","\u0E04\u0E33\u0E15\u0E2D\u0E1A","\u0E04\u0E33\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E04\u0E33\u0E19\u0E27\u0E13","\u0E04\u0E33\u0E19\u0E31\u0E1A","\u0E04\u0E33\u0E19\u0E36\u0E07\u0E16\u0E36\u0E07","\u0E04\u0E33\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E04\u0E33\u0E1A\u0E2D\u0E01\u0E40\u0E25\u0E48\u0E32","\u0E04\u0E33\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07\u0E02\u0E2D","\u0E04\u0E33\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E04\u0E33\u0E2A\u0E19\u0E2D\u0E07","\u0E04\u0E33\u0E2A\u0E2D\u0E19","\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E04\u0E33\u0E2B\u0E22\u0E32\u0E1A","\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E04\u0E33\u0E40\u0E2A\u0E19\u0E2D","\u0E04\u0E34\u0E14","\u0E04\u0E34\u0E14\u0E04\u0E49\u0E19","\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07","\u0E04\u0E34\u0E27","\u0E04\u0E35\u0E22\u0E4C","\u0E04\u0E37\u0E19","\u0E04\u0E37\u0E19\u0E19\u0E35\u0E49","\u0E04\u0E37\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E04\u0E37\u0E19\u0E40\u0E07\u0E34\u0E19","\u0E04\u0E37\u0E2D","\u0E04\u0E38\u0E01\u0E04\u0E32\u0E21","\u0E04\u0E38\u0E13","\u0E04\u0E38\u0E13\u0E04\u0E48\u0E32","\u0E04\u0E38\u0E13\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E","\u0E04\u0E38\u0E13\u0E22\u0E32\u0E22","\u0E04\u0E38\u0E13\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34","\u0E04\u0E38\u0E21","\u0E04\u0E38\u0E22","\u0E04\u0E38\u0E49\u0E07","\u0E04\u0E38\u0E49\u0E21","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E48\u0E32","\u0E04\u0E39\u0E48","\u0E04\u0E39\u0E48\u0E01\u0E23\u0E13\u0E35","\u0E04\u0E39\u0E48\u0E2A\u0E21\u0E23\u0E2A","\u0E04\u0E48\u0E2D\u0E22","\u0E04\u0E48\u0E2D\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E48\u0E2D\u0E22\u0E44\u0E1B","\u0E04\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E07\u0E27\u0E14","\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07","\u0E04\u0E48\u0E32\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E48\u0E32\u0E1A\u0E33\u0E23\u0E38\u0E07","\u0E04\u0E48\u0E32\u0E22","\u0E04\u0E48\u0E32\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E04\u0E48\u0E32\u0E2A\u0E34\u0E19\u0E44\u0E2B\u0E21\u0E17\u0E14\u0E41\u0E17\u0E19","\u0E04\u0E48\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E41\u0E23\u0E07","\u0E04\u0E49\u0E19","\u0E04\u0E49\u0E32","\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22","\u0E04\u0E49\u0E32\u0E07","\u0E04\u0E49\u0E32\u0E07\u0E0A\u0E33\u0E23\u0E30","\u0E04\u0E49\u0E32\u0E19","\u0E06\u0E48\u0E32","\u0E07\u0E01","\u0E07\u0E14","\u0E07\u0E1A","\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E07\u0E27\u0E07","\u0E07\u0E27\u0E14","\u0E07\u0E2D\u0E01\u0E40\u0E07\u0E22","\u0E07\u0E31\u0E14","\u0E07\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E01\u0E32\u0E23","\u0E07\u0E32\u0E19\u0E1A\u0E38\u0E0D","\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E18\u0E35","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E07\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E07\u0E32\u0E19\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E07\u0E32\u0E19\u0E28\u0E1E","\u0E07\u0E32\u0E19\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25","\u0E07\u0E39","\u0E07\u0E48\u0E32\u0E22","\u0E08\u0E07\u0E43\u0E08","\u0E08\u0E14","\u0E08\u0E14\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22","\u0E08\u0E19","\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32","\u0E08\u0E19\u0E16\u0E36\u0E07","\u0E08\u0E1A","\u0E08\u0E21\u0E19\u0E49\u0E33","\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E08\u0E23\u0E34\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E08\u0E31\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E08\u0E23\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E08\u0E2D","\u0E08\u0E2D\u0E14","\u0E08\u0E2D\u0E21\u0E17\u0E31\u0E1E","\u0E08\u0E30","\u0E08\u0E30\u0E41\u0E08\u0E49\u0E07","\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19","\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14","\u0E08\u0E31\u0E14","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23","\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19","\u0E08\u0E31\u0E14\u0E08\u0E49\u0E32\u0E07","\u0E08\u0E31\u0E14\u0E09\u0E32\u0E01","\u0E08\u0E31\u0E14\u0E0B\u0E37\u0E49\u0E2D","\u0E08\u0E31\u0E14\u0E15\u0E31\u0E49\u0E07","\u0E08\u0E31\u0E14\u0E17\u0E33","\u0E08\u0E31\u0E14\u0E2A\u0E23\u0E23","\u0E08\u0E31\u0E14\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E08\u0E31\u0E14\u0E40\u0E01\u0E47\u0E1A","\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07","\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E08\u0E31\u0E1A","\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48","\u0E08\u0E31\u0E1A\u0E09\u0E25\u0E32\u0E01","\u0E08\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07","\u0E08\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E08\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32","\u0E08\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E08\u0E32","\u0E08\u0E32\u0E01","\u0E08\u0E32\u0E01\u0E01\u0E31\u0E19","\u0E08\u0E32\u0E01\u0E19\u0E31\u0E49\u0E19","\u0E08\u0E32\u0E07","\u0E08\u0E32\u0E23\u0E35\u0E15","\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E08\u0E33\u0E04\u0E38\u0E01","\u0E08\u0E33\u0E19\u0E27\u0E19","\u0E08\u0E33\u0E19\u0E27\u0E19\u0E21\u0E32\u0E01","\u0E08\u0E33\u0E19\u0E2D\u0E07","\u0E08\u0E33\u0E19\u0E33","\u0E08\u0E33\u0E25\u0E2D\u0E07","\u0E08\u0E33\u0E2B\u0E19\u0E48\u0E32\u0E22","\u0E08\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E33\u0E40\u0E25\u0E22","\u0E08\u0E33\u0E44\u0E14\u0E49","\u0E08\u0E33\u0E44\u0E27\u0E49","\u0E08\u0E34\u0E15","\u0E08\u0E34\u0E15\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E08\u0E36\u0E07","\u0E08\u0E38","\u0E08\u0E38\u0E14","\u0E08\u0E38\u0E14\u0E02\u0E32\u0E22","\u0E08\u0E38\u0E14\u0E14\u0E35","\u0E08\u0E38\u0E14\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E08\u0E38\u0E14\u0E22\u0E37\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E08\u0E48\u0E32\u0E22","\u0E08\u0E49\u0E32\u0E07","\u0E09\u0E01\u0E09\u0E27\u0E22","\u0E09\u0E1A\u0E31\u0E1A","\u0E09\u0E25\u0E32\u0E01","\u0E09\u0E31\u0E19","\u0E09\u0E32\u0E01","\u0E09\u0E38\u0E01\u0E40\u0E09\u0E34\u0E19","\u0E09\u0E49\u0E2D\u0E42\u0E01\u0E07","\u0E0A\u0E01\u0E15\u0E48\u0E2D\u0E22","\u0E0A\u0E14\u0E40\u0E0A\u0E22","\u0E0A\u0E14\u0E43\u0E0A\u0E49","\u0E0A\u0E19","\u0E0A\u0E19\u0E1A\u0E17","\u0E0A\u0E19\u0E30","\u0E0A\u0E19\u0E30\u0E40\u0E25\u0E34\u0E28","\u0E0A\u0E21","\u0E0A\u0E21\u0E23\u0E21","\u0E0A\u0E21\u0E40\u0E0A\u0E22","\u0E0A\u0E23\u0E32","\u0E0A\u0E25\u0E1A\u0E38\u0E23\u0E35","\u0E0A\u0E27\u0E19","\u0E0A\u0E2D\u0E1A","\u0E0A\u0E30\u0E15\u0E32","\u0E0A\u0E30\u0E25\u0E2D","\u0E0A\u0E31\u0E01\u0E0A\u0E49\u0E32","\u0E0A\u0E31\u0E01\u0E1E\u0E23\u0E30","\u0E0A\u0E31\u0E14","\u0E0A\u0E31\u0E14\u0E40\u0E08\u0E19","\u0E0A\u0E31\u0E19","\u0E0A\u0E31\u0E48\u0E07\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E0A\u0E31\u0E48\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07","\u0E0A\u0E31\u0E49\u0E19","\u0E0A\u0E31\u0E49\u0E19\u0E15\u0E49\u0E19","\u0E0A\u0E32\u0E15\u0E23\u0E35","\u0E0A\u0E32\u0E15\u0E34","\u0E0A\u0E32\u0E15\u0E34\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E0A\u0E32\u0E1A\u0E39","\u0E0A\u0E32\u0E22","\u0E0A\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07","\u0E0A\u0E32\u0E22\u0E41\u0E14\u0E19","\u0E0A\u0E32\u0E23\u0E4C\u0E08","\u0E0A\u0E32\u0E27","\u0E0A\u0E32\u0E27\u0E19\u0E32","\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19","\u0E0A\u0E32\u0E27\u0E2A\u0E27\u0E19","\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E0A\u0E32\u0E27\u0E44\u0E17\u0E22","\u0E0A\u0E33\u0E23\u0E30","\u0E0A\u0E33\u0E23\u0E38\u0E14","\u0E0A\u0E34\u0E07\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E0A\u0E34\u0E49\u0E19","\u0E0A\u0E35\u0E15","\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E","\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E0A\u0E35\u0E49","\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E0A\u0E35\u0E49\u0E19\u0E33","\u0E0A\u0E35\u0E49\u0E41\u0E08\u0E07","\u0E0A\u0E37\u0E48\u0E19\u0E0A\u0E2D\u0E1A","\u0E0A\u0E37\u0E48\u0E2D","\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0A\u0E38\u0E14","\u0E0A\u0E38\u0E21\u0E0A\u0E19","\u0E0A\u0E38\u0E21\u0E19\u0E38\u0E21","\u0E0A\u0E48\u0E27\u0E07","\u0E0A\u0E48\u0E27\u0E07\u0E19\u0E35\u0E49","\u0E0A\u0E48\u0E27\u0E07\u0E2B\u0E25\u0E31\u0E07","\u0E0A\u0E48\u0E27\u0E22","\u0E0A\u0E48\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E0A\u0E48\u0E2D\u0E07","\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E32\u0E07","\u0E0A\u0E48\u0E32\u0E07","\u0E0A\u0E49\u0E32","\u0E0A\u0E49\u0E33","\u0E0B\u0E1A\u0E40\u0E0B\u0E32","\u0E0B\u0E2D\u0E1F\u0E15\u0E4C","\u0E0B\u0E2D\u0E22","\u0E0B\u0E31\u0E07","\u0E0B\u0E35\u0E23\u0E35\u0E2A\u0E4C","\u0E0B\u0E36\u0E48\u0E07","\u0E0B\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E0B\u0E37\u0E48\u0E2D\u0E2A\u0E31\u0E15\u0E22\u0E4C","\u0E0B\u0E37\u0E49\u0E2D","\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E32\u0E22","\u0E0B\u0E37\u0E49\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0B\u0E38\u0E1A\u0E0B\u0E34\u0E1A","\u0E0B\u0E48\u0E2D\u0E19","\u0E0B\u0E48\u0E2D\u0E21","\u0E0B\u0E49\u0E2D\u0E19","\u0E0B\u0E49\u0E2D\u0E21","\u0E0B\u0E49\u0E32\u0E22","\u0E0B\u0E49\u0E33","\u0E0B\u0E49\u0E33\u0E0A\u0E31\u0E49\u0E19","\u0E0B\u0E49\u0E33\u0E40\u0E15\u0E34\u0E21","\u0E0D\u0E31\u0E15\u0E15\u0E34","\u0E0D\u0E32\u0E15\u0E34","\u0E0D\u0E35\u0E48\u0E1B\u0E38\u0E48\u0E19","\u0E0E\u0E35\u0E01\u0E32","\u0E10\u0E32\u0E19","\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E10\u0E32\u0E19\u0E30","\u0E14\u0E19\u0E15\u0E23\u0E35","\u0E14\u0E27\u0E07","\u0E14\u0E27\u0E07\u0E14\u0E32\u0E27","\u0E14\u0E2D\u0E01\u0E1C\u0E25","\u0E14\u0E2D\u0E01\u0E40\u0E1A\u0E35\u0E49\u0E22","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49","\u0E14\u0E2D\u0E22","\u0E14\u0E31\u0E07","\u0E14\u0E31\u0E07\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E14\u0E31\u0E49\u0E07\u0E40\u0E14\u0E34\u0E21","\u0E14\u0E32\u0E23\u0E13\u0E35","\u0E14\u0E32\u0E25\u0E42\u0E17\u0E2A\u0E30","\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E14\u0E33","\u0E14\u0E33\u0E23\u0E07","\u0E14\u0E33\u0E23\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25","\u0E14\u0E34\u0E1A","\u0E14\u0E35","\u0E14\u0E35\u0E01\u0E27\u0E48\u0E32","\u0E14\u0E35\u0E02\u0E36\u0E49\u0E19","\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E14\u0E35\u0E08\u0E23\u0E34\u0E07","\u0E14\u0E35\u0E21\u0E32\u0E01","\u0E14\u0E35\u0E41\u0E15\u0E48","\u0E14\u0E36\u0E01","\u0E14\u0E36\u0E07\u0E14\u0E39\u0E14","\u0E14\u0E37\u0E48\u0E21","\u0E14\u0E38\u0E25\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E14\u0E39","\u0E14\u0E39\u0E01\u0E48\u0E2D\u0E19","\u0E14\u0E39\u0E16\u0E39\u0E01","\u0E14\u0E39\u0E41\u0E25","\u0E14\u0E48\u0E27\u0E19","\u0E14\u0E48\u0E32","\u0E14\u0E48\u0E32\u0E17\u0E2D","\u0E14\u0E48\u0E32\u0E19","\u0E14\u0E49\u0E27\u0E22","\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E14\u0E49\u0E2D\u0E22","\u0E14\u0E49\u0E32\u0E19","\u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07","\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E15\u0E01","\u0E15\u0E01\u0E25\u0E07","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E2D\u0E07","\u0E15\u0E19","\u0E15\u0E19\u0E40\u0E2D\u0E07","\u0E15\u0E23\u0E07","\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E23\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E15\u0E23\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E15\u0E23\u0E07\u0E44\u0E2B\u0E19","\u0E15\u0E23\u0E27\u0E08","\u0E15\u0E23\u0E27\u0E08\u0E01\u0E32\u0E23","\u0E15\u0E23\u0E27\u0E08\u0E02\u0E48\u0E32\u0E27","\u0E15\u0E23\u0E27\u0E08\u0E04\u0E49\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E08\u0E31\u0E1A","\u0E15\u0E23\u0E27\u0E08\u0E14\u0E39","\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A","\u0E15\u0E23\u0E32","\u0E15\u0E23\u0E32\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E23\u0E32\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E15\u0E25\u0E2D\u0E14","\u0E15\u0E25\u0E2D\u0E14\u0E08\u0E19","\u0E15\u0E25\u0E2D\u0E14\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E15\u0E25\u0E2D\u0E14\u0E21\u0E32","\u0E15\u0E25\u0E2D\u0E14\u0E44\u0E1B","\u0E15\u0E25\u0E32\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E19\u0E31\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E2A\u0E14","\u0E15\u0E2D\u0E19","\u0E15\u0E2D\u0E19\u0E04\u0E48\u0E33","\u0E15\u0E2D\u0E19\u0E17\u0E35\u0E48","\u0E15\u0E2D\u0E19\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49","\u0E15\u0E2D\u0E19\u0E41\u0E23\u0E01","\u0E15\u0E2D\u0E1A","\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A","\u0E15\u0E2D\u0E1A\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01","\u0E15\u0E30\u0E40\u0E20\u0E32","\u0E15\u0E30\u0E42\u0E01\u0E19","\u0E15\u0E31\u0E01\u0E1A\u0E32\u0E15\u0E23","\u0E15\u0E31\u0E14","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D\u0E20\u0E32\u0E1E","\u0E15\u0E31\u0E14\u0E1C\u0E48\u0E32\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E43\u0E08","\u0E15\u0E31\u0E14\u0E40\u0E22\u0E47\u0E1A","\u0E15\u0E31\u0E27","\u0E15\u0E31\u0E27\u0E08\u0E23\u0E34\u0E07","\u0E15\u0E31\u0E27\u0E16\u0E31\u0E07","\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E15\u0E31\u0E27\u0E1C\u0E39\u0E49","\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E15\u0E31\u0E27\u0E40\u0E23\u0E32","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07","\u0E15\u0E31\u0E27\u0E41\u0E17\u0E19","\u0E15\u0E31\u0E49\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32","\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E15\u0E31\u0E49\u0E07\u0E15\u0E23\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48","\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E15\u0E31\u0E4B\u0E27","\u0E15\u0E32","\u0E15\u0E32\u0E0A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E19","\u0E15\u0E32\u0E21","\u0E15\u0E32\u0E21\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E15\u0E32\u0E21\u0E10\u0E32\u0E19\u0E30","\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27","\u0E15\u0E32\u0E21\u0E17\u0E35\u0E48","\u0E15\u0E32\u0E21\u0E1B\u0E01\u0E15\u0E34","\u0E15\u0E32\u0E21\u0E21\u0E32","\u0E15\u0E32\u0E21\u0E23\u0E2D\u0E22","\u0E15\u0E32\u0E21\u0E24\u0E14\u0E39\u0E01\u0E32\u0E25","\u0E15\u0E32\u0E21\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E15\u0E32\u0E21\u0E2D\u0E33\u0E40\u0E20\u0E2D\u0E43\u0E08","\u0E15\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E32\u0E21\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E15\u0E32\u0E21\u0E43\u0E08","\u0E15\u0E32\u0E22","\u0E15\u0E32\u0E23\u0E32\u0E07","\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E15\u0E33\u0E2B\u0E19\u0E34","\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07","\u0E15\u0E34\u0E14","\u0E15\u0E34\u0E14\u0E01\u0E31\u0E1A","\u0E15\u0E34\u0E14\u0E04\u0E38\u0E01","\u0E15\u0E34\u0E14\u0E15\u0E31\u0E27","\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E34\u0E14\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E15\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E15\u0E34\u0E14\u0E1B\u0E49\u0E32\u0E22","\u0E15\u0E34\u0E21\u0E2D\u0E23\u0E4C","\u0E15\u0E34\u0E27","\u0E15\u0E34\u0E4A\u0E01","\u0E15\u0E34\u0E4A\u0E01\u0E15\u0E47\u0E2D\u0E01","\u0E15\u0E35","\u0E15\u0E35\u0E04\u0E27\u0E32\u0E21","\u0E15\u0E35\u0E15\u0E23\u0E32","\u0E15\u0E35\u0E19\u0E08\u0E01","\u0E15\u0E35\u0E23\u0E32\u0E04\u0E32","\u0E15\u0E36\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E23\u0E30\u0E2B\u0E19\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E31\u0E27","\u0E15\u0E38\u0E25\u0E32\u0E01\u0E32\u0E23","\u0E15\u0E48\u0E2D","\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E2D\u0E15\u0E49\u0E32\u0E19","\u0E15\u0E48\u0E2D\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E48\u0E2D\u0E21\u0E32","\u0E15\u0E48\u0E2D\u0E22\u0E2D\u0E14","\u0E15\u0E48\u0E2D\u0E23\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E2B\u0E19\u0E49\u0E32","\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E15\u0E48\u0E2D\u0E44\u0E1B","\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E19\u0E35\u0E49","\u0E15\u0E48\u0E32\u0E07","\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E15\u0E48\u0E32\u0E07\u0E27\u0E31\u0E22","\u0E15\u0E48\u0E33\u0E01\u0E27\u0E48\u0E32","\u0E15\u0E49\u0E19","\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E15\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E15\u0E49\u0E19\u0E17\u0E38\u0E19","\u0E15\u0E49\u0E19\u0E19\u0E49\u0E33","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0E15\u0E49\u0E2D\u0E07","\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23","\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21","\u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E16\u0E19\u0E19","\u0E16\u0E25\u0E2D\u0E01","\u0E16\u0E27\u0E32\u0E22","\u0E16\u0E2D\u0E14\u0E16\u0E2D\u0E19","\u0E16\u0E2D\u0E19\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E16\u0E2D\u0E19\u0E15\u0E31\u0E27","\u0E16\u0E2D\u0E22","\u0E16\u0E2D\u0E22\u0E23\u0E16","\u0E16\u0E31\u0E07","\u0E16\u0E31\u0E14\u0E44\u0E1B","\u0E16\u0E32\u0E21","\u0E16\u0E32\u0E27\u0E23","\u0E16\u0E34\u0E48\u0E19","\u0E16\u0E35\u0E48","\u0E16\u0E36\u0E07","\u0E16\u0E36\u0E07\u0E41\u0E01\u0E48\u0E01\u0E23\u0E23\u0E21","\u0E16\u0E37\u0E2D","\u0E16\u0E37\u0E2D\u0E27\u0E48\u0E32","\u0E16\u0E37\u0E2D\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E16\u0E37\u0E2D\u0E2B\u0E38\u0E49\u0E19","\u0E16\u0E37\u0E2D\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E16\u0E37\u0E2D\u0E40\u0E1B\u0E47\u0E19","\u0E16\u0E38\u0E07","\u0E16\u0E38\u0E07\u0E1E\u0E25\u0E32\u0E2A\u0E15\u0E34\u0E01","\u0E16\u0E39\u0E01","\u0E16\u0E39\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E16\u0E39\u0E01\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E16\u0E39\u0E01\u0E08\u0E31\u0E1A","\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07","\u0E16\u0E39\u0E01\u0E17\u0E35\u0E48","\u0E16\u0E39\u0E01\u0E1B\u0E23\u0E31\u0E1A","\u0E16\u0E48\u0E27\u0E07","\u0E16\u0E48\u0E27\u0E07\u0E14\u0E38\u0E25","\u0E16\u0E48\u0E32\u0E22","\u0E16\u0E48\u0E32\u0E22\u0E17\u0E2D\u0E14","\u0E16\u0E48\u0E32\u0E22\u0E20\u0E32\u0E1E","\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B","\u0E16\u0E49\u0E2D\u0E22\u0E04\u0E33","\u0E16\u0E49\u0E32","\u0E17\u0E14","\u0E17\u0E14\u0E25\u0E2D\u0E07","\u0E17\u0E19","\u0E17\u0E19\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21","\u0E17\u0E1A\u0E17\u0E27\u0E19","\u0E17\u0E23\u0E07","\u0E17\u0E23\u0E07\u0E1C\u0E21","\u0E17\u0E23\u0E21\u0E32\u0E19","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E32\u0E01\u0E23","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E17\u0E23\u0E32\u0E1A","\u0E17\u0E24\u0E29\u0E0E\u0E35","\u0E17\u0E27\u0E07\u0E16\u0E32\u0E21","\u0E17\u0E27\u0E34\u0E20\u0E32\u0E04\u0E35","\u0E17\u0E28\u0E19\u0E34\u0E22\u0E21","\u0E17\u0E28\u0E27\u0E23\u0E23\u0E29","\u0E17\u0E2B\u0E32\u0E23","\u0E17\u0E2D","\u0E17\u0E2D\u0E07\u0E04\u0E33","\u0E17\u0E2D\u0E1C\u0E49\u0E32","\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E17\u0E30\u0E40\u0E25","\u0E17\u0E30\u0E40\u0E25\u0E32\u0E30","\u0E17\u0E31\u0E01","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E17\u0E31\u0E01\u0E17\u0E49\u0E27\u0E07","\u0E17\u0E31\u0E01\u0E29\u0E30","\u0E17\u0E31\u0E14\u0E17\u0E32\u0E19","\u0E17\u0E31\u0E19","\u0E17\u0E31\u0E19\u0E17\u0E35","\u0E17\u0E31\u0E19\u0E2A\u0E21\u0E31\u0E22","\u0E17\u0E31\u0E1A","\u0E17\u0E31\u0E1A\u0E0B\u0E49\u0E2D\u0E19","\u0E17\u0E31\u0E28\u0E19\u0E04\u0E15\u0E34","\u0E17\u0E31\u0E28\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E31\u0E48\u0E27","\u0E17\u0E31\u0E48\u0E27\u0E16\u0E36\u0E07","\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01","\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E17\u0E31\u0E49\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E37\u0E19","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E17\u0E32\u0E07","\u0E17\u0E32\u0E07\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23","\u0E17\u0E32\u0E07\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E17\u0E32\u0E07\u0E15\u0E23\u0E07","\u0E17\u0E32\u0E07\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E17\u0E32\u0E07\u0E2D\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E2D\u0E32\u0E0D\u0E32","\u0E17\u0E32\u0E07\u0E2D\u0E49\u0E2D\u0E21","\u0E17\u0E32\u0E07\u0E40\u0E02\u0E49\u0E32","\u0E17\u0E32\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E17\u0E32\u0E22\u0E32\u0E17","\u0E17\u0E32\u0E23\u0E01","\u0E17\u0E32\u0E2A","\u0E17\u0E33","\u0E17\u0E33\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E17\u0E33\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E31\u0E01","\u0E17\u0E33\u0E0B\u0E49\u0E33","\u0E17\u0E33\u0E14\u0E35","\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E17\u0E33\u0E15\u0E48\u0E2D","\u0E17\u0E33\u0E19\u0E32","\u0E17\u0E33\u0E1A\u0E38\u0E0D","\u0E17\u0E33\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E17\u0E33\u0E1C\u0E34\u0E14","\u0E17\u0E33\u0E21\u0E32\u0E2B\u0E32\u0E01\u0E34\u0E19","\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E17\u0E33\u0E25\u0E32\u0E22","\u0E17\u0E33\u0E2A\u0E27\u0E19","\u0E17\u0E33\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E17\u0E33\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E17\u0E33\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E17\u0E33\u0E40\u0E19\u0E35\u0E22\u0E1A\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E17\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E17\u0E33\u0E40\u0E25","\u0E17\u0E33\u0E40\u0E27\u0E23","\u0E17\u0E33\u0E43\u0E2B\u0E49","\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E33\u0E44\u0E14\u0E49","\u0E17\u0E33\u0E44\u0E21","\u0E17\u0E34\u0E28","\u0E17\u0E34\u0E28\u0E17\u0E32\u0E07","\u0E17\u0E34\u0E49\u0E07","\u0E17\u0E35\u0E21","\u0E17\u0E35\u0E25\u0E30","\u0E17\u0E35\u0E25\u0E30\u0E19\u0E49\u0E2D\u0E22","\u0E17\u0E35\u0E2B\u0E25\u0E31\u0E07","\u0E17\u0E35\u0E44\u0E23","\u0E17\u0E35\u0E48","\u0E17\u0E35\u0E48\u0E08\u0E23\u0E34\u0E07","\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E17\u0E35\u0E48\u0E08\u0E31\u0E1A","\u0E17\u0E35\u0E48\u0E14\u0E34\u0E19","\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E01","\u0E17\u0E35\u0E48\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E23\u0E27\u0E21","\u0E17\u0E35\u0E48\u0E23\u0E30\u0E25\u0E36\u0E01","\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A","\u0E17\u0E35\u0E48\u0E27\u0E31\u0E14","\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32","\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14","\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A","\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E17\u0E35\u0E48\u0E42\u0E25\u0E48\u0E07","\u0E17\u0E35\u0E48\u0E43\u0E14","\u0E17\u0E35\u0E48\u0E44\u0E2B\u0E19","\u0E17\u0E38","\u0E17\u0E38\u0E01","\u0E17\u0E38\u0E01\u0E04\u0E19","\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E17\u0E38\u0E01\u0E17\u0E35\u0E48","\u0E17\u0E38\u0E01\u0E1B\u0E35","\u0E17\u0E38\u0E01\u0E1D\u0E48\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E23\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19","\u0E17\u0E38\u0E01\u0E2A\u0E34\u0E48\u0E07","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E17\u0E38\u0E01\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E17\u0E38\u0E15\u0E34\u0E22\u0E20\u0E39\u0E21\u0E34","\u0E17\u0E38\u0E19","\u0E17\u0E38\u0E19\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32","\u0E17\u0E38\u0E48\u0E21","\u0E17\u0E39\u0E1A","\u0E17\u0E48\u0E2D\u0E07\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E17\u0E48\u0E32","\u0E17\u0E48\u0E32\u0E19","\u0E17\u0E49\u0E2D\u0E07","\u0E17\u0E49\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E17\u0E49\u0E2D\u0E07\u0E16\u0E34\u0E48\u0E19","\u0E17\u0E49\u0E32\u0E17\u0E32\u0E22","\u0E17\u0E49\u0E32\u0E22","\u0E18\u0E07","\u0E18\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E19","\u0E18\u0E19\u0E32","\u0E18\u0E23","\u0E18\u0E23\u0E23\u0E21","\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E23\u0E23\u0E21\u0E14\u0E32","\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21","\u0E18\u0E31\u0E19\u0E27\u0E32\u0E04\u0E21","\u0E18\u0E33\u0E23\u0E07","\u0E18\u0E38\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E18\u0E38\u0E23\u0E30","\u0E19\u0E04\u0E23","\u0E19\u0E17\u0E23\u0E4C","\u0E19\u0E21\u0E31\u0E2A\u0E01\u0E32\u0E23","\u0E19\u0E27\u0E14","\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E01","\u0E19\u0E2D\u0E01\u0E40\u0E27\u0E25\u0E32","\u0E19\u0E2D\u0E19","\u0E19\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E23\u0E4C\u0E40\u0E27\u0E22\u0E4C","\u0E19\u0E30","\u0E19\u0E31\u0E01","\u0E19\u0E31\u0E01\u0E01\u0E32\u0E23\u0E17\u0E39\u0E15","\u0E19\u0E31\u0E01\u0E01\u0E35\u0E2C\u0E32","\u0E19\u0E31\u0E01\u0E02\u0E31\u0E15\u0E24\u0E01\u0E29\u0E4C","\u0E19\u0E31\u0E01\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E19\u0E31\u0E01\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E19\u0E31\u0E01\u0E2A\u0E37\u0E1A","\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E19\u0E31\u0E14","\u0E19\u0E31\u0E19\u0E17\u0E19\u0E32\u0E01\u0E32\u0E23","\u0E19\u0E31\u0E1A","\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E19\u0E31\u0E48\u0E07","\u0E19\u0E31\u0E49\u0E19","\u0E19\u0E32\u0E07","\u0E19\u0E32\u0E07\u0E2A\u0E32\u0E27","\u0E19\u0E32\u0E17\u0E35","\u0E19\u0E32\u0E19","\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25","\u0E19\u0E32\u0E22","\u0E19\u0E32\u0E22\u0E01","\u0E19\u0E32\u0E22\u0E01\u0E2F","\u0E19\u0E32\u0E22\u0E01\u0E40\u0E17\u0E28\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E19\u0E32\u0E22\u0E08\u0E49\u0E32\u0E07","\u0E19\u0E32\u0E22\u0E17\u0E2B\u0E32\u0E23","\u0E19\u0E32\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E19\u0E33","\u0E19\u0E33\u0E21\u0E32","\u0E19\u0E33\u0E44\u0E1B\u0E2A\u0E39\u0E48","\u0E19\u0E33\u0E44\u0E1B\u0E43\u0E0A\u0E49","\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E19\u0E34\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E19\u0E34\u0E15\u0E34\u0E23\u0E31\u0E10","\u0E19\u0E34\u0E17\u0E23\u0E23\u0E28\u0E01\u0E32\u0E23","\u0E19\u0E34\u0E17\u0E32\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E19\u0E34\u0E22\u0E21","\u0E19\u0E34\u0E22\u0E32\u0E21","\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E19\u0E34\u0E2A\u0E34\u0E15","\u0E19\u0E34\u0E48\u0E07","\u0E19\u0E34\u0E48\u0E07\u0E40\u0E09\u0E22","\u0E19\u0E35\u0E49","\u0E19\u0E36\u0E01\u0E16\u0E36\u0E07","\u0E19\u0E42\u0E22\u0E1A\u0E32\u0E22","\u0E19\u0E48\u0E32","\u0E19\u0E48\u0E32\u0E19","\u0E19\u0E48\u0E32\u0E19\u0E19\u0E49\u0E33","\u0E19\u0E48\u0E32\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E19\u0E48\u0E32\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E19\u0E48\u0E32\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E07","\u0E19\u0E49\u0E2D\u0E07\u0E0A\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E22","\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32","\u0E19\u0E49\u0E2D\u0E22\u0E25\u0E07","\u0E19\u0E49\u0E33","\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21","\u0E19\u0E49\u0E33\u0E1B\u0E23\u0E30\u0E1B\u0E32","\u0E19\u0E49\u0E33\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E19\u0E49\u0E33\u0E1D\u0E19","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E49\u0E32","\u0E1A\u0E17","\u0E1A\u0E17\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E1A\u0E17\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E1A\u0E17\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E1A\u0E19","\u0E1A\u0E23\u0E23\u0E08\u0E38","\u0E1A\u0E23\u0E23\u0E17\u0E31\u0E14\u0E10\u0E32\u0E19","\u0E1A\u0E23\u0E23\u0E1E\u0E1A\u0E38\u0E23\u0E38\u0E29","\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E1A\u0E23\u0E23\u0E25\u0E38\u0E19\u0E34\u0E15\u0E34\u0E20\u0E32\u0E27\u0E30","\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1A\u0E23\u0E34\u0E1A\u0E17","\u0E1A\u0E23\u0E34\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17","\u0E1A\u0E23\u0E34\u0E2A\u0E38\u0E17\u0E18\u0E34\u0E4C","\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E40\u0E27\u0E13","\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1A\u0E25\u0E39\u0E17\u0E39\u0E18","\u0E1A\u0E25\u0E47\u0E2D\u0E01","\u0E1A\u0E27\u0E0A","\u0E1A\u0E2D","\u0E1A\u0E2D\u0E01","\u0E1A\u0E2D\u0E01\u0E15\u0E48\u0E2D","\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E1A\u0E2D\u0E25","\u0E1A\u0E2D\u0E2A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A\u0E43\u0E0A\u0E49","\u0E1A\u0E31\u0E0D\u0E0A\u0E35","\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E31\u0E15\u0E23","\u0E1A\u0E31\u0E19","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","\u0E1A\u0E31\u0E19\u0E44\u0E14","\u0E1A\u0E31\u0E27","\u0E1A\u0E31\u0E49\u0E07\u0E44\u0E1F","\u0E1A\u0E32\u0E07","\u0E1A\u0E32\u0E07\u0E04\u0E19","\u0E1A\u0E32\u0E07\u0E23\u0E32\u0E22","\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19","\u0E1A\u0E32\u0E07\u0E41\u0E2B\u0E48\u0E07","\u0E1A\u0E32\u0E14\u0E40\u0E08\u0E47\u0E1A","\u0E1A\u0E32\u0E17","\u0E1A\u0E32\u0E17\u0E20\u0E32\u0E04","\u0E1A\u0E34\u0E14\u0E32","\u0E1A\u0E38\u0E01\u0E23\u0E38\u0E01","\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E1A\u0E38\u0E04\u0E25\u0E32\u0E01\u0E23","\u0E1A\u0E38\u0E04\u0E25\u0E34\u0E01\u0E20\u0E32\u0E1E","\u0E1A\u0E38\u0E0D","\u0E1A\u0E38\u0E15\u0E23","\u0E1A\u0E38\u0E1A","\u0E1A\u0E38\u0E1E\u0E01\u0E32\u0E23\u0E35","\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E1A\u0E48\u0E19","\u0E1A\u0E48\u0E19\u0E27\u0E48\u0E32","\u0E1A\u0E48\u0E2D\u0E22","\u0E1A\u0E48\u0E2D\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E1A\u0E49\u0E32\u0E07","\u0E1A\u0E49\u0E32\u0E19","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1A\u0E4A\u0E2D\u0E1A","\u0E1B\u0E01","\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1B\u0E01\u0E15\u0E34","\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E01\u0E41\u0E02\u0E47\u0E07","\u0E1B\u0E0F\u0E34\u0E0D\u0E0D\u0E32","\u0E1B\u0E0F\u0E34\u0E17\u0E34\u0E19","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34\u0E15\u0E19","\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E1B\u0E0F\u0E34\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18","\u0E1B\u0E10\u0E21\u0E20\u0E39\u0E21\u0E34","\u0E1B\u0E19","\u0E1B\u0E19\u0E40\u0E1B\u0E37\u0E49\u0E2D\u0E19","\u0E1B\u0E21","\u0E1B\u0E23\u0E19\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E43\u0E0A\u0E49","\u0E1B\u0E23\u0E30\u0E04\u0E2D\u0E07","\u0E1B\u0E23\u0E30\u0E08\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E1B\u0E35","\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E01\u0E23","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E04\u0E21","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E19","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E21\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E1B\u0E23\u0E30\u0E13\u0E32\u0E21","\u0E1B\u0E23\u0E30\u0E15\u0E39","\u0E1B\u0E23\u0E30\u0E16\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E17\u0E49\u0E27\u0E07","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19\u0E32\u0E18\u0E34\u0E1A\u0E14\u0E35","\u0E1B\u0E23\u0E30\u0E1E\u0E24\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E20\u0E32\u0E2A","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E1B\u0E23\u0E30\u0E21\u0E38\u0E02","\u0E1B\u0E23\u0E30\u0E22\u0E38\u0E01\u0E15\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E1A","\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14","\u0E1B\u0E23\u0E30\u0E2B\u0E32\u0E23\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E1B\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19","\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E1B\u0E23\u0E30\u0E40\u0E1E\u0E13\u0E35","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E1B\u0E23\u0E30\u0E40\u0E21\u0E34\u0E19","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E04","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1B\u0E23\u0E31\u0E0A\u0E0D\u0E32","\u0E1B\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E38\u0E07","\u0E1B\u0E23\u0E32\u0E01\u0E0F","\u0E1B\u0E23\u0E32\u0E0A\u0E0D\u0E4C","\u0E1B\u0E23\u0E32\u0E1A\u0E1B\u0E23\u0E32\u0E21","\u0E1B\u0E23\u0E32\u0E28\u0E08\u0E32\u0E01","\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E25\u0E2D\u0E14\u0E20\u0E31\u0E22","\u0E1B\u0E25\u0E2D\u0E21","\u0E1B\u0E25\u0E32","\u0E1B\u0E25\u0E32\u0E22","\u0E1B\u0E25\u0E39\u0E01","\u0E1B\u0E25\u0E39\u0E01\u0E1B\u0E48\u0E32","\u0E1B\u0E25\u0E39\u0E01\u0E1D\u0E31\u0E07","\u0E1B\u0E25\u0E48\u0E2D\u0E22","\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E21\u0E37\u0E2D","\u0E1B\u0E27\u0E07\u0E0A\u0E19","\u0E1B\u0E2D\u0E01","\u0E1B\u0E2D\u0E14","\u0E1B\u0E31\u0E08\u0E08\u0E31\u0E22","\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E1B\u0E31\u0E14","\u0E1B\u0E31\u0E48\u0E19","\u0E1B\u0E32","\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49","\u0E1B\u0E34\u0E14","\u0E1B\u0E34\u0E14\u0E15\u0E32\u0E22","\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32","\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E1B\u0E34\u0E48\u0E19","\u0E1B\u0E35","\u0E1B\u0E35\u0E01\u0E48\u0E2D\u0E19","\u0E1B\u0E35\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E35\u0E19","\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48","\u0E1B\u0E38\u0E48\u0E21","\u0E1B\u0E38\u0E4B\u0E22","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32\u0E15\u0E32\u0E22\u0E32\u0E22","\u0E1B\u0E48\u0E27\u0E22","\u0E1B\u0E48\u0E32","\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","\u0E1B\u0E49\u0E2D\u0E21","\u0E1B\u0E49\u0E32\u0E22","\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07","\u0E1B\u0E4A\u0E2D\u0E1B","\u0E1C\u0E21","\u0E1C\u0E25","\u0E1C\u0E25\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E1C\u0E25\u0E07\u0E32\u0E19","\u0E1C\u0E25\u0E14\u0E35","\u0E1C\u0E25\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E1C\u0E25\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1C\u0E25\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E1E\u0E25\u0E2D\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E1C\u0E25\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E1C\u0E25\u0E31\u0E01","\u0E1C\u0E25\u0E31\u0E01\u0E14\u0E31\u0E19","\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E40\u0E2A\u0E35\u0E22","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E1C\u0E2A\u0E21\u0E1C\u0E2A\u0E32\u0E19","\u0E1C\u0E31\u0E01","\u0E1C\u0E31\u0E07","\u0E1C\u0E34","\u0E1C\u0E34\u0E14","\u0E1C\u0E34\u0E14\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1C\u0E34\u0E14\u0E17\u0E32\u0E07","\u0E1C\u0E34\u0E14\u0E17\u0E35\u0E48","\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E1C\u0E35","\u0E1C\u0E39\u0E01","\u0E1C\u0E39\u0E01\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E1C\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E1C\u0E39\u0E49\u0E02\u0E31\u0E1A\u0E02\u0E35\u0E48","\u0E1C\u0E39\u0E49\u0E02\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E04\u0E19","\u0E1C\u0E39\u0E49\u0E04\u0E49\u0E32","\u0E1C\u0E39\u0E49\u0E0A\u0E19\u0E30","\u0E1C\u0E39\u0E49\u0E0A\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E49\u0E0A\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E0B\u0E37\u0E49\u0E2D","\u0E1C\u0E39\u0E49\u0E14\u0E39","\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25","\u0E1C\u0E39\u0E49\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E1C\u0E39\u0E49\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E1C\u0E39\u0E49\u0E15\u0E49\u0E2D\u0E07\u0E2B\u0E32","\u0E1C\u0E39\u0E49\u0E17\u0E23\u0E07","\u0E1C\u0E39\u0E49\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E19\u0E33","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E31\u0E0D\u0E0A\u0E32","\u0E1C\u0E39\u0E49\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E1C\u0E39\u0E49\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E1C\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E1C\u0E39\u0E49\u0E23\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E1C\u0E39\u0E49\u0E25\u0E35\u0E49\u0E20\u0E31\u0E22","\u0E1C\u0E39\u0E49\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E1C\u0E39\u0E49\u0E2A\u0E37\u0E1A\u0E2A\u0E31\u0E19\u0E14\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E2B\u0E0D\u0E34\u0E07","\u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E2D\u0E37\u0E48\u0E19","\u0E1C\u0E39\u0E49\u0E2D\u0E48\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E40\u0E0A\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E12\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E22\u0E32\u0E27\u0E4C","\u0E1C\u0E39\u0E49\u0E40\u0E2A\u0E19\u0E2D","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19\u0E23\u0E32\u0E29\u0E0E\u0E23","\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49","\u0E1C\u0E39\u0E49\u0E43\u0E14","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E0D\u0E48","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E49","\u0E1C\u0E48\u0E2D\u0E19","\u0E1C\u0E48\u0E2D\u0E19\u0E0A\u0E33\u0E23\u0E30","\u0E1C\u0E48\u0E32\u0E15\u0E31\u0E14","\u0E1C\u0E48\u0E32\u0E19","\u0E1C\u0E48\u0E32\u0E19\u0E23\u0E32\u0E04\u0E32","\u0E1C\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E02\u0E32\u0E27\u0E21\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E0B\u0E34\u0E48\u0E19","\u0E1C\u0E49\u0E32\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07","\u0E1C\u0E49\u0E32\u0E44\u0E2B\u0E21","\u0E1D\u0E19","\u0E1D\u0E31\u0E48\u0E07","\u0E1D\u0E32\u0E01","\u0E1D\u0E32\u0E22","\u0E1D\u0E36\u0E01","\u0E1D\u0E36\u0E01\u0E07\u0E32\u0E19","\u0E1D\u0E36\u0E01\u0E1D\u0E19","\u0E1D\u0E36\u0E01\u0E2D\u0E1A\u0E23\u0E21","\u0E1D\u0E37\u0E19\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1D\u0E38\u0E48\u0E19","\u0E1D\u0E48\u0E32","\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E1D\u0E48\u0E32\u0E22","\u0E1D\u0E48\u0E32\u0E22\u0E04\u0E49\u0E32\u0E19","\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E19","\u0E1E\u0E07\u0E29\u0E4C","\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E1E\u0E1A","\u0E1E\u0E22\u0E32\u0E01\u0E23\u0E13\u0E4C\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E1E\u0E22\u0E32\u0E19","\u0E1E\u0E22\u0E32\u0E22\u0E32\u0E21","\u0E1E\u0E23\u0E23\u0E04","\u0E1E\u0E23\u0E30","\u0E1E\u0E23\u0E30\u0E04\u0E38\u0E13","\u0E1E\u0E23\u0E30\u0E21\u0E2B\u0E32\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E1E\u0E23\u0E30\u0E23\u0E32\u0E0A\u0E27\u0E31\u0E07","\u0E1E\u0E23\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E1E\u0E23\u0E30\u0E2D\u0E07\u0E04\u0E4C","\u0E1E\u0E23\u0E32\u0E01","\u0E1E\u0E23\u0E49\u0E2D\u0E21","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E1A","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E2B\u0E19\u0E49\u0E32","\u0E1E\u0E24\u0E15\u0E34","\u0E1E\u0E24\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E24\u0E2B\u0E31\u0E2A\u0E1A\u0E14\u0E35","\u0E1E\u0E25","\u0E1E\u0E25\u0E30","\u0E1E\u0E25\u0E32\u0E14","\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E25\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E1E\u0E27\u0E01","\u0E1E\u0E27\u0E01\u0E1E\u0E49\u0E2D\u0E07","\u0E1E\u0E27\u0E01\u0E40\u0E23\u0E32","\u0E1E\u0E2D","\u0E1E\u0E2D\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1E\u0E2D\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E1E\u0E2D\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E1E\u0E2D\u0E43\u0E08","\u0E1E\u0E31\u0E01","\u0E1E\u0E31\u0E01\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07","\u0E1E\u0E31\u0E07","\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E1E\u0E31\u0E19\u0E18\u0E01\u0E23\u0E13\u0E35","\u0E1E\u0E32","\u0E1E\u0E32\u0E14\u0E2B\u0E31\u0E27","\u0E1E\u0E32\u0E27\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E1E\u0E34\u0E08\u0E32\u0E23\u0E13\u0E32","\u0E1E\u0E34\u0E18\u0E35","\u0E1E\u0E34\u0E19\u0E31\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E1E\u0E34\u0E1E\u0E34\u0E18\u0E20\u0E31\u0E13\u0E11\u0E4C","\u0E1E\u0E34\u0E21\u0E1E\u0E4C","\u0E1E\u0E34\u0E2A\u0E39\u0E08\u0E19\u0E4C","\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E1E\u0E35\u0E23\u0E30\u0E21\u0E34\u0E14","\u0E1E\u0E35\u0E48","\u0E1E\u0E35\u0E48\u0E0A\u0E32\u0E22","\u0E1E\u0E35\u0E48\u0E19\u0E49\u0E2D\u0E07","\u0E1E\u0E35\u0E48\u0E2A\u0E32\u0E27","\u0E1E\u0E36\u0E07","\u0E1E\u0E36\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E1E\u0E36\u0E48\u0E07","\u0E1E\u0E36\u0E48\u0E07\u0E1E\u0E32","\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48","\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E38\u0E17\u0E18\u0E21\u0E32\u0E21\u0E01\u0E30","\u0E1E\u0E38\u0E17\u0E18\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E1E\u0E38\u0E18","\u0E1E\u0E38\u0E48\u0E07","\u0E1E\u0E39\u0E14","\u0E1E\u0E39\u0E14\u0E04\u0E38\u0E22","\u0E1E\u0E39\u0E14\u0E08\u0E32","\u0E1E\u0E39\u0E14\u0E27\u0E48\u0E32","\u0E1E\u0E39\u0E14\u0E41\u0E17\u0E23\u0E01","\u0E1E\u0E48\u0E19","\u0E1E\u0E48\u0E2D","\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32","\u0E1E\u0E48\u0E2D\u0E41\u0E21\u0E48","\u0E1E\u0E49\u0E19","\u0E1F\u0E23\u0E35","\u0E1F\u0E31\u0E07","\u0E1F\u0E31\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E1F\u0E32\u0E2A\u0E0B\u0E34\u0E2A\u0E15\u0E4C","\u0E1F\u0E34\u0E25\u0E4C\u0E21","\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E1F\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E23\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E28\u0E32\u0E25","\u0E1F\u0E49\u0E2D\u0E07\u0E2B\u0E22\u0E48\u0E32","\u0E1F\u0E49\u0E32","\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E20\u0E31\u0E22","\u0E20\u0E31\u0E22\u0E1E\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E20\u0E32","\u0E20\u0E32\u0E04","\u0E20\u0E32\u0E04\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E20\u0E32\u0E04\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E32\u0E04\u0E23\u0E31\u0E10","\u0E20\u0E32\u0E04\u0E2A\u0E19\u0E32\u0E21","\u0E20\u0E32\u0E04\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E20\u0E32\u0E04\u0E35","\u0E20\u0E32\u0E04\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E20\u0E32\u0E04\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E20\u0E32\u0E04\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E20\u0E32\u0E04\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E0A\u0E19\u0E30\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E20\u0E32\u0E1E","\u0E20\u0E32\u0E1E\u0E16\u0E48\u0E32\u0E22","\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21","\u0E20\u0E32\u0E1E\u0E27\u0E32\u0E14","\u0E20\u0E32\u0E22\u0E19\u0E2D\u0E01","\u0E20\u0E32\u0E22\u0E2B\u0E25\u0E31\u0E07","\u0E20\u0E32\u0E22\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E22\u0E43\u0E19","\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08","\u0E20\u0E32\u0E23\u0E30","\u0E20\u0E32\u0E27\u0E30","\u0E20\u0E32\u0E29\u0E32","\u0E20\u0E32\u0E29\u0E32\u0E16\u0E34\u0E48\u0E19","\u0E20\u0E32\u0E29\u0E32\u0E2D\u0E31\u0E07\u0E01\u0E24\u0E29","\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22","\u0E20\u0E32\u0E29\u0E35","\u0E20\u0E32\u0E29\u0E35\u0E2D\u0E32\u0E01\u0E23","\u0E20\u0E39\u0E21\u0E34","\u0E20\u0E39\u0E21\u0E34\u0E1B\u0E31\u0E0D\u0E0D\u0E32","\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04","\u0E20\u0E39\u0E21\u0E34\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E39\u0E40\u0E02\u0E32","\u0E21\u0E01\u0E23\u0E32\u0E04\u0E21","\u0E21\u0E14","\u0E21\u0E15\u0E34","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E4C","\u0E21\u0E23\u0E14\u0E01","\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E17\u0E22\u0E32\u0E25\u0E31\u0E22","\u0E21\u0E2D\u0E07","\u0E21\u0E2D\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E21\u0E2D\u0E07\u0E27\u0E48\u0E32","\u0E21\u0E2D\u0E07\u0E40\u0E2B\u0E47\u0E19","\u0E21\u0E2D\u0E07\u0E42\u0E25\u0E01","\u0E21\u0E2D\u0E1A","\u0E21\u0E2D\u0E1A\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E2D\u0E1A\u0E43\u0E2B\u0E49","\u0E21\u0E2D\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E44\u0E0B\u0E04\u0E4C","\u0E21\u0E31\u0E01","\u0E21\u0E31\u0E18\u0E22\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32\u0E15\u0E2D\u0E19\u0E15\u0E49\u0E19","\u0E21\u0E31\u0E19","\u0E21\u0E31\u0E48\u0E19\u0E04\u0E07","\u0E21\u0E31\u0E48\u0E27","\u0E21\u0E31\u0E49\u0E07","\u0E21\u0E32","\u0E21\u0E32\u0E01","\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32","\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19","\u0E21\u0E32\u0E08\u0E32\u0E01","\u0E21\u0E32\u0E15\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E01\u0E32\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19","\u0E21\u0E32\u0E15\u0E23\u0E32","\u0E21\u0E32\u0E16\u0E36\u0E07","\u0E21\u0E32\u0E22\u0E14\u0E4C","\u0E21\u0E32\u0E23\u0E14\u0E32","\u0E21\u0E32\u0E23\u0E22\u0E32\u0E17","\u0E21\u0E32\u0E40\u0E25\u0E40\u0E0B\u0E35\u0E22","\u0E21\u0E32\u0E42\u0E14\u0E22\u0E15\u0E25\u0E2D\u0E14","\u0E21\u0E34","\u0E21\u0E34\u0E09\u0E30\u0E19\u0E31\u0E49\u0E19","\u0E21\u0E34\u0E15\u0E23","\u0E21\u0E34\u0E15\u0E23\u0E20\u0E32\u0E1E","\u0E21\u0E34\u0E15\u0E34","\u0E21\u0E34\u0E16\u0E38\u0E19\u0E32\u0E22\u0E19","\u0E21\u0E34\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E21\u0E35","\u0E21\u0E35\u0E04\u0E14\u0E35","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D","\u0E21\u0E35\u0E14","\u0E21\u0E35\u0E19\u0E32\u0E04\u0E21","\u0E21\u0E35\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E20\u0E32\u0E1E","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E21\u0E35\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E21\u0E35\u0E1C\u0E25","\u0E21\u0E35\u0E21","\u0E21\u0E35\u0E21\u0E39\u0E25","\u0E21\u0E35\u0E23\u0E30\u0E1A\u0E1A","\u0E21\u0E35\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E21\u0E35\u0E25\u0E39\u0E01","\u0E21\u0E35\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E35\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E21\u0E35\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E21\u0E35\u0E2A\u0E48\u0E27\u0E19","\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E21\u0E35\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E35\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E21\u0E35\u0E40\u0E07\u0E34\u0E19","\u0E21\u0E35\u0E40\u0E14\u0E35\u0E22","\u0E21\u0E35\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E21\u0E35\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E21\u0E35\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E21\u0E35\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E21\u0E35\u0E42\u0E17\u0E29","\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E21\u0E37\u0E2D","\u0E21\u0E37\u0E2D\u0E2A\u0E2D\u0E07","\u0E21\u0E38\u0E21","\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07","\u0E21\u0E38\u0E48\u0E07","\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32","\u0E21\u0E49\u0E32","\u0E21\u0E49\u0E32\u0E19\u0E31\u0E48\u0E07","\u0E22\u0E01","\u0E22\u0E01\u0E15\u0E31\u0E27","\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01","\u0E22\u0E2D\u0E14","\u0E22\u0E2D\u0E21","\u0E22\u0E2D\u0E21\u0E04\u0E27\u0E32\u0E21","\u0E22\u0E2D\u0E21\u0E23\u0E31\u0E1A","\u0E22\u0E30","\u0E22\u0E31\u0E01\u0E22\u0E2D\u0E01","\u0E22\u0E31\u0E07","\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E22\u0E31\u0E07\u0E04\u0E07","\u0E22\u0E31\u0E07\u0E0A\u0E35\u0E1E","\u0E22\u0E31\u0E07\u0E21\u0E35","\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E22\u0E31\u0E07\u0E44\u0E07","\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19","\u0E22\u0E32\u0E01","\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E22\u0E32\u0E21","\u0E22\u0E32\u0E22","\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E22\u0E32\u0E27","\u0E22\u0E32\u0E41\u0E1C\u0E19\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E22\u0E34\u0E19\u0E22\u0E2D\u0E21","\u0E22\u0E34\u0E48\u0E07","\u0E22\u0E36\u0E14","\u0E22\u0E36\u0E14\u0E16\u0E37\u0E2D","\u0E22\u0E37\u0E19","\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19","\u0E22\u0E37\u0E21","\u0E22\u0E37\u0E48\u0E19","\u0E22\u0E37\u0E48\u0E19\u0E04\u0E33\u0E02\u0E2D","\u0E22\u0E38\u0E04","\u0E22\u0E38\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E22\u0E38\u0E1A","\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E22\u0E38\u0E48\u0E07","\u0E22\u0E39","\u0E22\u0E42\u0E2A\u0E18\u0E23","\u0E22\u0E48\u0E2D","\u0E22\u0E48\u0E2D\u0E22","\u0E22\u0E48\u0E32","\u0E22\u0E48\u0E32\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E49\u0E2D\u0E19","\u0E22\u0E49\u0E32\u0E22","\u0E22\u0E49\u0E32\u0E22\u0E2D\u0E2D\u0E01","\u0E22\u0E49\u0E33","\u0E23\u0E13\u0E23\u0E07\u0E04\u0E4C","\u0E23\u0E14\u0E19\u0E49\u0E33\u0E14\u0E33\u0E2B\u0E31\u0E27","\u0E23\u0E16","\u0E23\u0E16\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E15\u0E34\u0E14","\u0E23\u0E16\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E23\u0E16\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E2A\u0E2D\u0E07\u0E41\u0E16\u0E27","\u0E23\u0E16\u0E42\u0E14\u0E22\u0E2A\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E32\u0E07","\u0E23\u0E27\u0E14\u0E40\u0E23\u0E47\u0E27","\u0E23\u0E27\u0E1A\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27\u0E01\u0E31\u0E19","\u0E23\u0E27\u0E21\u0E16\u0E36\u0E07","\u0E23\u0E27\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E23\u0E27\u0E21\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E23\u0E2A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E2B\u0E31\u0E2A","\u0E23\u0E2D","\u0E23\u0E2D\u0E07","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07","\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32","\u0E23\u0E2D\u0E1A","\u0E23\u0E2D\u0E1A\u0E14\u0E49\u0E32\u0E19","\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E23\u0E2D\u0E22","\u0E23\u0E2D\u0E22\u0E23\u0E49\u0E32\u0E27","\u0E23\u0E30\u0E14\u0E21\u0E17\u0E38\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E31\u0E49\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01","\u0E23\u0E30\u0E1A\u0E1A","\u0E23\u0E30\u0E1A\u0E2D\u0E1A","\u0E23\u0E30\u0E1A\u0E32\u0E22","\u0E23\u0E30\u0E1A\u0E38","\u0E23\u0E30\u0E1A\u0E38\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E30\u0E21\u0E31\u0E14\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32","\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E23\u0E31\u0E01","\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E42\u0E23\u0E04","\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E23\u0E31\u0E07\u0E40\u0E01\u0E35\u0E22\u0E08","\u0E23\u0E31\u0E07\u0E41\u0E01","\u0E23\u0E31\u0E0A\u0E01\u0E32\u0E25","\u0E23\u0E31\u0E10","\u0E23\u0E31\u0E10\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25\u0E1C\u0E2A\u0E21","\u0E23\u0E31\u0E10\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E23\u0E31\u0E10\u0E2A\u0E20\u0E32","\u0E23\u0E31\u0E10\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E23\u0E31\u0E15\u0E19\u0E42\u0E01\u0E2A\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E23\u0E31\u0E15\u0E19\u0E4C","\u0E23\u0E31\u0E1A","\u0E23\u0E31\u0E1A\u0E04\u0E37\u0E19","\u0E23\u0E31\u0E1A\u0E07\u0E32\u0E19","\u0E23\u0E31\u0E1A\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A","\u0E23\u0E31\u0E1A\u0E1F\u0E31\u0E07","\u0E23\u0E31\u0E1A\u0E20\u0E32\u0E23\u0E30","\u0E23\u0E31\u0E1A\u0E21\u0E23\u0E14\u0E01","\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E23\u0E31\u0E1A\u0E23\u0E2D\u0E07","\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E31\u0E1A\u0E2A\u0E32\u0E23\u0E20\u0E32\u0E1E","\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E0A\u0E34\u0E0D","\u0E23\u0E31\u0E1A\u0E40\u0E2B\u0E21\u0E32","\u0E23\u0E31\u0E1A\u0E42\u0E17\u0E29","\u0E23\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E23\u0E31\u0E2A","\u0E23\u0E31\u0E2A\u0E40\u0E0B\u0E35\u0E22","\u0E23\u0E31\u0E48\u0E27\u0E44\u0E2B\u0E25","\u0E23\u0E31\u0E49\u0E27","\u0E23\u0E32\u0E01","\u0E23\u0E32\u0E01\u0E10\u0E32\u0E19","\u0E23\u0E32\u0E04\u0E32","\u0E23\u0E32\u0E04\u0E32\u0E15\u0E01","\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E32\u0E0A","\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E0A\u0E01\u0E34\u0E08\u0E08\u0E32\u0E19\u0E38\u0E40\u0E1A\u0E01\u0E29\u0E32","\u0E23\u0E32\u0E0A\u0E1E\u0E34\u0E18\u0E35","\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E23\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19","\u0E23\u0E32\u0E22\u0E08\u0E48\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E32\u0E22\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E23\u0E32\u0E22\u0E1B\u0E35","\u0E23\u0E32\u0E22\u0E23\u0E31\u0E1A","\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E23\u0E32\u0E27","\u0E23\u0E33","\u0E23\u0E34","\u0E23\u0E34\u0E1A\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E23\u0E34\u0E21","\u0E23\u0E34\u0E21\u0E15\u0E25\u0E34\u0E48\u0E07","\u0E23\u0E34\u0E21\u0E16\u0E19\u0E19","\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E23\u0E35\u0E1A","\u0E23\u0E35\u0E1A\u0E14\u0E48\u0E27\u0E19","\u0E23\u0E35\u0E22\u0E4C\u0E1A\u0E19","\u0E23\u0E35\u0E27\u0E34\u0E27","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A","\u0E23\u0E35\u0E44\u0E0B\u0E40\u0E04\u0E34\u0E25","\u0E23\u0E37\u0E49\u0E2D","\u0E23\u0E38\u0E01\u0E25\u0E49\u0E33","\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07","\u0E23\u0E38\u0E21","\u0E23\u0E38\u0E48\u0E19","\u0E23\u0E38\u0E48\u0E19\u0E1E\u0E35\u0E48","\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E23\u0E39","\u0E23\u0E39\u0E1B","\u0E23\u0E39\u0E1B\u0E18\u0E23\u0E23\u0E21","\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A","\u0E23\u0E39\u0E49","\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E23\u0E39\u0E49\u0E21\u0E32\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E23\u0E48\u0E27\u0E21","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E1A","\u0E23\u0E48\u0E27\u0E21\u0E07\u0E32\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D","\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22","\u0E23\u0E48\u0E27\u0E21\u0E41\u0E23\u0E07\u0E23\u0E48\u0E27\u0E21\u0E43\u0E08","\u0E23\u0E48\u0E27\u0E21\u0E43\u0E19","\u0E23\u0E48\u0E32\u0E07","\u0E23\u0E48\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E23\u0E48\u0E33\u0E23\u0E27\u0E22\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E23\u0E49\u0E2D\u0E07","\u0E23\u0E49\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E02\u0E4C","\u0E23\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E23\u0E49\u0E2D\u0E07\u0E44\u0E2B\u0E49","\u0E23\u0E49\u0E2D\u0E19","\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30","\u0E23\u0E49\u0E32\u0E19","\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E23\u0E49\u0E32\u0E22","\u0E23\u0E49\u0E32\u0E22\u0E41\u0E23\u0E07","\u0E23\u0E49\u0E32\u0E27","\u0E24\u0E14\u0E39\u0E1D\u0E19","\u0E25\u0E07","\u0E25\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E17\u0E38\u0E19","\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E25\u0E07\u0E21\u0E15\u0E34","\u0E25\u0E07\u0E21\u0E37\u0E2D","\u0E25\u0E07\u0E21\u0E37\u0E2D\u0E17\u0E33","\u0E25\u0E07\u0E25\u0E32\u0E22\u0E21\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E41\u0E02\u0E01","\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E25\u0E14","\u0E25\u0E14\u0E23\u0E32\u0E04\u0E32","\u0E25\u0E14\u0E25\u0E07","\u0E25\u0E1A","\u0E25\u0E1A\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E1A\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E27\u0E07","\u0E25\u0E2D\u0E01","\u0E25\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E14\u0E39","\u0E25\u0E2D\u0E22","\u0E25\u0E2D\u0E22\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E25\u0E2D\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E30","\u0E25\u0E30\u0E04\u0E23","\u0E25\u0E30\u0E04\u0E23\u0E43\u0E19","\u0E25\u0E30\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E30\u0E2D\u0E2D\u0E07\u0E1D\u0E19","\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E25\u0E30\u0E40\u0E25\u0E22","\u0E25\u0E30\u0E40\u0E27\u0E49\u0E19","\u0E25\u0E31\u0E01\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E25\u0E31\u0E07\u0E40\u0E25","\u0E25\u0E31\u0E17\u0E18\u0E34","\u0E25\u0E31\u0E1A","\u0E25\u0E31\u0E1A\u0E41\u0E25","\u0E25\u0E32\u0E07\u0E2A\u0E32\u0E14","\u0E25\u0E32\u0E19","\u0E25\u0E32\u0E19\u0E08\u0E2D\u0E14\u0E23\u0E16","\u0E25\u0E32\u0E21","\u0E25\u0E32\u0E22","\u0E25\u0E32\u0E27","\u0E25\u0E32\u0E2D\u0E2D\u0E01","\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E25\u0E33\u0E15\u0E49\u0E19","\u0E25\u0E33\u0E1A\u0E32\u0E01","\u0E25\u0E34\u0E07\u0E01\u0E4C","\u0E25\u0E35","\u0E25\u0E37\u0E21","\u0E25\u0E38\u0E07","\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19","\u0E25\u0E39\u0E01","\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32","\u0E25\u0E39\u0E01\u0E08\u0E49\u0E32\u0E07","\u0E25\u0E39\u0E01\u0E0A\u0E32\u0E22","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25","\u0E25\u0E39\u0E01\u0E28\u0E34\u0E29\u0E22\u0E4C","\u0E25\u0E39\u0E01\u0E2A\u0E32\u0E27","\u0E25\u0E39\u0E01\u0E2B\u0E25\u0E32\u0E19","\u0E25\u0E47\u0E2D\u0E01","\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E25\u0E48\u0E27\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E25\u0E48\u0E32\u0E0A\u0E49\u0E32","\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14","\u0E25\u0E49\u0E19","\u0E25\u0E49\u0E21","\u0E25\u0E49\u0E27\u0E19","\u0E25\u0E49\u0E2D\u0E40\u0E25\u0E35\u0E22\u0E19","\u0E25\u0E49\u0E32","\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E49\u0E32\u0E07\u0E08\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E2A\u0E21\u0E31\u0E22","\u0E27\u0E07","\u0E27\u0E07\u0E43\u0E19","\u0E27\u0E08\u0E30","\u0E27\u0E2B\u0E32","\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E27\u0E31\u0E14","\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E27\u0E31\u0E19","\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49","\u0E27\u0E31\u0E19\u0E1E\u0E23\u0E30","\u0E27\u0E31\u0E19\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E27\u0E31\u0E19\u0E2B\u0E22\u0E38\u0E14","\u0E27\u0E31\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E27\u0E31\u0E19\u0E40\u0E01\u0E34\u0E14","\u0E27\u0E31\u0E22","\u0E27\u0E31\u0E22\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E27\u0E31\u0E22\u0E23\u0E38\u0E48\u0E19","\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01","\u0E27\u0E31\u0E22\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E27\u0E31\u0E2A\u0E14\u0E38","\u0E27\u0E32\u0E07","\u0E27\u0E32\u0E07\u0E22\u0E32\u0E1E\u0E34\u0E29","\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E27\u0E32\u0E08\u0E32","\u0E27\u0E32\u0E14","\u0E27\u0E32\u0E22","\u0E27\u0E32\u0E23\u0E30","\u0E27\u0E34\u0E01\u0E24\u0E15","\u0E27\u0E34\u0E01\u0E34","\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E0D\u0E32\u0E13","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E4C","\u0E27\u0E34\u0E0A\u0E32","\u0E27\u0E34\u0E0A\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E0A\u0E32\u0E0A\u0E35\u0E1E","\u0E27\u0E34\u0E14\u0E35\u0E42\u0E2D","\u0E27\u0E34\u0E16\u0E35","\u0E27\u0E34\u0E16\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E27\u0E34\u0E16\u0E35\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E19\u0E34\u0E1E\u0E19\u0E18\u0E4C","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E27\u0E34\u0E18\u0E35","\u0E27\u0E34\u0E18\u0E35\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E18\u0E35\u0E17\u0E33","\u0E27\u0E34\u0E18\u0E35\u0E43\u0E0A\u0E49","\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C","\u0E27\u0E34\u0E48\u0E07","\u0E27\u0E34\u0E48\u0E07\u0E23\u0E32\u0E27","\u0E27\u0E34\u0E48\u0E07\u0E2B\u0E19\u0E35","\u0E27\u0E38\u0E48\u0E19\u0E27\u0E32\u0E22","\u0E27\u0E48\u0E32","\u0E27\u0E48\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E48\u0E32\u0E07","\u0E27\u0E48\u0E32\u0E14\u0E49\u0E27\u0E22","\u0E27\u0E48\u0E32\u0E17\u0E35\u0E48","\u0E27\u0E48\u0E32\u0E22\u0E19\u0E49\u0E33","\u0E28\u0E23\u0E31\u0E17\u0E18\u0E32","\u0E28\u0E23\u0E35","\u0E28\u0E23\u0E35\u0E2A\u0E33\u0E42\u0E23\u0E07","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E28\u0E31\u0E01\u0E22\u0E20\u0E32\u0E1E","\u0E28\u0E32\u0E25","\u0E28\u0E32\u0E25\u0E0E\u0E35\u0E01\u0E32","\u0E28\u0E32\u0E25\u0E17\u0E2B\u0E32\u0E23","\u0E28\u0E32\u0E25\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E28\u0E32\u0E25\u0E32","\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07","\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E28\u0E32\u0E2A\u0E19\u0E39\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E01","\u0E28\u0E34\u0E25\u0E1B\u0E30","\u0E28\u0E34\u0E25\u0E1B\u0E34\u0E19","\u0E28\u0E34\u0E25\u0E32","\u0E28\u0E35\u0E25\u0E18\u0E23\u0E23\u0E21","\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E28\u0E38\u0E01\u0E23\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E23\u0E27\u0E21","\u0E2A\u0E01\u0E1B\u0E23\u0E01","\u0E2A\u0E01\u0E38\u0E25","\u0E2A\u0E04\u0E1A","\u0E2A\u0E07\u0E01\u0E23\u0E32\u0E19\u0E15\u0E4C","\u0E2A\u0E07\u0E04\u0E23\u0E32\u0E21","\u0E2A\u0E07\u0E06\u0E4C","\u0E2A\u0E07\u0E1A","\u0E2A\u0E07\u0E1A\u0E2A\u0E38\u0E02","\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E2A\u0E14","\u0E2A\u0E14\u0E43\u0E2A","\u0E2A\u0E15\u0E23\u0E35","\u0E2A\u0E15\u0E34\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E15\u0E34\u0E4A\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E16\u0E32\u0E19","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E07\u0E2A\u0E38\u0E25","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48","\u0E2A\u0E16\u0E32\u0E19\u0E20\u0E32\u0E1E","\u0E2A\u0E16\u0E32\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E2A\u0E16\u0E32\u0E19\u0E30","\u0E2A\u0E16\u0E32\u0E19\u0E35\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E16\u0E32\u0E1A\u0E31\u0E19","\u0E2A\u0E16\u0E32\u0E1B\u0E31\u0E15\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E2A\u0E19\u0E18\u0E34\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E19\u0E2D\u0E07","\u0E2A\u0E19\u0E31\u0E1A\u0E2A\u0E19\u0E38\u0E19","\u0E2A\u0E19\u0E32\u0E21","\u0E2A\u0E19\u0E34\u0E17","\u0E2A\u0E19\u0E38\u0E01","\u0E2A\u0E19\u0E43\u0E08","\u0E2A\u0E20\u0E32","\u0E2A\u0E20\u0E32\u0E1E","\u0E2A\u0E20\u0E32\u0E1E\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E2A\u0E20\u0E32\u0E27\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E21","\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E2A\u0E21\u0E14\u0E38\u0E25","\u0E2A\u0E21\u0E17\u0E1A","\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E2A\u0E21\u0E21\u0E38\u0E15\u0E34","\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E07\u0E32\u0E19","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E43\u0E08","\u0E2A\u0E21\u0E31\u0E0A\u0E0A\u0E32","\u0E2A\u0E21\u0E31\u0E22","\u0E2A\u0E21\u0E31\u0E22\u0E01\u0E48\u0E2D\u0E19","\u0E2A\u0E21\u0E32\u0E04\u0E21","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E27\u0E38\u0E12\u0E34\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E23\u0E4C\u0E15","\u0E2A\u0E21\u0E38\u0E14","\u0E2A\u0E21\u0E38\u0E19\u0E44\u0E1E\u0E23","\u0E2A\u0E21\u0E40\u0E14\u0E47\u0E08","\u0E2A\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E2A\u0E21\u0E1C\u0E25","\u0E2A\u0E21\u0E43\u0E19","\u0E2A\u0E23\u0E38\u0E1B","\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1A\u0E49\u0E32\u0E19","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2A\u0E23\u0E23\u0E04\u0E4C","\u0E2A\u0E25\u0E31\u0E1A","\u0E2A\u0E25\u0E32\u0E01","\u0E2A\u0E25\u0E34\u0E1B","\u0E2A\u0E27","\u0E2A\u0E27\u0E19","\u0E2A\u0E27\u0E19\u0E2A\u0E31\u0E15\u0E27\u0E4C","\u0E2A\u0E27\u0E21","\u0E2A\u0E27\u0E22","\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E01\u0E32\u0E23","\u0E2A\u0E27\u0E35\u0E40\u0E14\u0E19","\u0E2A\u0E27\u0E48\u0E32\u0E07","\u0E2A\u0E2A","\u0E2A\u0E2B\u0E18\u0E23\u0E23\u0E21","\u0E2A\u0E2B\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E2B\u0E1E\u0E31\u0E19\u0E18\u0E23\u0E31\u0E10","\u0E2A\u0E2B\u0E23\u0E31\u0E10\u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E32","\u0E2A\u0E2B\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E2A\u0E2D\u0E07","\u0E2A\u0E2D\u0E14\u0E04\u0E25\u0E49\u0E2D\u0E07","\u0E2A\u0E2D\u0E19","\u0E2A\u0E2D\u0E1A","\u0E2A\u0E2D\u0E1A\u0E16\u0E32\u0E21","\u0E2A\u0E2D\u0E1A\u0E1C\u0E48\u0E32\u0E19","\u0E2A\u0E30\u0E14\u0E27\u0E01","\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E25\u0E2D\u0E22","\u0E2A\u0E30\u0E2A\u0E21","\u0E2A\u0E31\u0E01\u0E01\u0E32\u0E23\u0E30","\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48","\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E2A\u0E31\u0E07\u0E04\u0E2B\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15\u0E27\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E44\u0E1F","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E19\u0E15\u0E34","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E20\u0E32\u0E1E","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E2A\u0E38\u0E02","\u0E2A\u0E31\u0E1A\u0E2A\u0E19","\u0E2A\u0E31\u0E1B","\u0E2A\u0E31\u0E1B\u0E14\u0E32\u0E2B\u0E4C","\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E2A\u0E31\u0E21\u0E20\u0E32\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E21\u0E24\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E31\u0E48\u0E07","\u0E2A\u0E31\u0E48\u0E07\u0E01\u0E32\u0E23","\u0E2A\u0E31\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D","\u0E2A\u0E31\u0E48\u0E07\u0E2A\u0E21","\u0E2A\u0E31\u0E48\u0E07\u0E2B\u0E49\u0E32\u0E21","\u0E2A\u0E31\u0E49\u0E19","\u0E2A\u0E32\u0E01\u0E25","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E2A\u0E38\u0E02","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E30","\u0E2A\u0E32\u0E21","\u0E2A\u0E32\u0E21\u0E31\u0E04\u0E04\u0E35","\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16","\u0E2A\u0E32\u0E21\u0E35","\u0E2A\u0E32\u0E21\u0E35\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E2A\u0E32\u0E22","\u0E2A\u0E32\u0E22\u0E14\u0E48\u0E27\u0E19","\u0E2A\u0E32\u0E23\u0E17","\u0E2A\u0E32\u0E23\u0E1A\u0E31\u0E0D","\u0E2A\u0E32\u0E23\u0E30","\u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38","\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2A\u0E33\u0E19\u0E27\u0E19","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E33\u0E23\u0E2D\u0E07","\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A","\u0E2A\u0E33\u0E40\u0E19\u0E32","\u0E2A\u0E33\u0E40\u0E19\u0E35\u0E22\u0E07","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E23\u0E39\u0E1B","\u0E2A\u0E34\u0E07\u0E04\u0E42\u0E1B\u0E23\u0E4C","\u0E2A\u0E34\u0E17\u0E18\u0E34","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E21\u0E19\u0E38\u0E29\u0E22\u0E0A\u0E19","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32","\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E2A\u0E34\u0E19\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E34\u0E19\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E34\u0E1A","\u0E2A\u0E34\u0E23\u0E34\u0E01\u0E34\u0E15\u0E34\u0E4C","\u0E2A\u0E34\u0E48\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E02\u0E2D\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E2A\u0E34\u0E49\u0E19","\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14","\u0E2A\u0E35","\u0E2A\u0E35\u0E1C\u0E34\u0E27","\u0E2A\u0E35\u0E2A\u0E14","\u0E2A\u0E35\u0E48","\u0E2A\u0E35\u0E48\u0E41\u0E22\u0E01","\u0E2A\u0E37\u0E1A","\u0E2A\u0E37\u0E1A\u0E04\u0E49\u0E19","\u0E2A\u0E37\u0E1A\u0E15\u0E48\u0E2D","\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E2A\u0E37\u0E1A\u0E21\u0E32","\u0E2A\u0E37\u0E48\u0E2D","\u0E2A\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E32\u0E07","\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E27\u0E25\u0E0A\u0E19","\u0E2A\u0E37\u0E48\u0E2D\u0E2A\u0E32\u0E23","\u0E2A\u0E38\u0E02","\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22","\u0E2A\u0E38\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E23","\u0E2A\u0E38\u0E23\u0E0A\u0E31\u0E22","\u0E2A\u0E38\u0E23\u0E32","\u0E2A\u0E38\u0E23\u0E32\u0E29\u0E0E\u0E23\u0E4C\u0E18\u0E32\u0E19\u0E35","\u0E2A\u0E38\u0E23\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E2A\u0E38\u0E42\u0E02\u0E17\u0E31\u0E22","\u0E2A\u0E39","\u0E2A\u0E39\u0E07","\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14","\u0E2A\u0E39\u0E0D\u0E2B\u0E32\u0E22","\u0E2A\u0E39\u0E1A","\u0E2A\u0E39\u0E1A\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E2A\u0E39\u0E48","\u0E2A\u0E39\u0E49\u0E23\u0E1A","\u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C","\u0E2A\u0E40\u0E27\u0E25\u0E15\u0E4C","\u0E2A\u0E42\u0E25\u0E41\u0E01\u0E19","\u0E2A\u0E44\u0E25\u0E14\u0E4C","\u0E2A\u0E48\u0E07","\u0E2A\u0E48\u0E07\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D","\u0E2A\u0E48\u0E07\u0E1C\u0E25","\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A","\u0E2A\u0E48\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E2A\u0E48\u0E27\u0E19","\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E22","\u0E2A\u0E48\u0E27\u0E19\u0E23\u0E27\u0E21","\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2A\u0E48\u0E27\u0E19\u0E43\u0E2B\u0E0D\u0E48","\u0E2A\u0E48\u0E2D\u0E07","\u0E2B\u0E0D\u0E34\u0E07","\u0E2B\u0E19\u0E27\u0E14","\u0E2B\u0E19\u0E31\u0E01","\u0E2B\u0E19\u0E31\u0E07\u0E15\u0E30\u0E25\u0E38\u0E07","\u0E2B\u0E19\u0E31\u0E07\u0E2A\u0E37\u0E2D","\u0E2B\u0E19\u0E32\u0E21","\u0E2B\u0E19\u0E35","\u0E2B\u0E19\u0E35\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49\u0E2A\u0E34\u0E19","\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2B\u0E19\u0E39","\u0E2B\u0E19\u0E48\u0E27\u0E22","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E07\u0E32\u0E19","\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D","\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E2B\u0E19\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E1D\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E25\u0E49\u0E07","\u0E2B\u0E21\u0E14","\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38","\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32","\u0E2B\u0E21\u0E27\u0E01\u0E19\u0E34\u0E23\u0E20\u0E31\u0E22","\u0E2B\u0E21\u0E27\u0E14","\u0E2B\u0E21\u0E2D\u0E01","\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22","\u0E2B\u0E21\u0E32\u0E22\u0E04\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22\u0E16\u0E36\u0E07","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38","\u0E2B\u0E21\u0E34\u0E48\u0E19\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E2B\u0E21\u0E37\u0E48\u0E19","\u0E2B\u0E21\u0E39\u0E48","\u0E2B\u0E21\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E21\u0E49\u0E2D\u0E44\u0E1F","\u0E2B\u0E22\u0E32\u0E1A","\u0E2B\u0E22\u0E32\u0E1A\u0E04\u0E32\u0E22","\u0E2B\u0E22\u0E34\u0E1A","\u0E2B\u0E22\u0E34\u0E1A\u0E22\u0E37\u0E21","\u0E2B\u0E22\u0E38\u0E14","\u0E2B\u0E22\u0E38\u0E14\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E2B\u0E22\u0E48\u0E32","\u0E2B\u0E22\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E2B\u0E23\u0E2D\u0E01","\u0E2B\u0E23\u0E37\u0E2D","\u0E2B\u0E23\u0E37\u0E2D\u0E22\u0E31\u0E07","\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48","\u0E2B\u0E25\u0E2D\u0E01","\u0E2B\u0E25\u0E2D\u0E01\u0E25\u0E27\u0E07","\u0E2B\u0E25\u0E31\u0E01","\u0E2B\u0E25\u0E31\u0E01\u0E01\u0E32\u0E23","\u0E2B\u0E25\u0E31\u0E01\u0E10\u0E32\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2B\u0E25\u0E31\u0E07","\u0E2B\u0E25\u0E31\u0E07\u0E04\u0E32","\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E19","\u0E2B\u0E25\u0E32\u0E19\u0E0A\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E1A","\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2B\u0E25\u0E32\u0E22\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E17\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E2B\u0E25\u0E48\u0E2D\u0E2B\u0E25\u0E2D\u0E21","\u0E2B\u0E27\u0E31\u0E07","\u0E2B\u0E2D","\u0E2B\u0E2D\u0E1E\u0E31\u0E01","\u0E2B\u0E31\u0E01","\u0E2B\u0E31\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E2B\u0E31\u0E19\u0E21\u0E32","\u0E2B\u0E31\u0E27","\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D","\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E31\u0E27\u0E40\u0E23\u0E32\u0E30","\u0E2B\u0E31\u0E27\u0E43\u0E08","\u0E2B\u0E32","\u0E2B\u0E32\u0E01","\u0E2B\u0E32\u0E07","\u0E2B\u0E32\u0E17\u0E32\u0E07","\u0E2B\u0E32\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E2B\u0E32\u0E22","\u0E2B\u0E32\u0E22\u0E15\u0E31\u0E27","\u0E2B\u0E32\u0E23\u0E37\u0E2D","\u0E2B\u0E32\u0E27\u0E48\u0E32","\u0E2B\u0E32\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2B\u0E32\u0E44\u0E21\u0E48","\u0E2B\u0E38\u0E48\u0E19","\u0E2B\u0E39","\u0E2B\u0E39\u0E1F\u0E31\u0E07","\u0E2B\u0E48\u0E27\u0E07","\u0E2B\u0E49\u0E2D\u0E07","\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E49\u0E33","\u0E2B\u0E49\u0E2D\u0E07\u0E1E\u0E31\u0E01","\u0E2B\u0E49\u0E2D\u0E07\u0E2A\u0E21\u0E38\u0E14","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E0A\u0E48\u0E32","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E2B\u0E49\u0E32\u0E21","\u0E2B\u0E49\u0E32\u0E21\u0E1B\u0E23\u0E32\u0E21","\u0E2D\u0E04\u0E15\u0E34","\u0E2D\u0E07","\u0E2D\u0E07\u0E04\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E32\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E2D\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E19\u0E38\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E2D\u0E19\u0E38\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2D\u0E1A","\u0E2D\u0E1A\u0E23\u0E21","\u0E2D\u0E1A\u0E32\u0E22\u0E21\u0E38\u0E02","\u0E2D\u0E1B\u0E23\u0E34\u0E2B\u0E32\u0E19\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E2D\u0E20\u0E34\u0E0A\u0E31\u0E22","\u0E2D\u0E20\u0E34\u0E1B\u0E23\u0E32\u0E22","\u0E2D\u0E20\u0E34\u0E23\u0E14\u0E35","\u0E2D\u0E20\u0E34\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2D\u0E22\u0E32\u0E01","\u0E2D\u0E22\u0E32\u0E01\u0E23\u0E39\u0E49","\u0E2D\u0E22\u0E32\u0E01\u0E44\u0E14\u0E49","\u0E2D\u0E22\u0E39\u0E48","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E2D\u0E14","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E48\u0E27\u0E21","\u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E22\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23","\u0E2D\u0E23","\u0E2D\u0E2D","\u0E2D\u0E2D\u0E01","\u0E2D\u0E2D\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E2D\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01","\u0E2D\u0E2D\u0E01\u0E21\u0E32","\u0E2D\u0E2D\u0E01\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2D\u0E2D\u0E01\u0E41\u0E1A\u0E1A","\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C","\u0E2D\u0E2D\u0E21","\u0E2D\u0E2D\u0E23\u0E4C\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E2D\u0E2D\u0E2A\u0E40\u0E15\u0E23\u0E40\u0E25\u0E35\u0E22","\u0E2D\u0E30\u0E44\u0E23","\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E2D\u0E31\u0E04\u0E23","\u0E2D\u0E31\u0E07\u0E04\u0E32\u0E23","\u0E2D\u0E31\u0E14","\u0E2D\u0E31\u0E15\u0E23\u0E32","\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E31\u0E19","\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E2D\u0E31\u0E19\u0E15\u0E23\u0E32\u0E22","\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15","\u0E2D\u0E31\u0E22\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E32\u0E19","\u0E2D\u0E32\u0E04\u0E32\u0E23","\u0E2D\u0E32\u0E08","\u0E2D\u0E32\u0E0A\u0E0D\u0E32\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E32\u0E0A\u0E35\u0E1E","\u0E2D\u0E32\u0E0D\u0E32","\u0E2D\u0E32\u0E13\u0E32\u0E40\u0E02\u0E15","\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C","\u0E2D\u0E32\u0E22","\u0E2D\u0E32\u0E22\u0E38","\u0E2D\u0E32\u0E27\u0E38\u0E18","\u0E2D\u0E32\u0E27\u0E38\u0E42\u0E2A","\u0E2D\u0E32\u0E28\u0E31\u0E22","\u0E2D\u0E32\u0E2A\u0E19\u0E4C","\u0E2D\u0E32\u0E2A\u0E32","\u0E2D\u0E32\u0E2A\u0E32\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E2D\u0E32\u0E40\u0E0B\u0E35\u0E22\u0E19","\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E2D\u0E33\u0E40\u0E20\u0E2D","\u0E2D\u0E34\u0E07","\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15","\u0E2D\u0E34\u0E19\u0E42\u0E14\u0E19\u0E35\u0E40\u0E0B\u0E35\u0E22","\u0E2D\u0E34\u0E2A","\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E34\u0E40\u0E25\u0E47\u0E01\u0E17\u0E23\u0E2D\u0E19\u0E34\u0E01\u0E2A\u0E4C","\u0E2D\u0E34\u0E48\u0E21","\u0E2D\u0E35","\u0E2D\u0E35\u0E01","\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2D\u0E35\u0E01\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E2D\u0E37\u0E48\u0E19","\u0E2D\u0E38","\u0E2D\u0E38\u0E14\u0E21\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E15\u0E23\u0E14\u0E34\u0E15\u0E16\u0E4C","\u0E2D\u0E38\u0E15\u0E2A\u0E32\u0E2B\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E38\u0E17\u0E18\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1A\u0E31\u0E15\u0E34\u0E40\u0E2B\u0E15\u0E38","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1B\u0E01\u0E32\u0E23\u0E30","\u0E2D\u0E38\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E4C","\u0E2D\u0E38\u0E1B\u0E2A\u0E23\u0E23\u0E04","\u0E2D\u0E38\u0E42\u0E1A\u0E2A\u0E16","\u0E2D\u0E38\u0E48\u0E19","\u0E2D\u0E38\u0E4B\u0E22","\u0E2D\u0E48\u0E2D\u0E19","\u0E2D\u0E48\u0E2D\u0E19\u0E19\u0E49\u0E2D\u0E21","\u0E2D\u0E48\u0E2D\u0E19\u0E41\u0E2D","\u0E2D\u0E48\u0E32\u0E19","\u0E2D\u0E49\u0E32\u0E07","\u0E2D\u0E49\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07","\u0E2E\u0E32\u0E42\u0E25\u0E27\u0E35\u0E19","\u0E2F\u0E25\u0E2F","\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E40\u0E01\u0E21","\u0E40\u0E01\u0E25\u0E49\u0E32","\u0E40\u0E01\u0E29\u0E15\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E40\u0E01\u0E32\u0E2B\u0E25\u0E35\u0E43\u0E15\u0E49","\u0E40\u0E01\u0E34\u0E14","\u0E40\u0E01\u0E34\u0E14\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E01\u0E34\u0E14\u0E1C\u0E25","\u0E40\u0E01\u0E34\u0E14\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E01\u0E34\u0E19","\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E01\u0E31\u0E1A","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E2D\u0E07","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E32\u0E27","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E01\u0E37\u0E2D\u0E1A","\u0E40\u0E01\u0E37\u0E49\u0E2D\u0E2B\u0E19\u0E38\u0E19","\u0E40\u0E01\u0E47\u0E1A","\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E40\u0E01\u0E48\u0E32","\u0E40\u0E01\u0E49\u0E32\u0E2D\u0E35\u0E49","\u0E40\u0E02\u0E15","\u0E40\u0E02\u0E15\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E02\u0E32","\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E02\u0E49\u0E21\u0E07\u0E27\u0E14","\u0E40\u0E02\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E01\u0E31\u0E1A","\u0E40\u0E02\u0E49\u0E32\u0E04\u0E34\u0E27","\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E02\u0E49\u0E32\u0E16\u0E36\u0E07","\u0E40\u0E02\u0E49\u0E32\u0E21\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E2B\u0E31\u0E2A","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21","\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48","\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E49\u0E32\u0E41\u0E16\u0E27","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08\u0E1C\u0E34\u0E14","\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1B","\u0E40\u0E04","\u0E40\u0E04\u0E22","\u0E40\u0E04\u0E22\u0E0A\u0E34\u0E19","\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23","\u0E40\u0E04\u0E23\u0E48\u0E07\u0E04\u0E23\u0E31\u0E14","\u0E40\u0E04\u0E2B\u0E2A\u0E16\u0E32\u0E19","\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E40\u0E04\u0E35\u0E22\u0E07\u0E04\u0E39\u0E48","\u0E40\u0E07\u0E32","\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E01\u0E39\u0E49","\u0E40\u0E07\u0E34\u0E19\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14","\u0E40\u0E07\u0E34\u0E19\u0E2D\u0E2D\u0E21","\u0E40\u0E07\u0E34\u0E19\u0E44\u0E14\u0E49","\u0E40\u0E07\u0E35\u0E22\u0E1A","\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02","\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E40\u0E08\u0E19\u0E35\u0E27\u0E32","\u0E40\u0E08\u0E23\u0E34\u0E0D\u0E01\u0E49\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E08\u0E2D","\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07","\u0E40\u0E08\u0E49\u0E32\u0E15\u0E31\u0E27","\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E35\u0E49","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E04\u0E19","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E15\u0E31\u0E27","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E40\u0E08\u0E32\u0E30\u0E08\u0E07","\u0E40\u0E09\u0E22","\u0E40\u0E09\u0E25\u0E22","\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22","\u0E40\u0E09\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E0A\u0E25\u0E22\u0E28\u0E36\u0E01","\u0E40\u0E0A\u0E34\u0E07","\u0E40\u0E0A\u0E34\u0E0D","\u0E40\u0E0A\u0E34\u0E0D\u0E0A\u0E27\u0E19","\u0E40\u0E0A\u0E35\u0E22\u0E07","\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E4C","\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E1F\u0E31\u0E07","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E48\u0E19","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E22\u0E07","\u0E40\u0E0A\u0E37\u0E49\u0E2D\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E0A\u0E47\u0E01","\u0E40\u0E0A\u0E48\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E19\u0E35\u0E49","\u0E40\u0E0A\u0E48\u0E32","\u0E40\u0E0A\u0E48\u0E32\u0E0B\u0E37\u0E49\u0E2D","\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E0A\u0E49\u0E32\u0E19\u0E35\u0E49","\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E0B\u0E47\u0E19","\u0E40\u0E0B\u0E47\u0E19\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E40\u0E0B\u0E48\u0E32","\u0E40\u0E14\u0E0A","\u0E40\u0E14\u0E19\u0E21\u0E32\u0E23\u0E4C\u0E01","\u0E40\u0E14\u0E34\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E14\u0E34\u0E19\u0E1C\u0E48\u0E32\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2A\u0E27\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E14\u0E34\u0E21","\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E14\u0E23\u0E49\u0E2D\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E19","\u0E40\u0E14\u0E47\u0E01","\u0E40\u0E14\u0E47\u0E01\u0E0A\u0E32\u0E22","\u0E40\u0E14\u0E47\u0E01\u0E1E\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E14\u0E47\u0E01\u0E2B\u0E0D\u0E34\u0E07","\u0E40\u0E14\u0E47\u0E14\u0E02\u0E32\u0E14","\u0E40\u0E14\u0E48\u0E19","\u0E40\u0E14\u0E48\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E15\u0E22","\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21","\u0E40\u0E15\u0E30","\u0E40\u0E15\u0E32\u0E41\u0E01\u0E4A\u0E2A","\u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15","\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E15\u0E37\u0E2D\u0E19","\u0E40\u0E15\u0E47\u0E21","\u0E40\u0E15\u0E47\u0E21\u0E17\u0E35\u0E48","\u0E40\u0E15\u0E47\u0E21\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E15\u0E47\u0E21\u0E44\u0E1B\u0E2B\u0E21\u0E14","\u0E40\u0E15\u0E49\u0E19","\u0E40\u0E16\u0E2D\u0E30","\u0E40\u0E16\u0E35\u0E22\u0E07","\u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35","\u0E40\u0E17\u0E23\u0E19\u0E14\u0E4C","\u0E40\u0E17\u0E27","\u0E40\u0E17\u0E28\u0E19\u0E4C","\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E15\u0E23\u0E07","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E17\u0E47\u0E08","\u0E40\u0E17\u0E48","\u0E40\u0E17\u0E48\u0E32","\u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E40\u0E17\u0E48\u0E32\u0E43\u0E14","\u0E40\u0E17\u0E48\u0E32\u0E44\u0E23","\u0E40\u0E18\u0E2D","\u0E40\u0E19\u0E15\u0E34","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49\u0E2F","\u0E40\u0E19\u0E34\u0E19","\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E32\u0E01","\u0E40\u0E19\u0E37\u0E49\u0E2D","\u0E40\u0E19\u0E37\u0E49\u0E2D\u0E2B\u0E32","\u0E40\u0E19\u0E49\u0E19","\u0E40\u0E1A\u0E23\u0E01","\u0E40\u0E1A\u0E25\u0E2D","\u0E40\u0E1A\u0E2D\u0E23\u0E4C","\u0E40\u0E1A\u0E32","\u0E40\u0E1A\u0E32\u0E27\u0E4C","\u0E40\u0E1A\u0E32\u0E30","\u0E40\u0E1A\u0E32\u0E30\u0E41\u0E2A","\u0E40\u0E1A\u0E34\u0E01","\u0E40\u0E1A\u0E47\u0E14\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E31\u0E1A","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E1C\u0E22","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E40\u0E1B\u0E34\u0E14\u0E44\u0E1F","\u0E40\u0E1B\u0E35\u0E22","\u0E40\u0E1B\u0E47\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E25\u0E32\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23","\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E48\u0E32\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E14\u0E35","\u0E40\u0E1B\u0E47\u0E19\u0E07\u0E32\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E23\u0E34\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48","\u0E40\u0E1B\u0E47\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E25","\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E1A\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E15\u0E32\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E44\u0E14\u0E49","\u0E40\u0E1B\u0E49","\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u0E40\u0E1C\u0E0A\u0E34\u0E0D","\u0E40\u0E1C\u0E14\u0E47\u0E08","\u0E40\u0E1C\u0E14\u0E47\u0E08\u0E01\u0E32\u0E23","\u0E40\u0E1C\u0E22","\u0E40\u0E1C\u0E22\u0E41\u0E1E\u0E23\u0E48","\u0E40\u0E1C\u0E32","\u0E40\u0E1C\u0E48\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E40\u0E1D\u0E49\u0E32","\u0E40\u0E1E\u0E08","\u0E40\u0E1E\u0E0A\u0E23\u0E40\u0E01\u0E29\u0E21","\u0E40\u0E1E\u0E23\u0E32\u0E30","\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23","\u0E40\u0E1E\u0E25\u0E07","\u0E40\u0E1E\u0E25\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E1E\u0E25\u0E34\u0E19","\u0E40\u0E1E\u0E28","\u0E40\u0E1E\u0E32\u0E30\u0E1B\u0E25\u0E39\u0E01","\u0E40\u0E1E\u0E34\u0E01","\u0E40\u0E1E\u0E34\u0E01\u0E16\u0E2D\u0E19","\u0E40\u0E1E\u0E34\u0E01\u0E40\u0E09\u0E22","\u0E40\u0E1E\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E1E\u0E2D","\u0E40\u0E1E\u0E35\u0E49\u0E22\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E40\u0E21","\u0E40\u0E21\u0E06","\u0E40\u0E21\u0E19\u0E39","\u0E40\u0E21\u0E23\u0E38","\u0E40\u0E21\u0E34\u0E19","\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E27\u0E32\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E43\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E44\u0E23","\u0E40\u0E22\u0E2D\u0E30","\u0E40\u0E22\u0E32\u0E27\u0E0A\u0E19","\u0E40\u0E22\u0E35\u0E22\u0E27\u0E22\u0E32","\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21","\u0E40\u0E22\u0E47\u0E19","\u0E40\u0E23\u0E32","\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E40\u0E23\u0E35\u0E22\u0E01\u0E23\u0E49\u0E2D\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E15\u0E48\u0E2D","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E23\u0E39\u0E49","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E37\u0E2D","\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1E","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E22","\u0E40\u0E23\u0E47\u0E27","\u0E40\u0E23\u0E48\u0E07","\u0E40\u0E25","\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48","\u0E40\u0E25\u0E22","\u0E40\u0E25\u0E2A\u0E40\u0E15","\u0E40\u0E25\u0E34\u0E01","\u0E40\u0E25\u0E34\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E25\u0E35\u0E22\u0E19\u0E41\u0E1A\u0E1A","\u0E40\u0E25\u0E35\u0E22\u0E1A","\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E14\u0E39","\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E15\u0E31\u0E49\u0E07","\u0E40\u0E25\u0E37\u0E2D\u0E19\u0E2B\u0E32\u0E22","\u0E40\u0E25\u0E47\u0E01","\u0E40\u0E25\u0E47\u0E01\u0E19\u0E49\u0E2D\u0E22","\u0E40\u0E25\u0E48\u0E19","\u0E40\u0E25\u0E48\u0E32","\u0E40\u0E25\u0E48\u0E32\u0E19\u0E34\u0E17\u0E32\u0E19","\u0E40\u0E27\u0E17\u0E35","\u0E40\u0E27\u0E23","\u0E40\u0E27\u0E25","\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E27\u0E25\u0E32\u0E27\u0E48\u0E32\u0E07","\u0E40\u0E27\u0E2A\u0E15\u0E4C","\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E27\u0E47\u0E1A","\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C","\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08","\u0E40\u0E28\u0E29","\u0E40\u0E2A\u0E16\u0E35\u0E22\u0E23\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E19\u0E2D","\u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E19\u0E30","\u0E40\u0E2A\u0E21\u0E2D","\u0E40\u0E2A\u0E21\u0E2D\u0E01\u0E31\u0E19","\u0E40\u0E2A\u0E21\u0E2D\u0E20\u0E32\u0E04","\u0E40\u0E2A\u0E21\u0E2D\u0E44\u0E1B","\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E40\u0E2A\u0E23\u0E35","\u0E40\u0E2A\u0E23\u0E35\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E2A\u0E32","\u0E40\u0E2A\u0E32\u0E23\u0E4C","\u0E40\u0E2A\u0E35\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E14\u0E31\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E23\u0E1A\u0E01\u0E27\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E32\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E40\u0E2A\u0E35\u0E22\u0E17\u0E35\u0E48","\u0E40\u0E2A\u0E35\u0E22\u0E20\u0E32\u0E29\u0E35","\u0E40\u0E2A\u0E35\u0E22\u0E2A\u0E25\u0E30","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E44\u0E14\u0E49","\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E17\u0E23\u0E21","\u0E40\u0E2A\u0E37\u0E49\u0E2D","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1C\u0E49\u0E32","\u0E40\u0E2A\u0E49\u0E19","\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E40\u0E2B\u0E15\u0E38\u0E19\u0E35\u0E49","\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E40\u0E2B\u0E15\u0E38\u0E43\u0E14","\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E27\u0E48\u0E32","\u0E40\u0E2B\u0E21\u0E32","\u0E40\u0E2B\u0E21\u0E32\u0E30","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E01\u0E31\u0E1A","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E2A\u0E21","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E2B\u0E22\u0E37\u0E48\u0E2D","\u0E40\u0E2B\u0E23\u0E31\u0E0D\u0E0D\u0E34\u0E01","\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E40\u0E2B\u0E47\u0E19","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E2D\u0E1A","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E2B\u0E47\u0E19\u0E14\u0E49\u0E27\u0E22","\u0E40\u0E2B\u0E47\u0E19\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E01\u0E48","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E22\u0E49\u0E07","\u0E40\u0E2B\u0E47\u0E19\u0E43\u0E08","\u0E40\u0E2D","\u0E40\u0E2D\u0E01","\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E40\u0E2D\u0E01\u0E20\u0E32\u0E1E","\u0E40\u0E2D\u0E01\u0E23\u0E31\u0E10","\u0E40\u0E2D\u0E01\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23","\u0E40\u0E2D\u0E07","\u0E40\u0E2D\u0E21","\u0E40\u0E2D\u0E32","\u0E40\u0E2D\u0E32\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2D\u0E37\u0E49\u0E2D","\u0E40\u0E2D\u0E40\u0E0A\u0E35\u0E22","\u0E40\u0E2D\u0E40\u0E1B\u0E01","\u0E41\u0E01\u0E30","\u0E41\u0E01\u0E48","\u0E41\u0E01\u0E49","\u0E41\u0E01\u0E49\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E41\u0E01\u0E49\u0E41\u0E04\u0E49\u0E19","\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E41\u0E02\u0E19","\u0E41\u0E02\u0E48\u0E07","\u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19","\u0E41\u0E04\u0E1A","\u0E41\u0E04\u0E1B","\u0E41\u0E04\u0E1B\u0E34\u0E15\u0E2D\u0E25","\u0E41\u0E04\u0E21\u0E40\u0E1B\u0E0D","\u0E41\u0E04\u0E48","\u0E41\u0E08\u0E01","\u0E41\u0E08\u0E01\u0E08\u0E48\u0E32\u0E22","\u0E41\u0E08\u0E01\u0E31\u0E19","\u0E41\u0E08\u0E49\u0E07","\u0E41\u0E08\u0E49\u0E07\u0E04\u0E27\u0E32\u0E21","\u0E41\u0E08\u0E49\u0E07\u0E40\u0E2B\u0E15\u0E38","\u0E41\u0E0A\u0E15","\u0E41\u0E0A\u0E23\u0E4C","\u0E41\u0E0B\u0E07","\u0E41\u0E0B\u0E07\u0E04\u0E34\u0E27","\u0E41\u0E14\u0E19","\u0E41\u0E14\u0E48","\u0E41\u0E15\u0E01","\u0E41\u0E15\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E15\u0E01\u0E15\u0E48\u0E32\u0E07","\u0E41\u0E15\u0E01\u0E43\u0E1A","\u0E41\u0E15\u0E30","\u0E41\u0E15\u0E48","\u0E41\u0E15\u0E48\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E41\u0E15\u0E48\u0E01\u0E48\u0E2D\u0E19","\u0E41\u0E15\u0E48\u0E07","\u0E41\u0E15\u0E48\u0E07\u0E01\u0E32\u0E22","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E49\u0E07","\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E41\u0E15\u0E48\u0E25\u0E30","\u0E41\u0E15\u0E48\u0E25\u0E30\u0E04\u0E19","\u0E41\u0E16\u0E27","\u0E41\u0E17\u0E07","\u0E41\u0E17\u0E19","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E41\u0E17\u0E1A","\u0E41\u0E17\u0E23\u0E01\u0E41\u0E0B\u0E07","\u0E41\u0E17\u0E47\u0E1A","\u0E41\u0E17\u0E48\u0E19","\u0E41\u0E17\u0E49","\u0E41\u0E19\u0E1A","\u0E41\u0E19\u0E27","\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14","\u0E41\u0E19\u0E27\u0E17\u0E32\u0E07","\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E41\u0E19\u0E48\u0E0A\u0E31\u0E14","\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19","\u0E41\u0E1A\u0E07\u0E01\u0E4C","\u0E41\u0E1A\u0E1A","\u0E41\u0E1A\u0E1A\u0E19\u0E35\u0E49","\u0E41\u0E1A\u0E1A\u0E2A\u0E32\u0E01\u0E25","\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E41\u0E1A\u0E48\u0E07","\u0E41\u0E1A\u0E48\u0E07\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E41\u0E1A\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E1A\u0E48\u0E07\u0E41\u0E22\u0E01","\u0E41\u0E1B\u0E0B\u0E34\u0E1F\u0E34\u0E01","\u0E41\u0E1B\u0E25","\u0E41\u0E1B\u0E25\u0E07","\u0E41\u0E1C\u0E07","\u0E41\u0E1C\u0E07\u0E25\u0E2D\u0E22","\u0E41\u0E1C\u0E19","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07","\u0E41\u0E1C\u0E48\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E1E\u0E31\u0E1A","\u0E41\u0E1E\u0E07","\u0E41\u0E1E\u0E23\u0E27","\u0E41\u0E1E\u0E23\u0E48\u0E20\u0E32\u0E1E","\u0E41\u0E1E\u0E23\u0E48\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E41\u0E1E\u0E48\u0E07","\u0E41\u0E1E\u0E49","\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E41\u0E1F\u0E19\u0E04\u0E25\u0E31\u0E1A","\u0E41\u0E21\u0E25\u0E07","\u0E41\u0E21\u0E48","\u0E41\u0E21\u0E48\u0E04\u0E49\u0E32","\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E41\u0E21\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E41\u0E21\u0E49","\u0E41\u0E22\u0E01","\u0E41\u0E22\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E22\u0E48","\u0E41\u0E22\u0E48\u0E07","\u0E41\u0E22\u0E49\u0E07","\u0E41\u0E23\u0E01","\u0E41\u0E23\u0E01\u0E40\u0E01\u0E34\u0E14","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E25\u0E01","\u0E41\u0E25\u0E30","\u0E41\u0E25\u0E49","\u0E41\u0E25\u0E49\u0E27","\u0E41\u0E25\u0E49\u0E27\u0E01\u0E47","\u0E41\u0E25\u0E49\u0E27\u0E08\u0E36\u0E07","\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E48","\u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B","\u0E41\u0E2A\u0E14\u0E07","\u0E41\u0E2A\u0E14\u0E07\u0E15\u0E19","\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25","\u0E41\u0E2A\u0E14\u0E07\u0E27\u0E48\u0E32","\u0E41\u0E2A\u0E14\u0E07\u0E2D\u0E2D\u0E01","\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E41\u0E2A\u0E27\u0E07","\u0E41\u0E2B\u0E25\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E2D","\u0E41\u0E2D\u0E14\u0E21\u0E34\u0E19","\u0E41\u0E2D\u0E1A","\u0E41\u0E2D\u0E21","\u0E41\u0E2D\u0E25\u0E01\u0E2D\u0E2E\u0E2D\u0E25\u0E4C","\u0E42\u0E01\u0E07","\u0E42\u0E01\u0E23\u0E18","\u0E42\u0E02\u0E19","\u0E42\u0E04\u0E23\u0E07","\u0E42\u0E04\u0E23\u0E07\u0E01\u0E32\u0E23","\u0E42\u0E04\u0E23\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E42\u0E04\u0E27\u0E15\u0E32","\u0E42\u0E04\u0E49\u0E0A","\u0E42\u0E06\u0E29\u0E13\u0E32","\u0E42\u0E08\u0E17\u0E22\u0E4C","\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E42\u0E08\u0E23","\u0E42\u0E0A\u0E15\u0E34","\u0E42\u0E0B\u0E40\u0E0A\u0E35\u0E22\u0E25","\u0E42\u0E0B\u0E48","\u0E42\u0E14\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E42\u0E14\u0E19","\u0E42\u0E14\u0E22","\u0E42\u0E14\u0E22\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E42\u0E14\u0E22\u0E08\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E15\u0E23\u0E07","\u0E42\u0E14\u0E22\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E42\u0E14\u0E22\u0E1A\u0E31\u0E07\u0E40\u0E2D\u0E34\u0E0D","\u0E42\u0E14\u0E22\u0E1B\u0E01\u0E15\u0E34","\u0E42\u0E14\u0E22\u0E23\u0E27\u0E21","\u0E42\u0E14\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E42\u0E14\u0E22\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E42\u0E14\u0E22\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E42\u0E15\u0E49\u0E41\u0E22\u0E49\u0E07","\u0E42\u0E15\u0E4A\u0E30","\u0E42\u0E15\u0E4A\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E17\u0E23","\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C","\u0E42\u0E17\u0E23\u0E42\u0E02\u0E48\u0E07","\u0E42\u0E17\u0E29","\u0E42\u0E17\u0E29\u0E1B\u0E23\u0E31\u0E1A","\u0E42\u0E19\u0E23\u0E32","\u0E42\u0E19\u0E49\u0E15","\u0E42\u0E1A\u0E19\u0E31\u0E2A","\u0E42\u0E1B\u0E23\u0E48\u0E07\u0E43\u0E2A","\u0E42\u0E1B\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E42\u0E1E\u0E2A\u0E15\u0E4C","\u0E42\u0E1F\u0E19","\u0E42\u0E1F\u0E21","\u0E42\u0E1F\u0E25\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E42\u0E21\u0E06\u0E30","\u0E42\u0E21\u0E06\u0E35\u0E22\u0E30","\u0E42\u0E21\u0E07","\u0E42\u0E21\u0E14\u0E39\u0E25","\u0E42\u0E21\u0E40\u0E14\u0E25","\u0E42\u0E22\u0E07","\u0E42\u0E22\u0E19","\u0E42\u0E23\u0E04","\u0E42\u0E23\u0E04\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E42\u0E23\u0E04\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E42\u0E23\u0E07","\u0E42\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E42\u0E23\u0E07\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E42\u0E23\u0E07\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E42\u0E23\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E42\u0E25","\u0E42\u0E25\u0E01","\u0E42\u0E25\u0E2B\u0E34\u0E15","\u0E42\u0E2B\u0E21\u0E14","\u0E42\u0E2B\u0E25\u0E14","\u0E42\u0E2B\u0E27\u0E15","\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E42\u0E2D\u0E19","\u0E42\u0E2D\u0E23\u0E2A","\u0E43\u0E01\u0E25\u0E49","\u0E43\u0E01\u0E25\u0E49\u0E0A\u0E34\u0E14","\u0E43\u0E04\u0E23","\u0E43\u0E04\u0E23\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E43\u0E08","\u0E43\u0E08\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E43\u0E08\u0E14\u0E35","\u0E43\u0E08\u0E40\u0E23\u0E47\u0E27","\u0E43\u0E0A\u0E48","\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21","\u0E43\u0E0A\u0E49","\u0E43\u0E0A\u0E49\u0E01\u0E31\u0E1A","\u0E43\u0E0A\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E0A\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E43\u0E0A\u0E49\u0E04\u0E37\u0E19","\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E43\u0E0A\u0E49\u0E08\u0E48\u0E32\u0E22","\u0E43\u0E0A\u0E49\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E22","\u0E43\u0E0A\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D","\u0E43\u0E0A\u0E49\u0E41\u0E25\u0E49\u0E27","\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49","\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E43\u0E14","\u0E43\u0E15\u0E49","\u0E43\u0E15\u0E49\u0E16\u0E38\u0E19","\u0E43\u0E15\u0E49\u0E42\u0E15\u0E4A\u0E30","\u0E43\u0E19","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E17\u0E35\u0E48","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E19\u0E35\u0E49","\u0E43\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E43\u0E19\u0E40\u0E27\u0E25\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E43\u0E1A","\u0E43\u0E1A\u0E15\u0E2D\u0E07","\u0E43\u0E1A\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E43\u0E1A\u0E44\u0E21\u0E49","\u0E43\u0E2A\u0E48","\u0E43\u0E2B\u0E0D\u0E48","\u0E43\u0E2B\u0E21\u0E48","\u0E43\u0E2B\u0E49","\u0E43\u0E2B\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07\u0E43\u0E08","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E43\u0E2B\u0E49\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E43\u0E2B\u0E49\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E43\u0E2B\u0E49\u0E2B\u0E19\u0E49\u0E32","\u0E43\u0E2B\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E2B\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E43\u0E2B\u0E49\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49","\u0E44\u0E01\u0E25","\u0E44\u0E01\u0E25\u0E48\u0E40\u0E01\u0E25\u0E35\u0E48\u0E22","\u0E44\u0E01\u0E48","\u0E44\u0E02\u0E48","\u0E44\u0E0B\u0E15\u0E4C","\u0E44\u0E0B\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E1A\u0E39\u0E25\u0E25\u0E35\u0E48","\u0E44\u0E0B\u0E48\u0E07\u0E48\u0E2D\u0E19","\u0E44\u0E14\u0E49","\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48","\u0E44\u0E14\u0E49\u0E21\u0E32","\u0E44\u0E14\u0E49\u0E22\u0E34\u0E19","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A","\u0E44\u0E14\u0E49\u0E2A\u0E48\u0E27\u0E19","\u0E44\u0E14\u0E49\u0E41\u0E01\u0E48","\u0E44\u0E15\u0E48\u0E2A\u0E27\u0E19","\u0E44\u0E16\u0E01\u0E25\u0E1A","\u0E44\u0E17\u0E21\u0E4C","\u0E44\u0E17\u0E22","\u0E44\u0E1B","\u0E44\u0E1B\u0E2B\u0E32","\u0E44\u0E1F","\u0E44\u0E1F\u0E16\u0E19\u0E19","\u0E44\u0E1F\u0E17\u0E49\u0E32\u0E22","\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E44\u0E1F\u0E25\u0E4C","\u0E44\u0E1F\u0E41\u0E14\u0E07","\u0E44\u0E21\u0E48","\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07","\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E23","\u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E44\u0E23\u0E48","\u0E44\u0E23\u0E49","\u0E44\u0E23\u0E49\u0E2A\u0E32\u0E22","\u0E44\u0E25\u0E01\u0E4C","\u0E44\u0E25\u0E19\u0E4C","\u0E44\u0E25\u0E1F\u0E4C","\u0E44\u0E25\u0E48","\u0E44\u0E27\u0E49","\u0E44\u0E27\u0E49\u0E27\u0E32\u0E07\u0E43\u0E08","\u0E44\u0E27\u0E49\u0E43\u0E08","\u0E44\u0E2B\u0E19","\u0E44\u0E2B\u0E21","\u0E44\u0E2B\u0E27","\u0E44\u0E2B\u0E27\u0E49","\u0E44\u0E2B\u0E27\u0E49\u0E04\u0E23\u0E39","\u0E44\u0E2D"];var Y0=new Set(nu),Z0=16,su=/[\u0E00-\u0E7F]+/g,J0=/[\u0E30-\u0E3A\u0E45\u0E47-\u0E4E\u0E46\u0E2F]/,$0=/[\u0E40-\u0E44]$/,K0=/^(ไม่|การ|ความ|ผู้|นัก|ข้อ|ที่|มี|เป็น|ใน|ของ|และ|หรือ|ให้|จะ|ได้|เพราะ)$/,j0=/^(ว่า|ได้|แล้ว|ๆ|ฯ|ๆๆ)$/;function Q0(i){let t=i.length,e=Array(t+1).fill(1e9),n=Array(t+1).fill(0);e[0]=0;let s=a=>a===t||!J0.test(i[a])&&!$0.test(i[a-1]);for(let a=0;a<t;a++)if(!(e[a]>=1e9)){for(let l=a+1;l<=Math.min(t,a+Z0);l++){if(!s(l))continue;let c=Y0.has(i.slice(a,l)),h=e[a]+(c?1:2.5*(l-a));(h<e[l]||h===e[l]&&c&&l-a>l-n[l])&&(e[l]=h,n[l]=a)}if(e[t]>=1e9&&a===t-1)return[i]}let r=[];for(let a=t;a>0;a=n[a])r.unshift(i.slice(n[a],a));let o=[];for(let a of r){let l=o[o.length-1];l&&(K0.test(l)||j0.test(a))&&l.length+a.length<=11?o[o.length-1]=l+a:o.push(a)}return o}var tv=i=>{let t=document.createElement("span");t.className="th";let e=0,n=i.data,s=[];for(let o of n.matchAll(su))o.index>e&&s.push([n.slice(e,o.index)]),Q0(o[0]).forEach(a=>s.push([a,1])),e=o.index+o[0].length;e<n.length&&s.push([n.slice(e)]);let r="";s.forEach(([o,a],l)=>{if(!a){t.append(o);return}l&&s[l-1][1]&&t.append(document.createElement("wbr"));let c=document.createElement("span");c.textContent=o,t.append(c)}),i.replaceWith(t)};function iu(i){let t=[],e=document.createTreeWalker(i,4);for(;e.nextNode();){let n=e.currentNode,s=n.parentElement;!s||s.closest(".th,textarea,select,option,script,style")||(n.data.match(su)||[]).join("").length<9||t.push(n)}t.forEach(tv)}var ru=i=>new MutationObserver(t=>{for(let e of t)for(let n of e.addedNodes)n.nodeType===1?iu(n):n.nodeType===3&&n.parentElement&&!n.parentElement.closest(".th")&&iu(n.parentElement)}).observe(i,{childList:!0,subtree:!0});var yn={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t==null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}};var Vn=!window.API,zs=null,Zi=i=>{zs=i,Vn||yn.set("civic-tok",i)};Vn||(zs=yn.get("civic-tok"));var Ta=i=>new Promise(t=>setTimeout(t,i));async function Ji(i,...t){if(Vn){await Ta(window.NOR?0:180);let n=JSON.parse(JSON.stringify(window.DEMO_SRV(JSON.stringify({fn:i,a:t}))));if(n.e)throw new Error(n.e);return n.r}let e;for(let n=0;n<3;n++)try{let s=new AbortController,r=setTimeout(()=>s.abort(),35e3),o=await fetch(window.API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:i,a:t}),signal:s.signal});clearTimeout(r);let a=await o.json();if(a.e)throw e=new Error(a.e),e.srv=1,e;return a.r}catch(s){if(s.srv)throw s;if(e=s,ev[i])break;await Ta(900*(n+1))}throw new Error("\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E23\u0E30\u0E1A\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}var ev={wsSubmit:1,bonusAnswer:1},Ee=(i,...t)=>Ji(i,zs,...t),Yi=[],wa=!1,Ea=()=>{},au=i=>Ea=i,Aa=(...i)=>{Yi.push(i),nv()};async function nv(){if(!wa){for(wa=!0;Yi.length;)try{await Ee(...Yi[0]),Yi.shift(),Ea(!0)}catch(i){if(i.srv||Vn){Yi=[],Ea(!1,i.message);break}Ea(!1,"\u0E40\u0E19\u0E47\u0E15\u0E2B\u0E25\u0E38\u0E14 \u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E43\u0E2B\u0E21\u0E48"),await Ta(2500)}wa=!1}}var Zl=async()=>{for(;Yi.length||wa;)await Ta(120)},ou=()=>{Yi=[]};var Pn=window.PUB,Ra="\u0E01\u0E02\u0E04\u0E07\u0E08",Ne=6,oi=3,Jl=200,st=i=>document.getElementById(i),Ti=matchMedia("(prefers-reduced-motion:reduce)").matches,bt=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ln=i=>new Promise(t=>setTimeout(t,i)),Ai=i=>bt(i).replace(/\n/g,"<br>"),$i=["\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E25\u0E32\u0E19\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07"],iv={b:[["b1","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32\u0E2A\u0E31\u0E49\u0E19"],["b2","\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01"],["b3","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07\u0E2A\u0E31\u0E49\u0E19"]],g:[["g1","\u0E1A\u0E4A\u0E2D\u0E1A"],["g2","\u0E2B\u0E32\u0E07\u0E21\u0E49\u0E32"],["g3","\u0E40\u0E1B\u0E35\u0E22\u0E04\u0E39\u0E48"]]},lu=["#f1d2b6","#dcb08a","#b8835c","#7d5236"],cu=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"],sv={mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",phum:"\u0E20\u0E39\u0E21\u0E34",nam:"\u0E19\u0E49\u0E33",praew:"\u0E41\u0E1E\u0E23\u0E27",ton:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},rv=["\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07"],Pe={h:"b1",s:1,b:0},hu=i=>{i&&(/^[bg][123]$/.test(i.h)&&(Pe.h=i.h),lu[i.s]&&(Pe.s=i.s),cu[i.b]&&(Pe.b=i.b))};try{hu(JSON.parse(yn.get("civic-look")||"{}"))}catch{}function uu(i){let t=null,e="1",n={},s=0,r=0,o=!1,a=!1,l,c,h=st("sheet");[h,st("dlg"),st("say"),st("wait")].forEach(ru);let f=()=>i.sheet(h.classList.contains("on")?h.offsetHeight+d:0),d=0;if(new ResizeObserver(f).observe(h),window.visualViewport){let A=visualViewport,C=()=>{d=Math.max(0,Math.round(innerHeight-A.height-A.offsetTop)),h.style.bottom=d+"px",document.documentElement.style.setProperty("--vh",A.height+"px"),f()};A.addEventListener("resize",C),A.addEventListener("scroll",C),C()}let p=(A,C="")=>{h.className="on "+C,h.innerHTML=A,f();let I=st("sc");I&&(I.scrollTop=0)},v=()=>{clearInterval(r),i.kind===2?p('<div id="sc"><h1>\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32</h1></div>',"walk"):(h.className="",f())},y=(A,C=2e3)=>{st("say").textContent=A,st("say").classList.add("on"),clearTimeout(l),C&&(l=setTimeout(()=>st("say").classList.remove("on"),C))},m=()=>st("say").classList.remove("on"),u=(A,C,I,O=Ne)=>{st("prog").textContent=A,st("zn").textContent=C||"",st("dots").innerHTML=I===void 0?"":Array.from({length:O},(X,$)=>'<i class="'+($<I?"on":"")+'"></i>').join("")},T=(A,C,I)=>new Promise(O=>{let X=st("dlg");X.innerHTML="<div><p>"+bt(A)+'</p><div class="two"><button class="go alt">'+bt(I)+'</button><button class="go">'+bt(C)+"</button></div></div>",X.classList.add("on");let[$,Rt]=X.querySelectorAll("button");Rt.focus();let at=Xt=>{X.classList.remove("on"),O(Xt)};Rt.onclick=()=>at(!0),$.onclick=()=>at(!1)}),E,b=A=>{let C=st("wait");clearTimeout(E),C.classList.toggle("on",!!A),A&&(C.children[0].textContent=A.replace(/…$/,""),C.children[2].textContent="\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48",E=setTimeout(()=>C.children[2].textContent="\u0E19\u0E32\u0E19\u0E01\u0E27\u0E48\u0E32\u0E1B\u0E01\u0E15\u0E34\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22 \u0E2D\u0E22\u0E48\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E07\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49",6e3))},L=async(A,C,I)=>{let O=0,X=!1,$=setInterval(()=>{if(I!==s){clearInterval($),X&&b(),X=!1;return}O=i.walking()?0:O+1,O>4&&!X&&(X=!0,b(C))},200);try{await A}finally{clearInterval($),X&&b()}},R=async(A,C)=>{if(!o){o=!0,b(A);try{let I=await C();if(I&&I.ok===!1)throw new Error(I.error||"\u0E17\u0E33\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");return I}catch(I){return/เข้าระบบใหม่/.test(I.message)&&(Zi(null),V()),y(I.message,4200),null}finally{o=!1,b()}}},P=A=>A===s,B=(A,C)=>{let I=st("view");I.textContent=A,I.hidden=!A,I.onclick=C},g=()=>i.low?B(i.low()?"\u0E20\u0E32\u0E1E: \u0E40\u0E1A\u0E32":"\u0E20\u0E32\u0E1E: \u0E2A\u0E27\u0E22",()=>{i.low(!i.low()),g()}):B(""),x=A=>{let C=Pn.C[A]||["",""],I=st("big"),O=I.querySelector("img");O.src="img/"+A+".jpg",O.alt=C[0],I.querySelector("div").textContent=C[0]+" \u0E20\u0E32\u0E1E: "+C[1],I.classList.add("on")};st("big").querySelector("button").onclick=()=>st("big").classList.remove("on");let S=(A,C="ph")=>'<button class="'+C+'" data-ph="'+A+'" aria-label="\u0E14\u0E39\u0E20\u0E32\u0E1E '+bt((Pn.C[A]||[""])[0])+'" style="background-image:url(img/'+A+'.jpg)"><span>\u0E41\u0E15\u0E30\u0E02\u0E22\u0E32\u0E22</span></button>';h.addEventListener("click",A=>{let C=A.target.closest("[data-ph]");C&&x(C.dataset.ph)}),addEventListener("pointerdown",A=>{i.walking()&&!A.target.closest("button")&&i.fast()}),au((A,C)=>{st("net").textContent=A?"":C,st("net").classList.toggle("on",!A)}),document.addEventListener("visibilitychange",()=>{document.hidden&&a&&(Aa("examFlag",+e,"leave"),setTimeout(()=>y("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E23\u0E30\u0E1A\u0E1A\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E39\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E25\u0E49\u0E27",4e3),400))}),h.addEventListener("paste",A=>{A.target.matches("textarea,input[type=text]")&&(A.preventDefault(),y("\u0E27\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E14\u0E49\u0E27\u0E22\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E19\u0E30",2600),a&&Aa("examFlag",+e,"paste"))});let G=A=>{n.at=Date.now(),n.look={...Pe},t&&!Vn&&yn.set("civic-d:"+t.id,JSON.stringify(n)),clearTimeout(c),t&&!t.trial&&(c=setTimeout(()=>Ee("save",{...n,created:!0,house:n.house||{},exp:t.exp}).catch(()=>{}),A?50:15e3))};async function V(){s++,a=!1,t=null,ou(),i.home(),u("\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E2A31101 \u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07"),g();let A='<div class="two"><button class="go alt" id="bt">\u0E04\u0E23\u0E39\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</button><button class="go" id="b1" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</button></div>';b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07");let C;try{C=await Ji("rooms"),b()}catch(X){b(),p('<div id="sc"><h1>\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</h1><p class="sm">'+bt(X.message)+'</p></div><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button>'),st("b1").onclick=V;return}p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07</h1><label class="f">\u0E2B\u0E49\u0E2D\u0E07<select id="rm"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07</option>'+C.map(X=>"<option>"+bt(X.room)+"</option>").join("")+'</select></label><label class="f">\u0E0A\u0E37\u0E48\u0E2D<select id="nm" disabled><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</option></select></label><label class="f">PIN 4 \u0E2B\u0E25\u0E31\u0E01<input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" disabled></label><p class="sm" id="hint"></p></div>'+A);let I=[],O=()=>{let X=I.find(Rt=>Rt.no==st("nm").value);st("pin").disabled=!X,st("hint").textContent=X?X.hasPin?"\u0E43\u0E0A\u0E49 PIN \u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E44\u0E27\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E16\u0E49\u0E32\u0E25\u0E37\u0E21\u0E43\u0E2B\u0E49\u0E1A\u0E2D\u0E01\u0E04\u0E23\u0E39":"\u0E40\u0E02\u0E49\u0E32\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E15\u0E31\u0E49\u0E07 PIN \u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 4 \u0E2B\u0E25\u0E31\u0E01\u0E17\u0E35\u0E48\u0E08\u0E33\u0E44\u0E14\u0E49":"";let $=X&&/^\d{4}$/.test(st("pin").value);st("b1").disabled=!$,st("b1").textContent=st("rm").value?X?$?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E2A\u0E48 PIN 4 \u0E2B\u0E25\u0E31\u0E01":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19"};st("rm").onchange=async()=>{I=[];let X=st("rm").value;if(X){let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u2026",()=>Ji("roster",X));if(!$)return;I=$}st("nm").innerHTML='<option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D</option>'+I.map($=>'<option value="'+$.no+'">'+$.no+". "+bt($.name)+"</option>").join(""),st("nm").disabled=!I.length,O()},st("nm").onchange=O,st("pin").oninput=O,st("b1").onclick=async()=>{let X=I.find(Rt=>Rt.no==st("nm").value);if(!X||!X.hasPin&&!await T("\u0E15\u0E31\u0E49\u0E07 PIN "+st("pin").value+" \u0E43\u0E2B\u0E49 "+X.name+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E08\u0E33\u0E44\u0E27\u0E49\u0E43\u0E0A\u0E49\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21","\u0E43\u0E0A\u0E48 \u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E41\u0E01\u0E49\u0E01\u0E48\u0E2D\u0E19"))return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>Ji("login",st("rm").value,X.no,st("pin").value));$&&(Zi($.token),Q())},st("bt").onclick=()=>Vn?et(window.DEMO_PIN):J()}function J(){p('<div id="sc"><h1>\u0E04\u0E23\u0E39\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</h1><p class="sm">\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E38\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22 \u0E1C\u0E25\u0E44\u0E21\u0E48\u0E25\u0E07\u0E15\u0E32\u0E23\u0E32\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19</p><label class="f">PIN \u0E04\u0E23\u0E39<input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></label></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E42\u0E2B\u0E21\u0E14\u0E04\u0E23\u0E39</button></div>'),st("bx").onclick=V,st("b1").onclick=()=>et(st("pin").value)}async function et(A){let C=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E42\u0E2B\u0E21\u0E14\u0E04\u0E23\u0E39\u2026",async()=>{let I=await Ji("tLogin",A);return I.ok?Ji("trialLogin",I.tt):I});C&&(Zi(C.token),Q())}let Y=A=>A.split(" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08: "),lt=A=>A?A.done?A.fate==="remed"&&!A.remedDone?"\u0E44\u0E14\u0E49 "+A.mc+"/"+A.of+" \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23":A.fate==="bonus"&&!A.bonusTried?"\u0E44\u0E14\u0E49 "+A.mc+"/"+A.of+" \u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E23\u0E2D\u0E2D\u0E22\u0E39\u0E48":"\u0E44\u0E14\u0E49 "+A.mc+"/"+A.of+(A.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+A.bonus:""):A.i>=30?"\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19":"\u0E17\u0E33\u0E16\u0E36\u0E07\u0E02\u0E49\u0E2D "+A.i:"";function q(){let A=t.u[e],C=[],I=n.wsd||{};for(let $ of A.order){let Rt=A.ws[$],[at,Xt]=Y(Rt.title),ee=I[e+":"+$];C.push({b:at,t:at+" "+Xt,s:Rt.status==="ok"?"\u0E44\u0E14\u0E49 "+Rt.score+" \u0E40\u0E15\u0E47\u0E21 10":Rt.status==="redo"?"\u0E04\u0E23\u0E39\u0E43\u0E2B\u0E49\u0E41\u0E01\u0E49\u0E41\u0E25\u0E49\u0E27\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48":Rt.tries?"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":Rt.open?ee&&Object.keys(ee.ans||{}).length?"\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49":"\u0E17\u0E33\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:Rt.open||Rt.tries>0,done:Rt.tries>0&&Rt.status!=="redo",go:()=>xt($)})}let O=A.ex,X=O&&O.done&&!(O.fate==="remed"&&!O.remedDone)&&!(O.fate==="bonus"&&!O.bonusTried);return C.push({t:"\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22 30 \u0E02\u0E49\u0E2D",s:O?lt(O):A.exam?"\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:A.exam||!!O,done:!!X,go:()=>O&&O.done?Qt():Nt()}),C.push({t:"\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01",s:A.prac?"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+A.pr+"/30":"\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E2D\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08",on:A.prac,done:A.pr>=30,go:de}),C.push({t:"\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level",s:"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+A.al.ok+"/"+A.al.n,on:A.open,done:A.al.ok>=A.al.n,go:D}),C}async function Q(A){s++,a=!1,clearInterval(r),m();let C=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>Ee("home"));if(!C){!t&&zs?(p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</h1></div><div class="two"><button class="go alt" id="bx">\u0E40\u0E02\u0E49\u0E32\u0E43\u0E2B\u0E21\u0E48</button><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button></div>'),st("bx").onclick=()=>{Zi(null),V()},st("b1").onclick=()=>Q()):t&&ft();return}let I=!t||t.id!==C.id;if(t=C,I){let O=null;if(!Vn)try{O=JSON.parse(yn.get("civic-d:"+C.id))}catch{}let X=C.state||{};n=O&&(O.at||0)>(X.at||0)?{...X,...O}:X,hu(n.look),await i.dress(Pe);let $=yn.get("civic-unit");if(e=t.u[$]&&t.u[$].open?$:Object.keys(t.u).find(Rt=>t.u[Rt].open)||"1",!C.trial&&!X.created)return G(!0),Pt(!0)}ft()}function ft(){s++,a=!1,clearInterval(r),i.home(),yn.set("civic-unit",e);let A=t.u[e],C=q(),I=C.find($=>$.on&&!$.done),O=t.exp/Jl|0,X=Object.values(t.u).reduce(($,Rt)=>$+Rt.z.length,0);u("\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e,A.t),g(),p('<div class="me"><b>'+bt(t.name)+"</b><span>\u0E40\u0E25\u0E40\u0E27\u0E25 "+(O+1)+" \xB7 "+t.exp+' EXP</span><i><u style="width:'+t.exp%Jl/Jl*100+'%"></u></i></div>'+(t.ann?'<p class="ann">'+bt(t.ann)+"</p>":"")+'<div class="un" role="group" aria-label="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22">'+Object.keys(t.u).map($=>'<button data-u="'+$+'" class="'+(t.u[$].open?"":"off")+'" aria-label="\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+$+" "+bt(t.u[$].t)+'" aria-pressed="'+($===e)+'">'+$+"</button>").join("")+'</div><div id="sc" class="st">'+C.map(($,Rt)=>'<button data-i="'+Rt+'" class="'+($.done?"done":$===I?"nx":"")+'" '+($.on?"":"disabled")+"><b>"+bt($.t)+"</b><span>"+bt($.s)+"</span></button>").join("")+"</div>"+(I?'<button class="go" id="b1">'+(I.s==="\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49"||/ถึงข้อ|เหลือ/.test(I.s)?"\u0E17\u0E33\u0E15\u0E48\u0E2D: ":"\u0E40\u0E23\u0E34\u0E48\u0E21: ")+bt(I.b||I.t)+"</button>":"")+'<div class="tri"><button id="bd">\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27</button><button id="bc">\u0E01\u0E32\u0E23\u0E4C\u0E14 '+X+'/35</button><button id="bo">'+(t.trial?"\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07":"\u0E2D\u0E2D\u0E01")+"</button></div>","home"),h.querySelectorAll("[data-u]").forEach($=>$.onclick=()=>{e=$.dataset.u,ft()}),h.querySelectorAll("[data-i]").forEach($=>$.onclick=()=>C[$.dataset.i].go()),I&&(st("b1").onclick=I.go),st("bd").onclick=()=>Pt(),st("bc").onclick=()=>Jt(),st("bo").onclick=async()=>{if(t.trial)if(await T("\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E25\u0E49\u0E32\u0E07","\u0E44\u0E21\u0E48\u0E25\u0E49\u0E32\u0E07")){for(let $ in n.wsd||{})$.startsWith(e+":")&&delete n.wsd[$];await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E25\u0E49\u0E32\u0E07\u2026",()=>Ee("trialReset",+e,!1)),Q(!0)}else await T("\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u0E02\u0E2D\u0E07\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E44\u0E2B\u0E21","\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&(Zi(null),V());else await T("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E01\u0E21\u0E1A\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E17\u0E33\u0E44\u0E27\u0E49\u0E44\u0E21\u0E48\u0E2B\u0E32\u0E22","\u0E2D\u0E2D\u0E01","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&(await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u2026",()=>Ee("save",{...n,created:!0,house:n.house||{},exp:t.exp})),Zi(null),V())}}let Mt;function Pt(A){i.room(),u("\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"),g();let C=Pe.h[0],I=X=>'aria-pressed="'+X+'"';p('<div id="sc"><div class="row"><button data-g="b" '+I(C==="b")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E0A\u0E32\u0E22</button><button data-g="g" '+I(C==="g")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E2B\u0E0D\u0E34\u0E07</button></div><h2>\u0E17\u0E23\u0E07\u0E1C\u0E21</h2><div class="row">'+iv[C].map(X=>'<button class="hr" data-h="'+X[0]+'" aria-label="'+X[1]+'" '+I(Pe.h===X[0])+' style="background-image:url(img/th_'+X[0]+'.webp)"></button>').join("")+'</div><div class="two"><div><h2>\u0E2A\u0E35\u0E1C\u0E34\u0E27</h2><div class="row">'+lu.map((X,$)=>'<button class="sw" data-s="'+$+'" aria-label="\u0E2A\u0E35\u0E1C\u0E34\u0E27\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+($+1)+'" '+I(Pe.s===$)+' style="background-color:'+X+'"></button>').join("")+'</div></div><div><h2>\u0E2A\u0E35\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E40\u0E1B\u0E49</h2><div class="row">'+cu.map((X,$)=>'<button class="sw" data-b="'+$+'" aria-label="\u0E2A\u0E35\u0E40\u0E1B\u0E49\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+($+1)+'" '+I(Pe.b===$)+' style="background-color:'+X+'"></button>').join("")+'</div></div></div></div><button class="go" id="b1">'+(A?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E19\u0E35\u0E49")+"</button>"),st("b1").onclick=()=>{yn.set("civic-look",JSON.stringify(Pe)),G(!0),i.face("calm"),ft()};let O=(X,$)=>h.querySelectorAll("["+X+"]").forEach(Rt=>Rt.onclick=async()=>{$(Rt.getAttribute(X)),await i.dress({...Pe}),Pt(A),i.face("happy"),i.jump(.5),clearTimeout(Mt),Mt=setTimeout(()=>st("prog").textContent==="\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"&&i.face("calm"),1200)});O("data-g",X=>{Pe.h[0]!==X&&(Pe.h=X+Pe.h[1])}),O("data-h",X=>Pe.h=X),O("data-s",X=>Pe.s=+X),O("data-b",X=>Pe.b=+X)}function Jt(){u("\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E30\u0E2A\u0E21","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let A=Pn.U[e].F,C=t.u[e].z;p('<div class="un">'+Object.keys(t.u).map(I=>'<button data-u="'+I+'" aria-pressed="'+(I===e)+'">'+I+"</button>").join("")+'</div><div id="sc"><p class="sm">'+(C.length<5?"\u0E1C\u0E48\u0E32\u0E19\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E43\u0E19\u0E2A\u0E2D\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01 \u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E43\u0E1A\u0E19\u0E31\u0E49\u0E19 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07":"\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07")+'</p><div class="cd">'+A.map((I,O)=>C.includes(O)?'<button data-c="'+O+'" style="--c:'+I.c[0]+'"><i style="background-image:url(img/'+I.k+'_idle.webp)"></i><b>'+bt(I.n)+"</b></button>":'<div class="no"><i style="background-image:url(img/'+I.k+'_idle.webp)"></i><b>'+$i[O]+"</b></div>").join("")+'</div></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall"),st("b1").onclick=ft,h.querySelectorAll("[data-u]").forEach(I=>I.onclick=()=>{e=I.dataset.u,Jt()}),h.querySelectorAll("[data-c]").forEach(I=>I.onclick=()=>K(+I.dataset.c,Jt))}function K(A,C){let I=Pn.U[e].F[A];p('<div id="sc" class="cb" style="--c:'+I.c[0]+'"><div class="cf"><i style="background-image:url(img/'+I.k+'_idle.webp)"></i><div><h1>'+bt(I.n)+'</h1><p class="sm">'+bt(I.d)+"</p></div></div>"+I.s.map(O=>Pn.K[O]).filter(Boolean).map(O=>'<div class="ex"><strong>'+bt(O[0])+"</strong><p>"+Ai(O[2])+'</p><p class="sm">'+bt(O[1])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A</button>',"tall"),st("b1").onclick=C}let ot=[],ct=0,dt="",gt=-1,Ft=[],zt=[],ie=0,Vt=()=>dt==="exam",le=()=>Pn.U[e].F,F=A=>A%Ne>=oi,Xe=()=>u((Vt()?"\u0E2A\u0E2D\u0E1A ":"\u0E1D\u0E36\u0E01 ")+"\u0E02\u0E49\u0E2D "+(ct+1)+"/"+ot.length,$i[ct/Ne|0],ct%Ne),Kt=()=>B("\u0E1E\u0E31\u0E01",async()=>{await T(Vt()?"\u0E1E\u0E31\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E1A\u0E44\u0E27\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E17\u0E33\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":"\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E04\u0E23\u0E1A\u0E22\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49","\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01","\u0E17\u0E33\u0E15\u0E48\u0E2D")&&(s++,clearInterval(r),Vt()&&(b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026"),await Zl(),b()),Q())});function jt(A,C,I){dt=A,ot=C,ct=I,Ft=[],zt=[],ie=0,s++;let O=s;a=A==="exam",o=!1,i.set(Bs[e].map((X,$)=>({key:X,stop:$*Ne+2})),le()),i.from((ct/oi|0)*oi+(ct?2:0)),Kt(),v(),y($i[ct/Ne|0],1800),Ut(O)}async function Nt(){let A=t.u[e],C="";if(!A.ex&&(p('<div id="sc"><h1>\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+e+'</h1><div class="ex"><p>30 \u0E02\u0E49\u0E2D \u0E41\u0E25\u0E49\u0E27\u0E15\u0E48\u0E2D\u0E14\u0E49\u0E27\u0E22\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 2 \u0E02\u0E49\u0E2D \u0E2A\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p><p>\u0E41\u0E15\u0E48\u0E25\u0E30\u0E02\u0E49\u0E2D\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32 \u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E44\u0E21\u0E48\u0E1A\u0E2D\u0E01\u0E16\u0E39\u0E01\u0E1C\u0E34\u0E14\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32\u0E08\u0E30\u0E08\u0E1A</p><p>\u0E16\u0E49\u0E32\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E04\u0E23\u0E39\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07</p></div>'+(t.needCode&&!t.trial?'<label class="f">\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E2D\u0E1A\u0E08\u0E32\u0E01\u0E04\u0E23\u0E39<input id="cd" autocomplete="off"></label>':"")+'</div><div class="two"><button class="go alt" id="bx">\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19</button><button class="go" id="b1">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2A\u0E2D\u0E1A</button></div>'),st("bx").onclick=ft,!await new Promise(X=>st("b1").onclick=()=>{C=st("cd")?st("cd").value:"",X(1)})))return;let I=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",()=>Ee("examStart",+e,C));if(!I)return A.ex||!t?0:Nt();if(Zt=I.w,ht=I.wset,I.i>=I.items.length)return dt="exam",a=!0,s++,i.set(),i.hall(!0),Kt(),Ot(0);jt("exam",I.items,I.i)}async function de(){let A=le();u("\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E22\u0E48\u0E32\u0E19\u0E44\u0E2B\u0E19\u0E01\u0E48\u0E2D\u0E19</h1><p class="sm">\u0E23\u0E39\u0E49\u0E1C\u0E25\u0E17\u0E31\u0E19\u0E17\u0E35\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E16\u0E39\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E44\u0E14\u0E49\u0E02\u0E49\u0E2D\u0E25\u0E30 2 EXP</p><div class="go2">'+A.map((I,O)=>'<button data-f="'+O+'"><i style="background-image:url(img/'+I.k+'_idle.webp)"></i>'+$i[O].replace("\u0E22\u0E48\u0E32\u0E19","").replace("\u0E25\u0E32\u0E19","")+"</button>").join("")+'</div></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go" id="b1">\u0E1D\u0E36\u0E01\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22</button></div>');let C=async I=>{let O=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01\u2026",()=>Ee("pracStart",+e));O&&jt("prac",O.items,I*Ne)};st("bx").onclick=ft,st("b1").onclick=()=>C(0),h.querySelectorAll("[data-f]").forEach(I=>I.onclick=()=>C(+I.dataset.f))}async function Ut(A){let C=ct/Ne|0;if(Xe(),v(),F(ct)){if(await L(i.toFoe(C),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32",A),!P(A))return;let I=le()[C];if(y(I.n+" \u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48",0),await Ln(Ti?200:900),!P(A))return;let O=Ne-ct%Ne;p('<div id="sc"><h1>'+bt(I.n)+'</h1><p class="sm">'+bt(I.d)+'</p></div><button class="go" id="b1">\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D '+O+" \u0E02\u0E49\u0E2D</button>"),st("b1").onclick=()=>{m(),At(I.n)}}else{if(await L(i.toNpc(C),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",A),!P(A))return;i.talk(C,ct%oi),await Ln(Ti?50:350),P(A)&&At(ai[Bs[e][C]])}}let w=()=>{let A=ct/Ne|0;Xe(),F(ct)?(i.shake(A,1),At(le()[A].n)):(i.talk(A,ct%oi),At(ai[Bs[e][A]]))},_=(A,C)=>'<div class="ops'+(C?" one":"")+'">'+A.map((I,O)=>'<button data-k="'+O+'" aria-pressed="false"><b>'+(C===2?O+1:Ra[O])+"</b><span>"+bt(I)+"</span></button>").join("")+"</div>",H=(A,C)=>{let I=[...h.querySelectorAll(".ops button")];return I.forEach(O=>O.onclick=()=>{gt=+O.dataset.k,I.forEach(X=>{X.classList.toggle("sel",X===O),X.setAttribute("aria-pressed",X===O)}),st("ok").disabled=!1,st("ok").textContent=A(gt),i.face("sure"),C&&C()}),I},tt=(A,C,I)=>{A.forEach(O=>O.disabled=!0),A[C].classList.add("right"),I>=0&&I!==C&&A[I].classList.add("wrong")},rt=A=>A.replace(/ ((?:[กขคง] (?:และ )?)+ผิด)/g," / $1").split(" / "),j=(A,C,I)=>{let O=document.createElement("div");O.className="ex",O.innerHTML='<strong style="color:var(--'+(A?"ok":"no")+')">'+C+"</strong>"+rt(I).map($=>"<p>"+bt($)+"</p>").join("");let X=st("sc");X.append(O),X.scrollTo({top:O.offsetTop-X.offsetTop-6,behavior:Ti?"auto":"smooth"})};function At(A){let C=ot[ct],I=C.secs;gt=-1;let O=!1;i.face("calm"),p('<div class="who"><b>'+bt(A)+" <em>\u0E16\u0E32\u0E21\u0E02\u0E49\u0E2D "+(ct%oi+1)+" \u0E08\u0E32\u0E01 "+oi+'</em></b><span id="ts"></span></div><div id="tm"><i></i></div><div id="sc"><div>'+(C.img?S(C.img):"")+'<h1 class="qq">'+bt(C.q)+"</h1></div>"+_(C.o)+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>');let X=H(be=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[be]),$=s,Rt=async()=>{if(O||!P($))return;O=!0,st("big").classList.remove("on"),clearInterval(r);let be=ct/Ne|0;if(X.forEach(me=>me.disabled=!0),st("ok").disabled=!0,st("ok").textContent=gt<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27",u(st("prog").textContent,$i[be],ct%Ne+1),Ft.push([ct,gt]),Vt())return Aa("examAnswer",+e,ct,gt<0?null:gt,gt<0),i.face("sure"),F(ct)&&i.shake(be,.8),await Ln(Ti?120:600),vt($);let se=gt===C.a;zt.push([C.qi,gt<0?-1:C.p[gt]]),tt(X,C.a,gt),i.face(se?"happy":"sad"),se?F(ct)?i.cheer(be):i.cheer():F(ct)&&i.shake(be,.5),j(se,se?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":(gt<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48")+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D "+Ra[C.a],C.e),st("ok").disabled=!1,st("ok").textContent="\u0E44\u0E1B\u0E15\u0E48\u0E2D",st("ok").onclick=()=>{st("ok").onclick=null,vt($)}};st("ok").onclick=Rt;let at=performance.now();clearInterval(r);let Xt=!1,ee=!1;r=setInterval(()=>{let be=(performance.now()-at)/1e3,se=Math.max(0,I-be);st("tm").firstElementChild.style.width=se/I*100+"%",st("ts").textContent=(se/60|0)+":"+String(Math.floor(se%60)).padStart(2,"0"),be>8&&!ee&&gt<0&&(ee=!0,i.face("think")),se<12&&!Xt&&(Xt=!0,i.face("shock")),se<=0&&Rt()},200)}async function vt(A){if(!P(A))return;let C=ct%Ne,I=ct/Ne|0;if(ct++,ct%oi)return w();if(v(),C<oi)return i.hush(I),Ut(A);if(i.sad(I),i.face("happy"),i.jump(),await Ln(900),!P(A))return;i.gone(I);let O=le()[I],X=!t.u[e].z.includes(I);if(X&&t.u[e].z.push(I),y(O.w,2600),await Ln(1900),!!P(A)){if(X&&(y("\u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14 "+O.n,1900),await Ln(900)),!Vt()){let $=zt;zt=[];let Rt=Ft.slice(-Ne).filter(at=>ot[at[0]].a===at[1]).length;if(Ee("pracSave",+e,$,I).then(at=>{ie+=at.add||0,at.add&&y($i[I]+" \u0E16\u0E39\u0E01 "+Rt+" \u0E08\u0E32\u0E01 "+$.length+" \u0E44\u0E14\u0E49 "+at.add+" EXP",2400)}).catch(at=>y(at.message,3e3)),await Ln(300),!P(A))return}if(I<4)return Ut(A);u("\u0E16\u0E36\u0E07\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07",$i[4],Ne),i.face("calm"),await i.hall(),P(A)&&(Vt()?Ot(0):St())}}async function St(){let A=Ft,C=A.filter(O=>ot[O[0]].a===O[1]).length;i.face(C>=A.length*.6?"happy":"calm"),i.jump(),await Ln(200),u("\u0E08\u0E1A\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let I=A.filter(O=>ot[O[0]].a!==O[1]);p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E16\u0E39\u0E01 '+C+" \u0E08\u0E32\u0E01 "+A.length+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(ie?"\u0E44\u0E14\u0E49\u0E40\u0E1E\u0E34\u0E48\u0E21 "+ie+" EXP ":"")+(I.length?"\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19":"\u0E16\u0E39\u0E01\u0E04\u0E23\u0E1A\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D")+"</p>"+I.map(([O])=>'<div class="ex"><p><b>'+bt(ot[O].q)+"</b></p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+bt(ot[O].o[ot[O].a])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),st("b1").onclick=()=>Q()}let Zt=[],ht="",yt=()=>"civic-w:"+t.id+":"+e,Lt=null;function Ot(A){m();let C=Zt[A],I=s;(!Lt||Lt.k!==yt())&&(Lt={k:yt(),a:{},...JSON.parse(!Vn&&yn.get(yt())||"null")||{}}),u("\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 "+(A+1)+"/"+Zt.length,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),i.face("think");let O=A+1===Zt.length;p('<div id="sc"><div class="ex"><p>'+Ai(C.scen)+"</p></div>"+C.subs.map((X,$)=>'<label class="fq">'+bt(X.q)+" <em>"+X.max+' \u0E04\u0E30\u0E41\u0E19\u0E19</em></label><textarea rows="4" data-w="'+A+"_"+$+'" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A">'+bt(Lt.a[A+"_"+$])+"</textarea>").join("")+'</div><div class="two">'+(A?'<button class="go alt" id="bx">\u0E02\u0E49\u0E2D\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32</button>':'<span class="sm mid">\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E48\u0E32\u0E07\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</span>')+'<button class="go" id="b1">'+(O?"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A":"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall"),h.querySelectorAll("[data-w]").forEach(X=>X.oninput=()=>{Lt.a[X.dataset.w]=X.value,Vn||yn.set(yt(),JSON.stringify({a:Lt.a}))}),A&&(st("bx").onclick=()=>Ot(A-1)),st("b1").onclick=async()=>{if(!O)return Ot(A+1);let X=[];if(Zt.forEach((Rt,at)=>Rt.subs.forEach((Xt,ee)=>{String(Lt.a[at+"_"+ee]||"").trim()||X.push(at+1+"."+(ee+1))})),!await T(X.length?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E02\u0E49\u0E2D "+X.join(", ")+" \u0E2A\u0E48\u0E07\u0E40\u0E25\u0E22\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E33\u0E15\u0E48\u0E2D":"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E17\u0E33\u0E15\u0E48\u0E2D"))return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",async()=>(await Zl(),Ee("examFinish",+e,Lt.a)));!$||!P(I)||(a=!1,yn.set(yt(),null),Lt=null,t.u[e].ex=$.view.exam,t.u[e].prac=!0,Qt(!0))}}let wt=A=>A.keys.map((C,I)=>'<div class="ln"><b style="color:var(--'+(C.ok?"ok":"no")+')">\u0E02\u0E49\u0E2D '+(I+1)+(C.ok?" \u0E16\u0E39\u0E01":" \u0E1C\u0E34\u0E14")+"</b> "+bt(C.q)+"<br>"+(C.ok?"":"\u0E15\u0E2D\u0E1A: "+bt(C.yours==null?"\u0E44\u0E21\u0E48\u0E17\u0E31\u0E19":C.yours)+"<br>")+"\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+bt(C.right)+"<br>"+rt(C.why).map(bt).join("<br>")+"</div>").join("");function Qt(A){m();let C=t.u[e].ex,I=C.fate==="remed"&&!C.remedDone,O=C.fate==="bonus"&&!C.bonusTried;A||i.home(),B(""),i.face(I?"calm":"happy"),A&&!I&&i.cheer(),u("\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E44\u0E14\u0E49 '+C.mc+" \u0E08\u0E32\u0E01 "+C.of+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(A?"\u0E44\u0E14\u0E49 "+C.mc*10+" EXP ":"")+(C.wscore==null?"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E44\u0E14\u0E49 "+C.wscore+" \u0E40\u0E15\u0E47\u0E21 10")+(C.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+C.bonus+" \u0E04\u0E30\u0E41\u0E19\u0E19":"")+"</p>"+(C.wfb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+bt(C.wfb)+"</p></div>":"")+(I?'<div class="ex"><strong>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</strong><p>\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23 \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E32\u0E14\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 3 \u0E02\u0E49\u0E2D\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25 \u0E1C\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E1B\u0E23\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</p></div>':"")+(O?'<div class="ex"><strong>\u0E44\u0E14\u0E49\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 80 \u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B</strong><p>\u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A 3 \u0E02\u0E49\u0E2D \u0E02\u0E49\u0E2D\u0E25\u0E30 1 \u0E04\u0E30\u0E41\u0E19\u0E19 \u0E15\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p></div>':"")+((C.weak||[]).length?'<div class="ex"><strong>\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19</strong>'+C.weak.slice(0,4).map($=>'<div class="ln">'+bt($.name)+" \u0E1C\u0E34\u0E14 "+$.wrong+" \u0E02\u0E49\u0E2D</div>").join("")+"</div>":"")+(C.keys||t.u[e].key?'<details class="ex" id="ky"><summary>\u0E14\u0E39\u0E40\u0E09\u0E25\u0E22\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D</summary><div>'+(C.keys?wt(C):"")+"</div></details>":"")+'</div><div class="'+(I||O?"two":"")+'"><button class="go'+(I||O?" alt":"")+'" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'+(I?'<button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23</button>':O?'<button class="go" id="b1">\u0E17\u0E33\u0E42\u0E1A\u0E19\u0E31\u0E2A</button>':"")+"</div>");let X=st("ky");X&&!C.keys&&(X.ontoggle=async()=>{if(!X.open||C.keys)return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E09\u0E25\u0E22\u2026",()=>Ee("status",+e));$&&$.exam&&$.exam.keys&&(C.keys=$.exam.keys,X.lastElementChild.innerHTML=wt(C))}),st("bx").onclick=()=>Q(),I&&(st("b1").onclick=Gt),O&&(st("b1").onclick=ue)}async function Gt(){let A=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u2026",()=>Ee("remedStart",+e));if(!A)return;let C=A.items,I=Bs[e].slice(0,C.length),O=C.findIndex(at=>!at.ok);if(O<0)return Q();s++;let X=s;i.set(I.map((at,Xt)=>({key:at,stop:2+Xt*3}))),i.from(O?2+O*3:0),B("\u0E1E\u0E31\u0E01",()=>{s++,Q()});let $=async()=>{u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+"/"+C.length,O,C.length),v(),await L(i.toNpc(O),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",X),P(X)&&(i.talk(O,O),await Ln(Ti?50:350),P(X)&&Rt())},Rt=()=>{let at=C[O],Xt=Pn.U[e].F.find(se=>se.s.includes(at.card)),ee=(Xt?Xt.s:[at.card]).map(se=>Pn.K[se]).filter(Boolean);gt=-1,i.face("calm"),p('<div class="who"><b>'+bt(ai[I[O]])+" <em>\u0E16\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+" \u0E08\u0E32\u0E01 "+C.length+'</em></b></div><div id="sc"><p class="sm">'+bt(at.topic)+"</p>"+(ee.length?'<details class="ex"><summary>\u0E17\u0E1A\u0E17\u0E27\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E15\u0E2D\u0E1A</summary>'+ee.map(se=>"<p><b>"+bt(se[0])+"</b> "+Ai(se[2])+"</p>").join("")+"</details>":"")+"<div>"+(at.img?S(at.img):"")+'<h1 class="qq">'+bt(at.q)+"</h1></div>"+_(at.o)+'<label class="fq">\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23\u0E08\u0E36\u0E07\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49 <em>\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23</em></label><textarea id="rs" rows="3" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07"></textarea></div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>',"tall");let be=H(()=>"\u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E33\u0E15\u0E2D\u0E1A");st("ok").onclick=async()=>{if(st("rs").value.replace(/\s/g,"").length<20){y("\u0E40\u0E02\u0E35\u0E22\u0E19\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23",2600),st("rs").focus();return}let se=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026",()=>Ee("remedAnswer",+e,O,gt,st("rs").value));if(!(!se||!P(X))){if(!se.right){i.face("sad"),y("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E17\u0E1A\u0E17\u0E27\u0E19\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48",3e3);return}m(),C[O].ok=!0,be.forEach(me=>me.disabled=!0),st("rs").disabled=!0,be[gt].classList.add("right"),i.face("happy"),i.cheer(),u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+"/"+C.length,O+1,C.length),j(!0,"\u0E1C\u0E48\u0E32\u0E19\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27",se.why||""),st("ok").textContent=se.left?"\u0E44\u0E1B\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B":"\u0E1C\u0E48\u0E32\u0E19\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27 \u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01",st("ok").onclick=()=>{if(!se.left||(i.hush(O),O=C.findIndex((me,Me)=>Me>O&&!me.ok),O<0))return Q();$()}}}};$()}async function ue(){let A=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u2026",()=>Ee("bonusGet",+e));if(!A)return;let C=A.items.map(X=>({q:X.q.replace(/^โบนัส \d+: ?/,""),p:X.o.map(($,Rt)=>Rt).sort(()=>Math.random()-.5),o:X.o})),I=[],O=X=>{let $=C[X];gt=-1,i.face("calm"),u("\u0E42\u0E1A\u0E19\u0E31\u0E2A","\u0E02\u0E49\u0E2D "+(X+1)+"/"+C.length),p('<div id="sc"><h1 class="qq">'+bt($.q)+"</h1>"+_($.p.map(Rt=>$.o[Rt]))+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>'),H(Rt=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[Rt]),st("ok").onclick=async()=>{if(I[X]=$.p[gt],X+1<C.length)return O(X+1);let Rt=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u2026",()=>Ee("bonusAnswer",+e,I));Rt&&(i.face("happy"),Rt.got&&i.cheer(),p('<div id="sc"><h1>\u0E44\u0E14\u0E49\u0E42\u0E1A\u0E19\u0E31\u0E2A '+Rt.got+" \u0E08\u0E32\u0E01 3 \u0E04\u0E30\u0E41\u0E19\u0E19</h1>"+C.map((at,Xt)=>'<div class="ex"><strong style="color:var(--'+(I[Xt]===Rt.right[Xt]?"ok":"no")+')">'+(I[Xt]===Rt.right[Xt]?"\u0E16\u0E39\u0E01":"\u0E1C\u0E34\u0E14")+"</strong><p>"+bt(at.q)+"</p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+bt(at.o[Rt.right[Xt]])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),st("b1").onclick=()=>Q())}};O(0)}async function D(){let A=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32\u2026",()=>Ee("alGet",+e));if(!A)return;let C=A.items,I=0,O=X=>{let $=C[X];gt=-1,i.face("calm"),B(""),u("\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level","\u0E02\u0E49\u0E2D "+(X+1)+"/"+C.length),p('<div class="who"><b>A-Level \u0E1B\u0E35 '+$.y+" \u0E02\u0E49\u0E2D "+$.no+' <em>\u0E44\u0E21\u0E48\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19</em></b></div><div id="sc"><div>'+$.s.map(at=>'<h1 class="qq">'+bt(at)+"</h1>").join("")+"</div>"+_($.o,2)+'<p class="sm">\u0E17\u0E35\u0E48\u0E21\u0E32: '+bt($.src)+'</p></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button></div>'),st("bx").onclick=()=>Q();let Rt=H(at=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E02\u0E49\u0E2D "+(at+1));st("ok").onclick=()=>{let at=gt===$.k;tt(Rt,$.k,gt),i.face(at?"happy":"sad"),at&&(I++,i.cheer()),j(at,at?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D\u0E02\u0E49\u0E2D "+($.k+1),$.w),Ee("alSave",+e,X,gt).then(ee=>{ee.add&&y("\u0E44\u0E14\u0E49 "+ee.add+" EXP")}).catch(ee=>y(ee.message,3e3));let Xt=X+1>=C.length;st("ok").textContent=Xt?"\u0E16\u0E39\u0E01 "+I+" \u0E08\u0E32\u0E01 "+C.length+" \u0E08\u0E1A":"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B",st("ok").onclick=()=>Xt?Q():O(X+1)}};O(0)}let ut=(A,C,I)=>"m"+A+"_"+C.id+(I==null?"":"_"+I);function Z(A,C){let I=[];return A.parts.forEach(O=>{O.opt||((O.t==="text"||O.t==="line")&&I.push(ut(C,O)),O.t==="table"&&O.rows.forEach((X,$)=>O.cols.forEach((Rt,at)=>I.push(ut(C,O,$+"_"+at)))),(O.t==="tree"||O.t==="letter")&&O.fields.forEach(X=>I.push(ut(C,O,X[0]))),O.t==="chat"&&I.push(ut(C,O,"type"),ut(C,O,"reply")))}),I}function nt(A,C,I){let O=at=>bt(I[at]),X=(at,Xt=3,ee="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A")=>'<textarea data-f="'+at+'" rows="'+Xt+'" placeholder="'+bt(ee)+'">'+O(at)+"</textarea>",$=(at,Xt="")=>'<input type="text" data-f="'+at+'" placeholder="'+bt(Xt)+'" value="'+O(at)+'">',Rt=(at,Xt)=>'<select data-f="'+at+'"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01</option>'+Xt.map(ee=>"<option"+(I[at]===ee?" selected":"")+">"+bt(ee)+"</option>").join("")+"</select>";return C.t==="text"?'<label class="fq">'+bt(C.q)+"</label>"+X(ut(A,C)):C.t==="line"?'<label class="fq">'+bt(C.q)+"</label>"+$(ut(A,C),C.ph):C.t==="table"?C.rows.map((at,Xt)=>'<div class="tr"><b>'+bt(isNaN(+at)?at:"\u0E02\u0E49\u0E2D "+at)+"</b>"+C.cols.map((ee,be)=>'<label class="f">'+bt(ee[0])+(ee[1]==="sel"?Rt(ut(A,C,Xt+"_"+be),ee[2]):X(ut(A,C,Xt+"_"+be),1,""))+"</label>").join("")+"</div>").join(""):C.t==="tree"?'<div class="tr">'+C.fields.map(at=>'<label class="f">'+bt(at[1])+X(ut(A,C,at[0]),1,"")+"</label>").join("")+"</div>":C.t==="letter"?'<div class="tr"><b>\u0E40\u0E23\u0E35\u0E22\u0E19 \u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19</b>'+C.fields.map(at=>'<label class="f">'+bt(at[1])+X(ut(A,C,at[0]),2,"")+"</label>").join("")+"</div>":C.t==="chat"?'<div class="tr"><div class="bub"><b>'+bt(sv[C.from]||"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")+"</b>"+(C.img?S(C.img):"")+"<p>"+bt(C.msg)+'</p></div><label class="f">\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E2A\u0E31\u0E07\u0E04\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E43\u0E14'+Rt(ut(A,C,"type"),rv)+'</label><label class="f">\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E04\u0E27\u0E23\u0E17\u0E33\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23 \u0E43\u0E04\u0E23\u0E04\u0E27\u0E23\u0E23\u0E48\u0E27\u0E21\u0E41\u0E01\u0E49'+X(ut(A,C,"reply"),3,"")+"</label></div>":""}let _t=(A,C,I)=>(A.lead?'<p class="ld">'+Ai(A.lead)+"</p>":"")+(A.ex?'<p class="sm">'+Ai(A.ex)+"</p>":"")+([A.img,...A.imgs||[]].some(Boolean)?'<div class="pics">'+[A.img,...A.imgs||[]].filter(Boolean).map(O=>"<figure>"+S(O,"pw")+"<figcaption>"+bt((Pn.C[O]||[""])[0])+"</figcaption></figure>").join("")+"</div>":"")+(A.say?'<div class="bub"><b>'+bt(A.who||"")+"</b><p>"+Ai(A.say)+"</p></div>":"")+A.parts.map(O=>nt(C,O,I)).join("");async function xt(A){let C=e,I=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",()=>Ee("wsGet",+C,A));if(!I)return;let O=C+":"+A,X=n.wsd=n.wsd||{},[$,Rt]=Y(I.title);if(I.w&&!I.w.can)return Ht(I,$,Rt);let at=X[O];(!at||!at.set)&&(at=X[O]=I.w?{set:I.w.set,ans:{...I.w.ans},mi:0}:{set:null,ans:{},mi:0});let Xt=Object.keys(I.sets),ee=Xt.length<2?[]:I.sets[Xt[0]].map((me,Me)=>Xt.some(Te=>JSON.stringify(I.sets[Te][Me])!==JSON.stringify(me))?Me:-1).filter(me=>me>=0),be=()=>{u($,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+C);let me=Me=>ee.map(Te=>{let Oe=I.sets[Me][Te];return Oe.hint||(Oe.who?"\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07"+Oe.who:Oe.img?Pn.C[Oe.img][0]:Oe.imgs?Oe.imgs.map(en=>Pn.C[en][0]).slice(0,2).join(" "):Oe.parts[0].msg?"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E0A\u0E15\u0E08\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E04\u0E19\u0E25\u0E30\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07":Oe.h.replace(/^ภารกิจที่ \d+ /,""))}).filter(Boolean).slice(0,3).join(" / ");p('<div id="sc"><h1>'+bt(Rt)+'</h1><div class="bub"><b>'+bt(I.who)+"</b><p>"+Ai(I.pick||I.intro)+"</p></div>"+(I.w&&I.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49\u0E08\u0E32\u0E01\u0E23\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</strong><p>'+bt(I.w.fb)+"</p></div>":"")+'<h2>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E38\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C \u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21 10 \u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19\u0E17\u0E38\u0E01\u0E0A\u0E38\u0E14</h2><div class="ops one">'+Xt.map((Me,Te)=>'<button data-k="'+Te+'" class="'+(at.set===Me?"sel":"")+'"><b>'+Me+"</b><span>"+bt(me(Me)||"\u0E0A\u0E38\u0E14 "+Me)+(at.set===Me?" (\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49)":"")+"</span></button>").join("")+'</div></div><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),st("bx").onclick=()=>Q(),h.querySelectorAll("[data-k]").forEach(Me=>Me.onclick=async()=>{let Te=Xt[Me.dataset.k];if(at.set&&at.set!==Te){if(Object.keys(at.ans).some(en=>ee.includes(+en.slice(1).split("_")[0]))&&!await T("\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E38\u0E14 "+Te+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E02\u0E2D\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19\u0E08\u0E30\u0E2B\u0E32\u0E22","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14","\u0E43\u0E0A\u0E49\u0E0A\u0E38\u0E14\u0E40\u0E14\u0E34\u0E21"))return;for(let en in at.ans)ee.includes(+en.slice(1).split("_")[0])&&delete at.ans[en];at.mi=0}at.set=Te,G(),se()})},se=()=>{let me=I.sets[at.set],Me=Object.keys(ai),Te=[],Oe=[Me.find(k=>ai[k]===I.who),...Bs[C]].filter(Boolean);me.forEach((k,W)=>{let U=k.who&&Me.find(it=>ai[it]===k.who&&!Te.includes(it));U=U||Oe.find(it=>!Te.includes(it)&&!me.some((pt,Et)=>Et>W&&ai[it]===pt.who))||Oe[0],Te.push(U)}),s++;let en=s,xe=Math.min(at.mi||0,me.length-1);i.set(Te.map((k,W)=>({key:k,stop:2+W*3}))),i.from(xe?2+xe*3:0),B("\u0E1E\u0E31\u0E01",async()=>{G(!0),s++,Q()});let Ws=async()=>{v(),at.mi=xe,G(!0),u($+" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 "+(xe+1)+"/"+me.length,"",xe,me.length),await L(i.toNpc(xe),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",en),P(en)&&(i.talk(xe,xe),await Ln(Ti?50:350),P(en)&&M())},M=()=>{let k=me[xe],W=xe+1===me.length,U=I.intros&&I.intros[at.set]||I.intro;p('<div class="who"><b>'+bt(ai[Te[xe]])+" <em>\u0E40\u0E25\u0E48\u0E32\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(xe+1)+"</em></b><span>"+k.pts+' \u0E04\u0E30\u0E41\u0E19\u0E19</span></div><div id="sc"><h1>'+bt(k.h.replace(/^ภารกิจที่ \d+ /,""))+"</h1>"+(U?'<details class="ex"'+(I.intros&&!xe?" open":"")+"><summary>\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u0E19\u0E35\u0E49</summary><p>"+Ai(U)+"</p></details>":"")+_t(k,xe,at.ans)+'</div><div class="two"><button class="go alt" id="bx">'+(xe?"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32":"\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14")+'</button><button class="go" id="b1">'+(W?"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19":"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall ws"),h.querySelectorAll("[data-f]").forEach(it=>{let pt=()=>{it.tagName==="TEXTAREA"&&(it.style.height="auto",it.style.height=it.scrollHeight+4+"px")};pt(),it.addEventListener(it.tagName==="SELECT"?"change":"input",()=>{at.ans[it.dataset.f]=it.value,it.classList.remove("bad"),pt(),G()})}),st("bx").onclick=()=>{if(!xe)return be();xe--,N()},st("b1").onclick=async()=>{let it=Z(k,xe).filter(Ct=>!String(at.ans[Ct]||"").trim());if(h.querySelectorAll("[data-f]").forEach(Ct=>Ct.classList.toggle("bad",it.includes(Ct.dataset.f))),it.length){y("\u0E22\u0E31\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E2D\u0E35\u0E01 "+it.length+" \u0E0A\u0E48\u0E2D\u0E07",2200);let Ct=h.querySelector(".bad");Ct&&(Ct.scrollIntoView({block:"center",behavior:Ti?"auto":"smooth"}),Ct.focus({preventScroll:!0}));return}if(!W){i.cheer(),i.face("happy"),i.hush(xe),xe++,v(),await Ln(Ti?50:500),P(en)&&Ws();return}let pt=me.findIndex((Ct,Bt)=>Z(Ct,Bt).some(Tt=>!String(at.ans[Tt]||"").trim()));if(pt>=0)return y("\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(pt+1)+" \u0E22\u0E31\u0E07\u0E15\u0E2D\u0E1A\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A",3e3),xe=pt,N();if(!await T("\u0E2A\u0E48\u0E07"+$+" \u0E0A\u0E38\u0E14 "+at.set+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 "+(I.w?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22":"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E02\u0E41\u0E25\u0E30\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 1 \u0E04\u0E23\u0E31\u0E49\u0E07"),"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E35\u0E01\u0E23\u0E2D\u0E1A"))return;let Et={};me.forEach((Ct,Bt)=>Z(Ct,Bt).forEach(Tt=>Et[Tt]=at.ans[Tt])),await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",async()=>{try{return await Ee("wsSubmit",+C,A,at.set,Et)}catch(Ct){if(Ct.srv)throw Ct;let Bt=await Ee("wsGet",+C,A);if(Bt.w&&Bt.w.tries>(I.w?I.w.tries:0))return{ok:!0};throw Ct}})&&(delete X[O],G(!0),i.cheer(),i.face("happy"),B(""),u($,"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",me.length,me.length),p('<div id="sc"><h1>\u0E2A\u0E48\u0E07'+$+'\u0E41\u0E25\u0E49\u0E27</h1><p class="sm">'+(I.w?"":"\u0E44\u0E14\u0E49 50 EXP ")+'\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E30\u0E02\u0E36\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</p></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),st("b1").onclick=()=>Q())}},N=()=>{i.set(Te.map((k,W)=>({key:k,stop:2+W*3}))),i.from(2+xe*3),Ws()};Ws()};at.set&&!I.w&&(at.mi||Object.keys(at.ans).length)?se():be()}function Ht(A,C,I){let O=A.sets[A.w.set];u(C,"\u0E0A\u0E38\u0E14 "+A.w.set),p('<div id="sc"><h1>'+bt(I)+'</h1><p class="sm">'+(A.w.status==="ok"?"\u0E44\u0E14\u0E49 "+A.w.score+" \u0E40\u0E15\u0E47\u0E21 10":"\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08")+"</p>"+(A.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+bt(A.w.fb)+"</p></div>":"")+O.map((X,$)=>"<h2>"+bt(X.h)+"</h2>"+_t(X,$,A.w.ans||{})).join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall ws"),h.querySelectorAll("[data-f]").forEach(X=>{X.disabled=!0,X.tagName==="TEXTAREA"&&(X.style.height=X.scrollHeight+4+"px")}),st("b1").onclick=()=>Q()}(async()=>{await i.load(A=>{st("pc").textContent=A,st("lb").style.width=A+"%"}),await i.dress({...Pe}),st("load").remove(),zs?await Q():await V(),window.READY=1})().catch(A=>{console.error(A),st("load")&&(st("lt").textContent="\u0E42\u0E2B\u0E25\u0E14\u0E09\u0E32\u0E01\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E25\u0E2D\u0E07\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49")}),window.UI={get H(){return t},get ST(){return n},get Q(){return ot},get i(){return ct}}}var av=i=>document.getElementById(i),hi=z,pr=matchMedia("(prefers-reduced-motion:reduce)").matches,bu=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}},Vs={h:"b1",s:1,b:0},Ci=[],Gs=[];var ci=bu("civic-view")==="low",ov=av("cv"),Dn=new sa({canvas:ov,antialias:!ci,powerPreference:"high-performance"});Dn.toneMapping=Pl;Dn.toneMappingExposure=1.08;Dn.shadowMap.enabled=!ci;Dn.shadowMap.type=Il;var Ia=1,Fe=new Rs;Fe.fog=new ra("#e6eef0",26,62);Fe.environment=new As(Dn).fromScene(new xa,.04).texture;Fe.environmentIntensity=.52;var pn=new ke(54,1,.1,320),lv=new da("#dcecff","#d8c6a4",1.25),Wn=new cr("#fff0d2",2.35),Pa=new cr("#ffd9a8",.9);Fe.add(lv,Wn,Wn.target,Pa,Pa.target);Wn.castShadow=!0;Wn.shadow.mapSize.set(1536,1536);Object.assign(Wn.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});Wn.shadow.normalBias=.035;Wn.shadow.bias=-4e-4;var Hs=1,Ii=1,ic=0,$l=0,Ua=()=>{Hs=innerWidth,Ii=innerHeight,Dn.setPixelRatio(Math.min(ci?1:1.75,devicePixelRatio||1)*Ia),Dn.setSize(Hs,Ii,!1),pn.aspect=Hs/Ii,pn.fov=Hs<Ii?54:40,pn.updateProjectionMatrix()};addEventListener("resize",Ua);Ua();var sc,pe,Mn=0,ji=0,La=null,Da=1,fu=0,Su="calm",mr=0,Ge="title",dn=null,Hn=0,cv={},du=Fs(),Le=new hi,pu=new hi(0,1.4,4),mu=new hi(0,1,0),li=new hi,Ri=new hi,tn=new Map,We={},hv={},uv={},rc=!0,oc=(i,t,e)=>i[t]||(i[t]=ya(e)),gu=0;async function fv(){let i=++gu,t=Vs.h[0],e=await oc(cv,t,"m/player_"+t+".bin");if(i===gu){if(!pe||pe.sx!==t){let n=pe?pe.root.rotation.y:0;pe&&Fe.remove(pe.root),pe=new dr(e,Object.keys(e.g),du),pe.sx=t,pe.root.rotation.y=n,Fe.add(pe.root)}for(let n in pe.meshes)n.startsWith("hair_")&&(pe.meshes[n].visible=n==="hair_"+Vs.h);Yl(du,Vs.s,Vs.b),ks(Su)}}function ks(i){if(Su=i,!!pe){for(let t in pe.meshes)t.startsWith("face_")&&(pe.meshes[t].visible=t==="face_"+i);Object.assign(pe.T,kn[i])}}var dv=[kn.ask,{...kn.ask,aL:.8,eL:1.15,aR:.05,eR:.5,hz:-.07},{...kn.ask,aL:.62,eL:1.35,aR:.62,eR:1.35,bL:.42,bR:.42,hz:.02,ln:.05}],vu=i=>xn(i*6+5)+1.9;function pv(){for(let i of tn.values())i.key&&(Fe.remove(i.root),i.sk.dispose());tn.clear();for(let i in We){let t=We[i];t.g&&Fe.remove(t.g,t.after),delete We[i]}}var _u=async i=>{if(!Ci[i]||tn.has(i))return;let t=Ci,e=Ci[i].key,n={root:new an};tn.set(i,n);let s=await oc(hv,e,"m/n_"+e+".bin");if(Ci!==t||tn.get(i)!==n)return;let r=Fs();Yl(r,eu[e],(i*2+1)%5);let o=new dr(s,["all"],r),a=fn(xn(Ci[i].stop)+.72,-.5);o.key=e,o.root.position.copy(a.p),o.yaw0=Ei(a.d)+Math.PI,o.root.rotation.y=o.yaw0,Object.assign(o.T,kn.calm),o.ease(1),o.ph=i*1.7,tn.set(i,o),Fe.add(o.root)},Kl=async i=>{if(!Gs[i]||We[i])return;let t=We[i]={},e=await oc(uv,Gs[i].k,"m/f_"+Gs[i].k+".bin");if(We[i]!==t)return;let n=Fs({side:je}),s=new an;for(let a of["idle","sad"])t[a]=new $t(e.g[a],n),s.add(t[a]);t.sad.visible=!1;let r=fn(vu(i),0);s.position.copy(r.p),s.rotation.y=Ei(r.d)+Math.PI,s.scale.setScalar(1.2);let o=fn(vu(i)+.2,-3.1);t.after=new $t(e.g.after,n),t.after.position.copy(o.p),t.after.rotation.y=Ei(o.r),t.after.visible=!1,s.traverse(a=>a.castShadow=a.receiveShadow=!0),t.after.castShadow=t.after.receiveShadow=!0,Object.assign(t,{g:s,sh:0,gone:0,dead:!1,b0:r}),Fe.add(s,t.after)},mv=i=>{for(let[t,e]of tn)t<i&&e.key&&(Fe.remove(e.root),e.sk.dispose(),tn.delete(t))},Gn=new Cs(new An(1,1,1),new He({roughness:.6}),90);Gn.frustumCulled=!1;Gn.count=0;Fe.add(Gn);var Ki=[],jl=(i,t,e=26)=>{if(pr)return;let n=new kt;for(let s=0;s<e&&Ki.length<90;s++)Ki.push({p:i.clone().add(new hi((Math.random()-.5)*.8,Math.random()*.7,(Math.random()-.5)*.8)),v:new hi((Math.random()-.5)*3.4,2+Math.random()*2.6,(Math.random()-.5)*3.4),r:Math.random()*6,s:.04+Math.random()*.06,l:1+Math.random()*.5,c:n.set(t[s%t.length]).clone()})},ac=0,Ql=0,tc=0,ec=(i,t,e)=>{let n=(t-i.rotation.y+Math.PI)%(2*Math.PI);n<0&&(n+=2*Math.PI),i.rotation.y+=(n-Math.PI)*e},xu=new Yt,yu=new Ye;function wu(i){let t=(i-ac)/1e3;if(ac=i,!document.hidden&&t<.5&&(tc+=t,++Ql>=60)){let e=Ql/tc;Ql=tc=0,e<26&&Ia>.6&&(Ia*=.85,Ua())}Eu(Math.min(.05,t)),window.NOR||Dn.render(Fe,pn),requestAnimationFrame(wu)}function Eu(i){Hn+=i;let t=1-Math.exp(-i*9),e=0;if(ji>Mn&&(e=Math.min(ji-Mn,2.75*Da*i),Mn+=e,fu+=e,Mn>=ji-1e-6)){Mn=ji;let a=La;La=null,Da=1,a&&a()}let n=fn(Mn,0);Le.copy(n.p),pe&&(pe.root.position.copy(Le),e>0?(pe.walk(fu/1.25*2*Math.PI,1),ec(pe.root,Ei(n.d),t)):(pe.ease(t),dn&&ec(pe.root,Ei(li.copy(dn).sub(Le))+(Ge==="talk"||Ge==="foe"?-.55:0),t*.8)),mr=Math.max(0,mr-i*1.8),pe.root.position.y=pr?0:Math.abs(Math.sin(mr*Math.PI*2))*.16,!e&&!pr&&pe.B[1].scale.setScalar(1+Math.sin(Hn*2.2)*.004));for(let a of tn.values()){if(!a.key)continue;let l=a.root.position.distanceTo(Le);a.root.visible=l<34,l<34&&(a.T.hy=Math.sin(Hn*.6+a.ph)*.12*(l>2?1:.3),a.T.ln=(a.talk?a.A.ln:0)+Math.sin(Hn*1.8+a.ph)*.012,a.talk&&(a.T.aR=a.A.aR+Math.sin(Hn*2.4)*.12,a.T.eR=a.A.eR+Math.sin(Hn*2.4+1)*.14,a.T.aL=a.A.aL+Math.sin(Hn*2.1+2)*.1),a.hop=Math.max(0,(a.hop||0)-i*1.8),a.root.position.y=pr?0:Math.abs(Math.sin(a.hop*Math.PI*2))*.14,a.ease(t*.7),ec(a.root,l<5?Ei(li.copy(Le).sub(a.root.position))+(a.talk?.45:0):a.yaw0,t*.5))}for(let a in We){let l=We[a];if(!l.g)continue;l.sh*=Math.pow(.03,i),l.gone+=((l.dead?1:0)-l.gone)*Math.min(1,i*4.5);let c=1-l.gone,h=pr?0:Math.sin(Hn*2.5+ +a);l.g.visible=c>.02,l.g.scale.set(1.2*(1+h*.01)*(.4+.6*c),1.2*(1-h*.016)*Math.max(.02,c),1.2*(.4+.6*c)),l.g.position.copy(l.b0.p).addScaledVector(l.b0.r,Math.sin(Hn*55)*l.sh*.09),l.after.visible=l.gone>.03;let f=l.gone<.99?l.gone*(1+Math.sin(l.gone*Math.PI)*.25):1;l.after.scale.setScalar(1.15*Math.max(.01,f))}(Ki.length||Gn.count)&&(Ki=Ki.filter(a=>(a.l-=i)>0),Ki.forEach((a,l)=>{a.v.y-=7*i,a.p.addScaledVector(a.v,i),a.p.y<.04&&(a.p.y=.04,a.v.set(a.v.x*.6,Math.abs(a.v.y)*.3,a.v.z*.6)),a.r+=i*5,yu.setFromAxisAngle(Ri.set(.5,.7,.5),a.r),xu.compose(a.p,yu,li.setScalar(a.s*Math.min(1,a.l*2))),Gn.setMatrixAt(l,xu),Gn.setColorAt(l,a.c)}),Gn.count=Ki.length,Gn.instanceMatrix.needsUpdate=!0,Gn.instanceColor&&(Gn.instanceColor.needsUpdate=!0));let s=Math.max(.2,(Ii-ic)/Ii),r=2*Math.tan(pn.fov*Math.PI/360);if($l+=(ic*.5-$l)*t*.8,Ge==="walk"){let a=fn(Mn-3.5,.35),l=fn(Mn+3.6,0);li.set(a.x,2.35,a.z),Ri.set(l.x,.75,l.z)}else if(Ge==="title"||Ge==="room"){let a=Ge==="room"?Math.max(1.9/(r*s),1.15/(r*pn.aspect)):Math.min(6.4,Math.max(2.3/(r*s),1.5/(r*pn.aspect)));li.copy(Le).addScaledVector(n.d,a*.93).addScaledVector(n.r,a*.36),li.y=1.15,Ri.copy(Le),Ri.y=.86}else if(dn){let a=Ge==="foe",l=new hi().copy(dn).sub(Le).setY(0),c=l.length();l.normalize();let h=new hi(-l.z,0,l.x),f=a?3.9:2.1,d=Math.min(a?7:8.5,Math.max(f/(r*pn.aspect),(a?2.7:2.3)/(r*s))),p=a?.72:.16;Ri.copy(Le).addScaledVector(l,c*(a?.56:.5)),li.copy(Ri).addScaledVector(h,d*Math.cos(p)).addScaledVector(l,-d*Math.sin(p)),li.y=a?1.75:1.3,Ri.y=a?.92:.84}let o=rc?1:1-Math.exp(-i*(Ge==="walk"?3.6:4.2));rc=!1,pu.lerp(li,o),mu.lerp(Ri,o),pn.position.copy(pu),pn.lookAt(mu),pn.setViewOffset(Hs,Ii,0,$l,Hs,Ii),Wn.position.set(Le.x+5,13,Le.z+6.5),Wn.target.position.set(Le.x,0,Le.z-1.5),Pa.position.set(Le.x-6,6,Le.z-9),Pa.target.position.copy(Le),sc&&sc.tick(Hn,Le,i)}var Ca=i=>{Mn=ji=i,La=null,Da=1,rc=!0,pe&&(pe.root.rotation.y=Ei(fn(i).d))},nc=i=>new Promise(t=>{if(i<=Mn+.01)return t();Ge="walk",dn=null,ji=i,La=t}),Mu=["#ff8fb9","#ffffff","#ffd24a","#7fc0ff"],Tu={kind:3,load(i){let t=0,e=()=>i(Math.min(99,Math.round(++t/24*100)));return Promise.all([tu(Fe,ci,e).then(n=>sc=n),this.dress(Vs).then(e)]).then(()=>{Ca(1.2),requestAnimationFrame(n=>{ac=n,wu(n)})})},dress(i){return Vs=i,fv()},face:ks,jump(i=1){mr=i},walking:()=>ji>Mn,fast(){Da=2.1},sheet(i){ic=i},low(i){if(i===void 0)return ci;ci=i,bu("civic-view",ci?"low":"hi"),Dn.shadowMap.enabled=!ci,Wn.castShadow=!ci,Fe.traverse(t=>{t.material&&[].concat(t.material).forEach(e=>e.needsUpdate=!0)}),Ia=1,Ua()},set(i,t){pv(),Ci=i||[],Gs=t||[],Ge="title",dn=null},home(){this.set(),Ca(1.2),ks("calm"),Ge="title"},room(){Ge="room",dn=null},title(){Ge="title",dn=null,pe&&(dn=null)},from(i){Ca(i?xn(i)-3.4:1.2)},async toNpc(i){ks("calm");let t=_u(i);_u(i+1),mv(i-1),Gs.length&&Kl(Ci[i].stop/6|0),await Promise.all([t,nc(xn(Ci[i].stop)-.55)]);let e=tn.get(i);!e||!e.key||(dn=e.root.position.clone(),Ge="talk")},talk(i,t=0){let e=tn.get(i);!e||!e.key||(e.A=dv[t%3],e.talk=!0,Object.assign(e.T,e.A))},hush(i){let t=tn.get(i);!t||!t.key||(t.talk=!1,Object.assign(t.T,kn.calm))},async toFoe(i){ks("calm"),await Promise.all([Kl(i),nc(xn(i*6+5)-.45)]);let t=We[i];!t||!t.g||(dn=t.b0.p.clone(),Ge="foe",ks("shock"),t.sh=1,Kl(i+1))},shake(i,t){We[i]&&(We[i].sh=t)},sad(i){let t=We[i];t.idle.visible=!1,t.sad.visible=!0},gone(i){let t=We[i];t.dead=!0,jl(t.b0.p.clone().setY(.8),Mu,40)},cheer(i){if(mr=1,i!==void 0&&We[i])We[i].sh=1.8,jl(dn.clone().setY(1),Gs[i].c);else{for(let t of tn.values())t.talk&&(t.hop=1);jl(Le.clone().setY(1.7),Mu,14)}},async hall(i){let t=xn(ba-1)+wi+1.5;i?Ca(t):await nc(t),Ge="title",dn=null}};uu(Tu);window.DBG={ff:i=>{for(let t=0;t<i*30;t++)Eu(1/30)},R:Dn,S:Fe,C:pn,people:tn,foes:We,sc:Tu,draw:()=>Dn.render(Fe,pn),get s(){return Mn}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
