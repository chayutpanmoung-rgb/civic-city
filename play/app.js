(()=>{var Au=0,cc=1,Ru=2;var Mh=1,Il=2,Qn=3,Si=0,Pe=1,Qe=2,Mi=0,_s=1,hc=2,uc=3,fc=4,Cu=5,zi=100,Iu=101,Pu=102,Lu=103,Du=104,Uu=200,Nu=201,Fu=202,Ou=203,go=204,vo=205,Bu=206,zu=207,ku=208,Vu=209,Hu=210,Gu=211,Wu=212,Xu=213,qu=214,_o=0,xo=1,yo=2,bs=3,Mo=4,bo=5,So=6,wo=7,bh=0,Yu=1,Zu=2,bi=0,Ju=1,$u=2,Ku=3,ju=4,Qu=5,tf=6,Pl=7,dc="attached",ef="detached",Sh=300,Ss=301,ws=302,Eo=303,To=304,ga=306,sr=1e3,Hi=1001,Ao=1002,ln=1003,nf=1004;var gr=1005;var Bn=1006,Na=1007;var Gi=1008;var ii=1009,wh=1010,Eh=1011,rr=1012,Ll=1013,Wi=1014,Rn=1015,hr=1016,Dl=1017,Ul=1018,Es=1020,Th=35902,Ah=1021,Rh=1022,_n=1023,Ch=1024,Ih=1025,xs=1026,Ts=1027,Nl=1028,Fl=1029,Ph=1030,Ol=1031;var Bl=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Lo=36196,Do=37492,Uo=37496,No=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,Wr=36492,Jo=36494,$o=36495,Lh=36283,Ko=36284,jo=36285,Qo=36286;var Xr=2300,tl=2301,Fa=2302,pc=2400,mc=2401,gc=2402;var sf=3200,rf=3201;var Dh=0,af=1,On="",Ke="srgb",Ds="srgb-linear",va="linear",de="srgb";var ns=7680;var vc=519,of=512,lf=513,cf=514,Uh=515,hf=516,uf=517,ff=518,df=519,_c=35044;var xc="300 es",ei=2e3,qr=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,el=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function pf(i,t){return(i%t+t)%t}function Ba(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],v=n[8],M=s[0],m=s[3],u=s[6],A=s[1],E=s[4],b=s[7],L=s[2],R=s[5],I=s[8];return r[0]=o*M+a*A+l*L,r[3]=o*m+a*E+l*R,r[6]=o*u+a*b+l*I,r[1]=c*M+h*A+f*L,r[4]=c*m+h*E+f*R,r[7]=c*u+h*b+f*I,r[2]=d*M+p*A+v*L,r[5]=d*m+p*E+v*R,r[8]=d*u+p*b+v*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,v=e*f+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new Xt;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=Yr("canvas");return i.style.display="block",i}var yc={};function er(i){i in yc||(yc[i]=!0,console.warn(i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function vf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _f(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],Sc=[.3127,.329],wc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Ds]:{primaries:Mc,whitePoint:Sc,transfer:va,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Mc,whitePoint:Sc,transfer:de,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});var is,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=Yr("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xf=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yf=0,tn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Bn,o=Gi,a=_n,l=ii,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Us(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Sh;tn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],v=l[9],M=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,L=(u+1)/2,R=(h+d)/4,I=(f+M)/4,B=(v+m)/4;return E>b&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=I/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=B/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=I/r,s=B/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-v)*(m-v)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(f-M)/A,this.z=(d-h)/A,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],v=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=M;return}if(f!==M||l!==d||c!==p||h!==v){let m=1-a,u=l*d+c*p+h*v+f*M,A=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let L=Math.sqrt(E),R=Math.atan2(L,u*A);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}let b=a*A;if(l=l*m+d*b,c=c*m+p*b,h=h*m+v*b,f=f*m+M*b,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*p-c*d,t[e+1]=l*v+h*d+c*f-a*p,t[e+2]=c*v+h*p+a*d-l*f,t[e+3]=h*v-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"YXZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"ZXY":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"ZYX":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"YZX":this._x=d*h*f+c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f-d*p*v;break;case"XZY":this._x=d*h*f-c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new z,Tc=new Ze,zn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),_r.subVectors(this.max,Zs),ss.subVectors(t.a,Zs),rs.subVectors(t.b,Zs),as.subVectors(t.c,Zs),mi.subVectors(rs,ss),gi.subVectors(as,rs),Li.subVectors(ss,as);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return!Ha(e,ss,rs,as,_r)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,ss,rs,as,_r))?!1:(xr.crossVectors(mi,gi),e=[xr.x,xr.y,xr.z],Ha(e,ss,rs,as,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,vr=new zn,ss=new z,rs=new z,as=new z,mi=new z,gi=new z,Li=new z,Zs=new z,_r=new z,xr=new z,Di=new z;function Ha(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mf=new zn,Js=new z,Ga=new z,ri=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Ga)),this.expandByPoint(Js.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new z,Wa=new z,yr=new z,vi=new z,Xa=new z,Mr=new z,qa=new z,$r=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=vi.dot(this.direction),l=-vi.dot(yr),c=vi.lengthSq(),h=Math.abs(1-o*o),f,d,p,v;if(h>0)if(f=o*l-a,d=o*a-l,v=r*h,f>=0)if(d>=-v)if(d<=v){let M=1/h;f*=M,d*=M,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(yr,d),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Xa.subVectors(e,t),Mr.subVectors(n,t),qa.crossVectors(Xa,Mr);let o=this.direction.dot(qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(Mr.crossVectors(vi,Mr));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,v,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,v,M,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,v,M,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=v,u[11]=M,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,v=a*h,M=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+v*c,e[5]=d-M*c,e[9]=-a*l,e[2]=M-d*c,e[6]=v+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,v=c*h,M=c*f;e[0]=d+M*a,e[4]=v*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=M+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,v=c*h,M=c*f;e[0]=d-M*a,e[4]=-o*f,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=M-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,v=a*h,M=a*f;e[0]=l*h,e[4]=v*c-p,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,v=a*l,M=a*c;e[0]=l*h,e[4]=M-d*f,e[8]=v*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+v,e[10]=d-M*f}else if(t.order==="XZY"){let d=o*l,p=o*c,v=a*l,M=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+M,e[5]=o*h,e[9]=p*f-v,e[2]=v*f-p,e[6]=a*h,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Sf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),_i.crossVectors(n,rn),_i.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),_i.crossVectors(n,rn)),_i.normalize(),br.crossVectors(rn,_i),s[0]=_i.x,s[4]=br.x,s[8]=rn.x,s[1]=_i.y,s[5]=br.y,s[9]=rn.y,s[2]=_i.z,s[6]=br.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],v=n[2],M=n[6],m=n[10],u=n[14],A=n[3],E=n[7],b=n[11],L=n[15],R=s[0],I=s[4],B=s[8],g=s[12],y=s[1],S=s[5],H=s[9],k=s[13],Z=s[2],nt=s[6],Y=s[10],at=s[14],q=s[3],tt=s[7],ut=s[11],Et=s[15];return r[0]=o*R+a*y+l*Z+c*q,r[4]=o*I+a*S+l*nt+c*tt,r[8]=o*B+a*H+l*Y+c*ut,r[12]=o*g+a*k+l*at+c*Et,r[1]=h*R+f*y+d*Z+p*q,r[5]=h*I+f*S+d*nt+p*tt,r[9]=h*B+f*H+d*Y+p*ut,r[13]=h*g+f*k+d*at+p*Et,r[2]=v*R+M*y+m*Z+u*q,r[6]=v*I+M*S+m*nt+u*tt,r[10]=v*B+M*H+m*Y+u*ut,r[14]=v*g+M*k+m*at+u*Et,r[3]=A*R+E*y+b*Z+L*q,r[7]=A*I+E*S+b*nt+L*tt,r[11]=A*B+E*H+b*Y+L*ut,r[15]=A*g+E*k+b*at+L*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],v=t[3],M=t[7],m=t[11],u=t[15];return v*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+M*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],v=t[12],M=t[13],m=t[14],u=t[15],A=f*m*c-M*d*c+M*l*p-a*m*p-f*l*u+a*d*u,E=v*d*c-h*m*c-v*l*p+o*m*p+h*l*u-o*d*u,b=h*M*c-v*f*c+v*a*p-o*M*p-h*a*u+o*f*u,L=v*f*l-h*M*l-v*a*d+o*M*d+h*a*m-o*f*m,R=e*A+n*E+s*b+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=A*I,t[1]=(M*d*r-f*m*r-M*s*p+n*m*p+f*s*u-n*d*u)*I,t[2]=(a*m*r-M*l*r+M*s*c-n*m*c-a*s*u+n*l*u)*I,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*I,t[4]=E*I,t[5]=(h*m*r-v*d*r+v*s*p-e*m*p-h*s*u+e*d*u)*I,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*u-e*l*u)*I,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*I,t[8]=b*I,t[9]=(v*f*r-h*M*r-v*n*p+e*M*p+h*n*u-e*f*u)*I,t[10]=(o*M*r-v*a*r+v*n*c-e*M*c-o*n*u+e*a*u)*I,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*I,t[12]=L*I,t[13]=(h*M*s-v*f*s+v*n*d-e*M*d-h*n*m+e*f*m)*I,t[14]=(v*a*s-o*M*s-v*n*l+e*M*l+o*n*m-e*a*m)*I,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,v=r*f,M=o*h,m=o*f,u=a*f,A=l*c,E=l*h,b=l*f,L=n.x,R=n.y,I=n.z;return s[0]=(1-(M+u))*L,s[1]=(p+b)*L,s[2]=(v-E)*L,s[3]=0,s[4]=(p-b)*R,s[5]=(1-(d+u))*R,s[6]=(m+A)*R,s[7]=0,s[8]=(v+E)*I,s[9]=(m-A)*I,s[10]=(1-(d+M))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let c=1/r,h=1/o,f=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(a===ei)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,p=(n+s)*h,v,M;if(a===ei)v=(o+r)*f,M=-2*f;else if(a===qr)v=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new z,Tn=new Yt,bf=new z(0,0,0),Sf=new z(1,1,1),_i=new z,br=new z,rn=new z,Ac=new Yt,Rc=new Ze,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wf=0,Cc=new z,ls=new Ze,$n=new Yt,Sr=new z,$s=new z,Ef=new z,Tf=new Ze,Ic=new z(1,0,0),Pc=new z(0,1,0),Lc=new z(0,0,1),Dc={type:"added"},Af={type:"removed"},cs={type:"childadded",child:null},Ya={type:"childremoved",child:null},Ve=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new cn,n=new Ze,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Xt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt($s,Sr,this.up):$n.lookAt(Sr,$s,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new z(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new z,Kn=new z,Za=new z,jn=new z,hs=new z,us=new z,Uc=new z,Ja=new z,$a=new z,Ka=new z,ja=new ae,Qa=new ae,to=new ae,ki=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Kn.subVectors(n,e),Za.subVectors(t,e);let o=An.dot(An),a=An.dot(Kn),l=An.dot(Za),c=Kn.dot(Kn),h=Kn.dot(Za),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Kn.subVectors(t,e),An.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),An.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Ja.subVectors(t,n);let l=hs.dot(Ja),c=us.dot(Ja);if(l<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);let h=hs.dot($a),f=us.dot($a);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);Ka.subVectors(t,r);let p=hs.dot(Ka),v=us.dot(Ka);if(v>=0&&p<=v)return e.copy(r);let M=p*c-l*v;if(M<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(us,a);let m=h*v-p*f;if(m<=0&&f-h>=0&&p-v>=0)return Uc.subVectors(r,s),a=(f-h)/(f-h+(p-v)),e.copy(s).addScaledVector(Uc,a);let u=1/(m+M+d);return o=M*u,a=d*u,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=pf(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ne.fromWorkingColorSpace(ze.copy(this),t),Math.round(je(ze.r*255,0,255))*65536+Math.round(je(ze.g*255,0,255))*256+Math.round(je(ze.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ke){ne.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(wr);let n=Ba(xi.h,wr.h,e),s=Ba(xi.s,wr.s,e),r=Ba(xi.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new kt;kt.NAMES=Fh;var Rf=0,Xi=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Us(),this.name="",this.blending=_s,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ei=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new z,Er=new oe,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}};var jr=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cf=0,vn=new Yt,no=new Ve,fs=new z,an=new zn,Ks=new zn,Ie=new z,hn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(an.min,Ks.min),an.expandByPoint(Ie),Ie.addVectors(an.max,Ks.max),an.expandByPoint(Ie)):(an.expandByPoint(Ks.min),an.expandByPoint(Ks.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),Ie.add(fs)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new z,l[B]=new z;let c=new z,h=new z,f=new z,d=new oe,p=new oe,v=new oe,M=new z,m=new z;function u(B,g,y){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,g),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,g),v.fromBufferAttribute(r,y),h.sub(c),f.sub(c),p.sub(d),v.sub(d);let S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(S),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(S),a[B].add(M),a[g].add(M),a[y].add(M),l[B].add(m),l[g].add(m),l[y].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let B=0,g=A.length;B<g;++B){let y=A[B],S=y.start,H=y.count;for(let k=S,Z=S+H;k<Z;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new z,b=new z,L=new z,R=new z;function I(B){L.fromBufferAttribute(s,B),R.copy(L);let g=a[B];E.copy(g),E.sub(L.multiplyScalar(L.dot(g))).normalize(),b.crossVectors(R,g);let S=b.dot(l[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,S)}for(let B=0,g=A.length;B<g;++B){let y=A[B],S=y.start,H=y.count;for(let k=S,Z=S+H;k<Z;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let u=0;u<h;u++)d[v++]=c[p++]}return new Se(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new Yt,Ui=new $r,Tr=new ri,Fc=new z,Ar=new z,Rr=new z,Cr=new z,io=new z,Ir=new z,Oc=new z,Pr=new z,Kt=class extends Ve{constructor(t=new hn,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(io.fromBufferAttribute(f,t),o?Ir.addScaledVector(io,h):Ir.addScaledVector(io.sub(e),h))}e.add(Ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Tr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Tr,Fc)===null||Ui.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Nc.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let m=d[v],u=o[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=A,L=E;b<L;b+=3){let R=a.getX(b),I=a.getX(b+1),B=a.getX(b+2);s=Lr(this,u,t,n,c,h,f,R,I,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=v,u=M;m<u;m+=3){let A=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=Lr(this,o,t,n,c,h,f,A,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let m=d[v],u=o[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=A,L=E;b<L;b+=3){let R=b,I=b+1,B=b+2;s=Lr(this,u,t,n,c,h,f,R,I,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=v,u=M;m<u;m+=3){let A=m,E=m+1,b=m+2;s=Lr(this,o,t,n,c,h,f,A,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function If(i,t,e,n,s,r,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Lr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ar),i.getVertexPosition(l,Rr),i.getVertexPosition(c,Cr);let h=If(i,t,e,n,Ar,Rr,Cr,Oc);if(h){let f=new z;ki.getBarycoord(Oc,Ar,Rr,Cr,f),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,f,new oe)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,f,new oe)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};ki.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=f}return h}var Cn=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function v(M,m,u,A,E,b,L,R,I,B,g){let y=b/I,S=L/B,H=b/2,k=L/2,Z=R/2,nt=I+1,Y=B+1,at=0,q=0,tt=new z;for(let ut=0;ut<Y;ut++){let Et=ut*S-k;for(let It=0;It<nt;It++){let $t=It*y-H;tt[M]=$t*A,tt[m]=Et*E,tt[u]=Z,c.push(tt.x,tt.y,tt.z),tt[M]=0,tt[m]=0,tt[u]=R>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(It/I),f.push(1-ut/B),at+=1}}for(let ut=0;ut<B;ut++)for(let Et=0;Et<I;Et++){let It=d+Et+nt*ut,$t=d+Et+nt*(ut+1),j=d+(Et+1)+nt*(ut+1),rt=d+(Et+1)+nt*ut;l.push(It,$t,rt),l.push($t,j,rt),q+=6}a.addGroup(p,q,g),p+=q,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Lf={clone:As,merge:Ye},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ta=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new z,Bc=new oe,zc=new oe,ke=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,ps=1,rl=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new ke(ds,ps,t,e);r.layers=this.layers,this.add(r);let o=new ke(ds,ps,t,e);o.layers=this.layers,this.add(o);let a=new ke(ds,ps,t,e);a.layers=this.layers,this.add(a);let l=new ke(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new ke(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ea=class extends tn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:Mi});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Bn),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},so=new z,Nf=new z,Ff=new Xt,ti=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ff.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new ri,Dr=new z,ar=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],v=s[9],M=s[10],m=s[11],u=s[12],A=s[13],E=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-p,b-u).normalize(),n[1].setComponents(l+r,d+c,m+p,b+u).normalize(),n[2].setComponents(l+o,d+h,m+v,b+A).normalize(),n[3].setComponents(l-o,d-h,m-v,b-A).normalize(),n[4].setComponents(l-a,d-f,m-M,b-E).normalize(),e===ei)n[5].setComponents(l+a,d+f,m+M,b+E).normalize();else if(e===qr)n[5].setComponents(a,f,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Of(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<f.length;p++){let v=f[d],M=f[p];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,f[d]=M)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let M=f[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rs=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],v=[],M=[],m=[];for(let u=0;u<h;u++){let A=u*d-o;for(let E=0;E<c;E++){let b=E*f-r;v.push(b,-A,0),M.push(0,0,1),m.push(E/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let A=0;A<a;A++){let E=A+c*u,b=A+c*(u+1),L=A+1+c*(u+1),R=A+1+c*u;p.push(E,b,R),p.push(b,L,R)}this.setIndex(p),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(M,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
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
}`,qt={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Hf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:$f,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:ed,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:ad,common:od,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ud,emissivemap_fragment:fd,emissivemap_pars_fragment:dd,colorspace_fragment:pd,colorspace_pars_fragment:md,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:_d,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Id,envmap_vertex:yd,fog_vertex:Md,fog_pars_vertex:bd,fog_fragment:Sd,fog_pars_fragment:wd,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Td,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:Rd,lights_pars_begin:Cd,lights_toon_fragment:Pd,lights_toon_pars_fragment:Ld,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Nd,lights_physical_pars_fragment:Fd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:zd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Hd,logdepthbuf_vertex:Gd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:Jd,morphinstance_vertex:$d,morphcolor_vertex:Kd,morphnormal_vertex:jd,morphtarget_pars_vertex:Qd,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:fp,premultiplied_alpha_fragment:dp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:Sp,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Ip,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:Op,background_frag:Bp,backgroundCube_vert:zp,backgroundCube_frag:kp,cube_vert:Vp,cube_frag:Hp,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:$p,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Qp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:fm,shadow_vert:dm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},vt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new kt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ye([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ye([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new kt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ye([vt.points,vt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ye([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ye([vt.common,vt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ye([vt.sprite,vt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ye([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ye([vt.lights,vt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Fn.physical={uniforms:Ye([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ur={r:0,b:0,g:0},Fi=new cn,vm=new Yt;function _m(i,t,e,n,s,r,o){let a=new kt(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function v(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?e:t).get(E)),E}function M(A){let E=!1,b=v(A);b===null?u(a,l):b&&b.isColor&&(u(b,1),E=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,E){let b=v(E);b&&(b.isCubeTexture||b.mapping===ga)?(h===void 0&&(h=new Kt(new Cn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:As(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(E.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(Fi)),h.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,(f!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Kt(new Rs(2,2),new xn({name:"BackgroundMaterial",uniforms:As(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,E){A.getRGB(Ur,Oh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),l=E,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,u(a,l)},render:M,addToRenderList:m}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,S,H,k,Z){let nt=!1,Y=f(k,H,S);r!==Y&&(r=Y,c(r.object)),nt=p(y,k,H,Z),nt&&v(y,k,H,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,b(y,S,H,k),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,S,H){let k=H.wireframe===!0,Z=n[y.id];Z===void 0&&(Z={},n[y.id]=Z);let nt=Z[S.id];nt===void 0&&(nt={},Z[S.id]=nt);let Y=nt[k];return Y===void 0&&(Y=d(l()),nt[k]=Y),Y}function d(y){let S=[],H=[],k=[];for(let Z=0;Z<e;Z++)S[Z]=0,H[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:H,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,S,H,k){let Z=r.attributes,nt=S.attributes,Y=0,at=H.getAttributes();for(let q in at)if(at[q].location>=0){let ut=Z[q],Et=nt[q];if(Et===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function v(y,S,H,k){let Z={},nt=S.attributes,Y=0,at=H.getAttributes();for(let q in at)if(at[q].location>=0){let ut=nt[q];ut===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),Z[q]=Et,Y++}r.attributes=Z,r.attributesNum=Y,r.index=k}function M(){let y=r.newAttributes;for(let S=0,H=y.length;S<H;S++)y[S]=0}function m(y){u(y,0)}function u(y,S){let H=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;H[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),Z[y]!==S&&(i.vertexAttribDivisor(y,S),Z[y]=S)}function A(){let y=r.newAttributes,S=r.enabledAttributes;for(let H=0,k=S.length;H<k;H++)S[H]!==y[H]&&(i.disableVertexAttribArray(H),S[H]=0)}function E(y,S,H,k,Z,nt,Y){Y===!0?i.vertexAttribIPointer(y,S,H,Z,nt):i.vertexAttribPointer(y,S,H,k,Z,nt)}function b(y,S,H,k){M();let Z=k.attributes,nt=H.getAttributes(),Y=S.defaultAttributeValues;for(let at in nt){let q=nt[at];if(q.location>=0){let tt=Z[at];if(tt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let ut=tt.normalized,Et=tt.itemSize,It=t.get(tt);if(It===void 0)continue;let $t=It.buffer,j=It.type,rt=It.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||tt.gpuType===Ll;if(tt.isInterleavedBufferAttribute){let ft=tt.data,yt=ft.stride,Nt=tt.offset;if(ft.isInstancedInterleavedBuffer){for(let Bt=0;Bt<q.locationSize;Bt++)u(q.location+Bt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)m(q.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Bt=0;Bt<q.locationSize;Bt++)E(q.location+Bt,Et/q.locationSize,j,ut,yt*rt,(Nt+Et/q.locationSize*Bt)*rt,ct)}else{if(tt.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)u(q.location+ft,tt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<q.locationSize;ft++)m(q.location+ft);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ft=0;ft<q.locationSize;ft++)E(q.location+ft,Et/q.locationSize,j,ut,Et*rt,Et/q.locationSize*ft*rt,ct)}}else if(Y!==void 0){let ut=Y[at];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(q.location,ut);break;case 3:i.vertexAttrib3fv(q.location,ut);break;case 4:i.vertexAttrib4fv(q.location,ut);break;default:i.vertexAttrib1fv(q.location,ut)}}}}A()}function L(){B();for(let y in n){let S=n[y];for(let H in S){let k=S[H];for(let Z in k)h(k[Z].object),delete k[Z];delete S[H]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let H in S){let k=S[H];for(let Z in k)h(k[Z].object),delete k[Z];delete S[H]}delete n[y.id]}function I(y){for(let S in n){let H=n[S];if(H[y.id]===void 0)continue;let k=H[y.id];for(let Z in k)h(k[Z].object),delete k[Z];delete H[y.id]}}function B(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:g,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:m,disableUnusedAttributes:A}}function ym(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let v=0;for(let M=0;M<f;M++)v+=h[M]*d[M];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==_n&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let B=I===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ii&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Rn&&!B)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:L,maxSamples:R}}function bm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,E=A*4,b=u.clippingState||null;l.value=b,b=h(v,d,E,p);for(let L=0;L!==E;++L)b[L]=e[L];u.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,v){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,v!==!0||m===null){let u=p+M*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,b=p;E!==M;++E,b+=4)o.copy(f[E]).applyMatrix4(A,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function Sm(i){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=Ss:a===To&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===To)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new al(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var na=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,kc=[.125,.215,.35,.446,.526,.582],Vi=20,ro=new na,Vc=new kt,ao=null,oo=0,lo=0,co=!1,Bi=(1+Math.sqrt(5))/2,ms=1/Bi,Hc=[new z(-Bi,ms,0),new z(Bi,ms,0),new z(-ms,0,Bi),new z(ms,0,Bi),new z(0,Bi,-ms),new z(0,Bi,ms),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:hr,format:_n,colorSpace:Ds,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Em(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,s){let a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Vc),h.toneMapping=bi,h.autoClear=!1;let p=new Ei({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),v=new Kt(new Cn,p),M=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(Vc),M=!0);for(let u=0;u<6;u++){let A=u%3;A===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):A===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let E=this._cubeSize;Nr(s,A*E,u>2?E:0,E,E),h.setRenderTarget(s),M&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hc[(s-r-1)%Hc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Kt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vi-1),M=r/v,m=isFinite(r)?1+Math.floor(h*M):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let u=[],A=0;for(let I=0;I<Vi;++I){let B=I/M,g=Math.exp(-B*B/2);u.push(g),I===0?A+=g:I<m&&(A+=2*g)}for(let I=0;I<u.length;I++)u[I]=u[I]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=v,d.mipInt.value=E-n;let b=this._sizeLods[s],L=3*b*(s>E-vs?s-E+vs:0),R=4*(this._cubeSize-b);Nr(e,L,R,3*b,2*b),l.setRenderTarget(e),l.render(f,ro)}};function wm(i){let t=[],e=[],n=[],s=i,r=i-vs+1+kc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vs?l=kc[o-i+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,v=6,M=3,m=2,u=1,A=new Float32Array(M*v*p),E=new Float32Array(m*v*p),b=new Float32Array(u*v*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,B=R>2?0:-1,g=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];A.set(g,M*v*R),E.set(d,m*v*R);let y=[R,R,R,R,R,R];b.set(y,u*v*R)}let L=new hn;L.setAttribute("position",new Se(A,M)),L.setAttribute("uv",new Se(E,m)),L.setAttribute("faceIndex",new Se(b,u)),t.push(L),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){let n=new si(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){let n=new Float32Array(Vi),s=new z(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Wc(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Xc(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Eo||l===To,h=l===Ss||l===ws;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Cs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Am(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rm(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let M=d.morphAttributes[v];for(let m=0,u=M.length;m<u;m++)t.remove(M[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let v in p){let M=p[v];for(let m=0,u=M.length;m<u;m++)t.update(M[m],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,v=f.attributes.position,M=0;if(p!==null){let A=p.array;M=p.version;for(let E=0,b=A.length;E<b;E+=3){let L=A[E+0],R=A[E+1],I=A[E+2];d.push(L,R,R,I,I,L)}}else if(v!==void 0){let A=v.array;M=v.version;for(let E=0,b=A.length/3-1;E<b;E+=3){let L=E+0,R=E+1,I=E+2;d.push(L,R,R,I,I,L)}}else return;let m=new(Nh(d)?Qr:jr)(d,1);m.version=M;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Cm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,d*o,v),e.update(p,n,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];e.update(m,n,1)}function f(d,p,v,M){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],M[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,M,0,v);let u=0;for(let A=0;A<v;A++)u+=p[A]*M[A];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let g=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),M===!0&&(E=3);let b=a.attributes.position.count*E,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let R=new Float32Array(b*L*4*f),I=new Jr(R,b,L,f);I.type=Rn,I.needsUpdate=!0;let B=E*4;for(let y=0;y<f;y++){let S=m[y],H=u[y],k=A[y],Z=b*L*4*y;for(let nt=0;nt<S.count;nt++){let Y=nt*B;p===!0&&(s.fromBufferAttribute(S,nt),R[Z+Y+0]=s.x,R[Z+Y+1]=s.y,R[Z+Y+2]=s.z,R[Z+Y+3]=0),v===!0&&(s.fromBufferAttribute(H,nt),R[Z+Y+4]=s.x,R[Z+Y+5]=s.y,R[Z+Y+6]=s.z,R[Z+Y+7]=0),M===!0&&(s.fromBufferAttribute(k,nt),R[Z+Y+8]=s.x,R[Z+Y+9]=s.y,R[Z+Y+10]=s.z,R[Z+Y+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new oe(b,L)},n.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ia=class extends tn{constructor(t,e,n,s,r,o,a,l,c,h=xs){if(h!==xs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xs&&(n=Wi),n===void 0&&h===Ts&&(n=Es),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zh=new tn,qc=new ia(1,1),kh=new Jr,Vh=new sl,Hh=new ea,Yc=[],Zc=[],Jc=new Float32Array(16),$c=new Float32Array(9),Kc=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Ae(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),Ae(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Ae(e,n)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=Uh,r=qc):r=zh,e.setTexture2D(t||r,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Km}}function Qm(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sg(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rg(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ag(i,t){i.uniform1iv(this.addr,t)}function og(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function ug(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zh,r[o])}function mg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vh,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hh,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kh,r[o])}function _g(i){switch(i){case 5126:return Qm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ho=/(\w+)(\])?(\[|\.)?/g;function jc(i,t){i.seq.push(t),i.map[t.id]=t}function xg(i,t,e){let n=i.name,s=n.length;for(ho.lastIndex=0;;){let r=ho.exec(n),o=ho.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jc(e,c===void 0?new ol(a,i,t):new ll(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new cl(a),jc(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yg=37297,Mg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var th=new Xt;function Sg(i){ne._getMatrix(th,ne.workingColorSpace,i);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bg(i.getShaderSource(t),o)}else return s}function wg(i,t){let e=Sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,t){let e;switch(t){case Ju:e="Linear";break;case $u:e="Reinhard";break;case Ku:e="Cineon";break;case ju:e="ACESFilmic";break;case tf:e="AgX";break;case Pl:e="Neutral";break;case Qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fr=new z;function Tg(){ne.getLuminanceCoefficients(Fr);let i=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}function Ng(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Og(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function zg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ng(e),c=Fg(e),h=Og(e),f=Bg(e),d=zg(e),p=Ag(e),v=Rg(r),M=s.createProgram(),m,u,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),u.length>0&&(u+=`
`)):(m=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),u=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?qt.tonemapping_pars_fragment:"",e.toneMapping!==bi?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=hl(o),o=nh(o,e),o=ih(o,e),a=hl(a),a=nh(a,e),a=ih(a,e),o=sh(o),a=sh(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=A+m+o,b=A+u+a,L=Qc(s,s.VERTEX_SHADER,E),R=Qc(s,s.FRAGMENT_SHADER,b);s.attachShader(M,L),s.attachShader(M,R),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(S){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(M).trim(),k=s.getShaderInfoLog(L).trim(),Z=s.getShaderInfoLog(R).trim(),nt=!0,Y=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,R);else{let at=eh(s,L,"vertex"),q=eh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+at+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||Z==="")&&(Y=!1);Y&&(S.diagnostics={runnable:nt,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(L),s.deleteShader(R),B=new Ms(s,M),g=Cg(s,M)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let g;this.getAttributes=function(){return g===void 0&&I(this),g};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,yg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=R,this}var Vg=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fl(t),e.set(t,n)),n}},fl=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Hg(i,t,e,n,s,r,o){let a=new Kr,l=new ul,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,y,S,H,k){let Z=H.fog,nt=k.geometry,Y=g.isMeshStandardMaterial?H.environment:null,at=(g.isMeshStandardMaterial?e:t).get(g.envMap||Y),q=at&&at.mapping===ga?at.image.height:null,tt=v[g.type];g.precision!==null&&(p=s.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));let ut=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Et=ut!==void 0?ut.length:0,It=0;nt.morphAttributes.position!==void 0&&(It=1),nt.morphAttributes.normal!==void 0&&(It=2),nt.morphAttributes.color!==void 0&&(It=3);let $t,j,rt,ct;if(tt){let T=Fn[tt];$t=T.vertexShader,j=T.fragmentShader}else $t=g.vertexShader,j=g.fragmentShader,l.update(g),rt=l.getVertexShaderID(g),ct=l.getFragmentShaderID(g);let ft=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Nt=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,ie=!!g.map,Vt=!!g.matcap,ce=!!at,F=!!g.aoMap,Xe=!!g.lightMap,jt=!!g.bumpMap,Qt=!!g.normalMap,Ut=!!g.displacementMap,pe=!!g.emissiveMap,Dt=!!g.metalnessMap,w=!!g.roughnessMap,_=g.anisotropy>0,V=g.clearcoat>0,et=g.dispersion>0,st=g.iridescence>0,Q=g.sheen>0,Ct=g.transmission>0,_t=_&&!!g.anisotropyMap,At=V&&!!g.clearcoatMap,Zt=V&&!!g.clearcoatNormalMap,ht=V&&!!g.clearcoatRoughnessMap,St=st&&!!g.iridescenceMap,Pt=st&&!!g.iridescenceThicknessMap,Ft=Q&&!!g.sheenColorMap,Rt=Q&&!!g.sheenRoughnessMap,te=!!g.specularMap,Ht=!!g.specularColorMap,fe=!!g.specularIntensityMap,U=Ct&&!!g.transmissionMap,xt=Ct&&!!g.thicknessMap,J=!!g.gradientMap,K=!!g.alphaMap,Mt=g.alphaTest>0,bt=!!g.alphaHash,zt=!!g.extensions,xe=bi;g.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Re={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:$t,fragmentShader:j,defines:g.defines,customVertexShaderID:rt,customFragmentShaderID:ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&k.instanceColor!==null,instancingMorph:Nt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ds,alphaToCoverage:!!g.alphaToCoverage,map:ie,matcap:Vt,envMap:ce,envMapMode:ce&&at.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:Xe,bumpMap:jt,normalMap:Qt,displacementMap:d&&Ut,emissiveMap:pe,normalMapObjectSpace:Qt&&g.normalMapType===af,normalMapTangentSpace:Qt&&g.normalMapType===Dh,metalnessMap:Dt,roughnessMap:w,anisotropy:_,anisotropyMap:_t,clearcoat:V,clearcoatMap:At,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ht,dispersion:et,iridescence:st,iridescenceMap:St,iridescenceThicknessMap:Pt,sheen:Q,sheenColorMap:Ft,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Ht,specularIntensityMap:fe,transmission:Ct,transmissionMap:U,thicknessMap:xt,gradientMap:J,opaque:g.transparent===!1&&g.blending===_s&&g.alphaToCoverage===!1,alphaMap:K,alphaTest:Mt,alphaHash:bt,combine:g.combine,mapUv:ie&&M(g.map.channel),aoMapUv:F&&M(g.aoMap.channel),lightMapUv:Xe&&M(g.lightMap.channel),bumpMapUv:jt&&M(g.bumpMap.channel),normalMapUv:Qt&&M(g.normalMap.channel),displacementMapUv:Ut&&M(g.displacementMap.channel),emissiveMapUv:pe&&M(g.emissiveMap.channel),metalnessMapUv:Dt&&M(g.metalnessMap.channel),roughnessMapUv:w&&M(g.roughnessMap.channel),anisotropyMapUv:_t&&M(g.anisotropyMap.channel),clearcoatMapUv:At&&M(g.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&M(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&M(g.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&M(g.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&M(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&M(g.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&M(g.sheenRoughnessMap.channel),specularMapUv:te&&M(g.specularMap.channel),specularColorMapUv:Ht&&M(g.specularColorMap.channel),specularIntensityMapUv:fe&&M(g.specularIntensityMap.channel),transmissionMapUv:U&&M(g.transmissionMap.channel),thicknessMapUv:xt&&M(g.thicknessMap.channel),alphaMapUv:K&&M(g.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Qt||_),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!nt.attributes.uv&&(ie||K),fog:!!Z,useFog:g.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:yt,skinning:k.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ie&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===de,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===de,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qe,flipSided:g.side===Pe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function u(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let S in g.defines)y.push(S),y.push(g.defines[S]);return g.isRawShaderMaterial===!1&&(A(y,g),E(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function A(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function E(g,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),g.push(a.mask)}function b(g){let y=v[g.type],S;if(y){let H=Fn[y];S=Lf.clone(H.uniforms)}else S=g.uniforms;return S}function L(g,y){let S;for(let H=0,k=h.length;H<k;H++){let Z=h[H];if(Z.cacheKey===y){S=Z,++S.usedTimes;break}}return S===void 0&&(S=new kg(i,y,g,r),h.push(S)),S}function R(g){if(--g.usedTimes===0){let y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function I(g){l.remove(g)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:L,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:B}}function Gg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,v,M,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:M,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=M,u.group=m),t++,u}function a(f,d,p,v,M,m){let u=o(f,d,p,v,M,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,v,M,m){let u=o(f,d,p,v,M,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||Wg),n.length>1&&n.sort(d||ah),s.length>1&&s.sort(d||ah)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new oh,i.set(n,[o])):s>=r.length?(o=new oh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $g(i){let t=new qg,e=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Yt,o=new Yt;function a(c){let h=0,f=0,d=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let p=0,v=0,M=0,m=0,u=0,A=0,E=0,b=0,L=0,R=0,I=0;c.sort(Jg);for(let g=0,y=c.length;g<y;g++){let S=c[g],H=S.color,k=S.intensity,Z=S.distance,nt=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*k,f+=H.g*k,d+=H.b*k;else if(S.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(S.sh.coefficients[Y],k);I++}else if(S.isDirectionalLight){let Y=t.get(S);if(Y.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let at=S.shadow,q=e.get(S);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=nt,n.directionalShadowMatrix[p]=S.shadow.matrix,A++}n.directional[p]=Y,p++}else if(S.isSpotLight){let Y=t.get(S);Y.position.setFromMatrixPosition(S.matrixWorld),Y.color.copy(H).multiplyScalar(k),Y.distance=Z,Y.coneCos=Math.cos(S.angle),Y.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),Y.decay=S.decay,n.spot[M]=Y;let at=S.shadow;if(S.map&&(n.spotLightMap[L]=S.map,L++,at.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[M]=at.matrix,S.castShadow){let q=e.get(S);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=nt,b++}M++}else if(S.isRectAreaLight){let Y=t.get(S);Y.color.copy(H).multiplyScalar(k),Y.halfWidth.set(S.width*.5,0,0),Y.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=Y,m++}else if(S.isPointLight){let Y=t.get(S);if(Y.color.copy(S.color).multiplyScalar(S.intensity),Y.distance=S.distance,Y.decay=S.decay,S.castShadow){let at=S.shadow,q=e.get(S);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,q.shadowCameraNear=at.camera.near,q.shadowCameraFar=at.camera.far,n.pointShadow[v]=q,n.pointShadowMap[v]=nt,n.pointShadowMatrix[v]=S.shadow.matrix,E++}n.point[v]=Y,v++}else if(S.isHemisphereLight){let Y=t.get(S);Y.skyColor.copy(S.color).multiplyScalar(k),Y.groundColor.copy(S.groundColor).multiplyScalar(k),n.hemi[u]=Y,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==p||B.pointLength!==v||B.spotLength!==M||B.rectAreaLength!==m||B.hemiLength!==u||B.numDirectionalShadows!==A||B.numPointShadows!==E||B.numSpotShadows!==b||B.numSpotMaps!==L||B.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=v,n.hemi.length=u,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,B.directionalLength=p,B.pointLength=v,B.spotLength=M,B.rectAreaLength=m,B.hemiLength=u,B.numDirectionalShadows=A,B.numPointShadows=E,B.numSpotShadows=b,B.numSpotMaps=L,B.numLightProbes=I,n.version=Zg++)}function l(c,h){let f=0,d=0,p=0,v=0,M=0,m=h.matrixWorldInverse;for(let u=0,A=c.length;u<A;u++){let E=c[u];if(E.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(E.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:n}}function lh(i){let t=new $g(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lh(i),t.set(s,[a])):r>=o.length?(a=new lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dl=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jg=`void main() {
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
}`;function t0(i,t,e){let n=new ar,s=new oe,r=new oe,o=new ae,a=new dl({depthPacking:rf}),l=new pl,c={},h=e.maxTextureSize,f={[Si]:Pe,[Pe]:Si,[Qe]:Qe},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:jg,fragmentShader:Qg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new hn;v.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Kt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let u=this.type;this.render=function(R,I,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let g=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=u!==Qn&&this.type===Qn,Z=u===Qn&&this.type!==Qn;for(let nt=0,Y=R.length;nt<Y;nt++){let at=R[nt],q=at.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let tt=q.getFrameExtents();if(s.multiply(tt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,q.mapSize.y=r.y)),q.map===null||k===!0||Z===!0){let Et=this.type!==Qn?{minFilter:ln,magFilter:ln}:{};q.map!==null&&q.map.dispose(),q.map=new si(s.x,s.y,Et),q.map.texture.name=at.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ut=q.getViewportCount();for(let Et=0;Et<ut;Et++){let It=q.getViewport(Et);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),H.viewport(o),q.updateMatrices(at,Et),n=q.getFrustum(),b(I,B,q.camera,at,this.type)}q.isPointLightShadow!==!0&&this.type===Qn&&A(q,B),q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(g,y,S)};function A(R,I){let B=t.update(M);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,B,d,M,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,B,p,M,null)}function E(R,I,B,g){let y=null,S=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)y=S;else if(y=B.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let H=y.uuid,k=I.uuid,Z=c[H];Z===void 0&&(Z={},c[H]=Z);let nt=Z[k];nt===void 0&&(nt=y.clone(),Z[k]=nt,I.addEventListener("dispose",L)),y=nt}if(y.visible=I.visible,y.wireframe=I.wireframe,g===Qn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,B.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=B}return y}function b(R,I,B,g,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Qn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let k=t.update(R),Z=R.material;if(Array.isArray(Z)){let nt=k.groups;for(let Y=0,at=nt.length;Y<at;Y++){let q=nt[Y],tt=Z[q.materialIndex];if(tt&&tt.visible){let ut=E(R,tt,g,y);R.onBeforeShadow(i,R,I,B,k,ut,q),i.renderBufferDirect(B,null,k,ut,R,q),R.onAfterShadow(i,R,I,B,k,ut,q)}}}else if(Z.visible){let nt=E(R,Z,g,y);R.onBeforeShadow(i,R,I,B,k,nt,null),i.renderBufferDirect(B,null,k,nt,R,null),R.onAfterShadow(i,R,I,B,k,nt,null)}}let H=R.children;for(let k=0,Z=H.length;k<Z;k++)b(H[k],I,B,g,y)}function L(R){R.target.removeEventListener("dispose",L);for(let B in c){let g=c[B],y=R.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}var e0={[_o]:xo,[yo]:So,[Mo]:wo,[bs]:bo,[xo]:_o,[So]:yo,[wo]:Mo,[bo]:bs};function n0(i,t){function e(){let U=!1,xt=new ae,J=null,K=new ae(0,0,0,0);return{setMask:function(Mt){J!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),J=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,bt,zt,xe,Re){Re===!0&&(Mt*=xe,bt*=xe,zt*=xe),xt.set(Mt,bt,zt,xe),K.equals(xt)===!1&&(i.clearColor(Mt,bt,zt,xe),K.copy(xt))},reset:function(){U=!1,J=null,K.set(-1,0,0,0)}}}function n(){let U=!1,xt=!1,J=null,K=null,Mt=null;return{setReversed:function(bt){if(xt!==bt){let zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let xe=Mt;Mt=null,this.setClear(xe)}xt=bt},getReversed:function(){return xt},setTest:function(bt){bt?ft(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(bt){J!==bt&&!U&&(i.depthMask(bt),J=bt)},setFunc:function(bt){if(xt&&(bt=e0[bt]),K!==bt){switch(bt){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=bt}},setLocked:function(bt){U=bt},setClear:function(bt){Mt!==bt&&(xt&&(bt=1-bt),i.clearDepth(bt),Mt=bt)},reset:function(){U=!1,J=null,K=null,Mt=null,xt=!1}}}function s(){let U=!1,xt=null,J=null,K=null,Mt=null,bt=null,zt=null,xe=null,Re=null;return{setTest:function(T){U||(T?ft(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(T){xt!==T&&!U&&(i.stencilMask(T),xt=T)},setFunc:function(T,C,P){(J!==T||K!==C||Mt!==P)&&(i.stencilFunc(T,C,P),J=T,K=C,Mt=P)},setOp:function(T,C,P){(bt!==T||zt!==C||xe!==P)&&(i.stencilOp(T,C,P),bt=T,zt=C,xe=P)},setLocked:function(T){U=T},setClear:function(T){Re!==T&&(i.clearStencil(T),Re=T)},reset:function(){U=!1,xt=null,J=null,K=null,Mt=null,bt=null,zt=null,xe=null,Re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],v=null,M=!1,m=null,u=null,A=null,E=null,b=null,L=null,R=null,I=new kt(0,0,0),B=0,g=!1,y=null,S=null,H=null,k=null,Z=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=at>=2);let tt=null,ut={},Et=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),$t=new ae().fromArray(Et),j=new ae().fromArray(It);function rt(U,xt,J,K){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(U,bt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<J;zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(xt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let ct={};ct[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(bs),jt(!1),Qt(cc),ft(i.CULL_FACE),F(Mi);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function yt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Nt(U,xt){return f[U]!==xt?(i.bindFramebuffer(U,xt),f[U]=xt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Bt(U,xt){let J=p,K=!1;if(U){J=d.get(xt),J===void 0&&(J=[],d.set(xt,J));let Mt=U.textures;if(J.length!==Mt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,zt=Mt.length;bt<zt;bt++)J[bt]=i.COLOR_ATTACHMENT0+bt;J.length=Mt.length,K=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,K=!0);K&&i.drawBuffers(J)}function ie(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Vt={[zi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Vt[Lu]=i.MIN,Vt[Du]=i.MAX;let ce={[Uu]:i.ZERO,[Nu]:i.ONE,[Fu]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function F(U,xt,J,K,Mt,bt,zt,xe,Re,T){if(U===Mi){M===!0&&(yt(i.BLEND),M=!1);return}if(M===!1&&(ft(i.BLEND),M=!0),U!==Cu){if(U!==m||T!==g){if((u!==zi||b!==zi)&&(i.blendEquation(i.FUNC_ADD),u=zi,b=zi),T)switch(U){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,E=null,L=null,R=null,I.set(0,0,0),B=0,m=U,g=T}return}Mt=Mt||xt,bt=bt||J,zt=zt||K,(xt!==u||Mt!==b)&&(i.blendEquationSeparate(Vt[xt],Vt[Mt]),u=xt,b=Mt),(J!==A||K!==E||bt!==L||zt!==R)&&(i.blendFuncSeparate(ce[J],ce[K],ce[bt],ce[zt]),A=J,E=K,L=bt,R=zt),(xe.equals(I)===!1||Re!==B)&&(i.blendColor(xe.r,xe.g,xe.b,Re),I.copy(xe),B=Re),m=U,g=!1}function Xe(U,xt){U.side===Qe?yt(i.CULL_FACE):ft(i.CULL_FACE);let J=U.side===Pe;xt&&(J=!J),jt(J),U.blending===_s&&U.transparent===!1?F(Mi):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Qt(U){U!==Au?(ft(i.CULL_FACE),U!==S&&(U===cc?i.cullFace(i.BACK):U===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),S=U}function Ut(U){U!==H&&(Y&&i.lineWidth(U),H=U)}function pe(U,xt,J){U?(ft(i.POLYGON_OFFSET_FILL),(k!==xt||Z!==J)&&(i.polygonOffset(xt,J),k=xt,Z=J)):yt(i.POLYGON_OFFSET_FILL)}function Dt(U){U?ft(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+nt-1),tt!==U&&(i.activeTexture(U),tt=U)}function _(U,xt,J){J===void 0&&(tt===null?J=i.TEXTURE0+nt-1:J=tt);let K=ut[J];K===void 0&&(K={type:void 0,texture:void 0},ut[J]=K),(K.type!==U||K.texture!==xt)&&(tt!==J&&(i.activeTexture(J),tt=J),i.bindTexture(U,xt||ct[U]),K.type=U,K.texture=xt)}function V(){let U=ut[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){$t.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$t.copy(U))}function Rt(U){j.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function te(U,xt){let J=c.get(xt);J===void 0&&(J=new WeakMap,c.set(xt,J));let K=J.get(U);K===void 0&&(K=i.getUniformBlockIndex(xt,U.name),J.set(U,K))}function Ht(U,xt){let K=c.get(xt).get(U);l.get(xt)!==K&&(i.uniformBlockBinding(xt,K,U.__bindingPointIndex),l.set(xt,K))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ut={},f={},d=new WeakMap,p=[],v=null,M=!1,m=null,u=null,A=null,E=null,b=null,L=null,R=null,I=new kt(0,0,0),B=0,g=!1,y=null,S=null,H=null,k=null,Z=null,$t.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:yt,bindFramebuffer:Nt,drawBuffers:Bt,useProgram:ie,setBlending:F,setMaterial:Xe,setFlipSided:jt,setCullFace:Qt,setLineWidth:Ut,setPolygonOffset:pe,setScissorTest:Dt,activeTexture:w,bindTexture:_,unbindTexture:V,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:St,texImage3D:Pt,updateUBOMapping:te,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:_t,compressedTexSubImage3D:At,scissor:Ft,viewport:Rt,reset:fe}}function ch(i,t,e,n){let s=i0(n);switch(e){case Ah:return i*t;case Ch:return i*t;case Ih:return i*t*2;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lh:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(i){switch(i){case ii:case wh:return{byteLength:1,components:1};case rr:case Eh:case hr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case Wi:case Ll:case Rn:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,_){return p?new OffscreenCanvas(w,_):Yr("canvas")}function M(w,_,V){let et=1,st=Dt(w);if((st.width>V||st.height>V)&&(et=V/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Q=Math.floor(et*st.width),Ct=Math.floor(et*st.height);f===void 0&&(f=v(Q,Ct));let _t=_?v(Q,Ct):f;return _t.width=Q,_t.height=Ct,_t.getContext("2d").drawImage(w,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Ct+")."),_t}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,_,V,et,st=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=_;if(_===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),_===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),_===i.RGBA){let Ct=st?va:ne.getTransfer(et);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ct===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(w,_){let V;return w?_===null||_===Wi||_===Es?V=i.DEPTH24_STENCIL8:_===Rn?V=i.DEPTH32F_STENCIL8:_===rr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Wi||_===Es?V=i.DEPTH_COMPONENT24:_===Rn?V=i.DEPTH_COMPONENT32F:_===rr&&(V=i.DEPTH_COMPONENT16),V}function L(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==ln&&w.minFilter!==Bn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){let _=w.target;_.removeEventListener("dispose",R),B(_),_.isVideoTexture&&h.delete(_)}function I(w){let _=w.target;_.removeEventListener("dispose",I),y(_)}function B(w){let _=n.get(w);if(_.__webglInit===void 0)return;let V=w.source,et=d.get(V);if(et){let st=et[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&g(w),Object.keys(et).length===0&&d.delete(V)}n.remove(w)}function g(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let V=w.source,et=d.get(V);delete et[_.__cacheKey],o.memory.textures--}function y(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(_.__webglFramebuffer[et]))for(let st=0;st<_.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(_.__webglFramebuffer[et][st]);else i.deleteFramebuffer(_.__webglFramebuffer[et]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[et])}else{if(Array.isArray(_.__webglFramebuffer))for(let et=0;et<_.__webglFramebuffer.length;et++)i.deleteFramebuffer(_.__webglFramebuffer[et]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let et=0;et<_.__webglColorRenderbuffer.length;et++)_.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[et]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=w.textures;for(let et=0,st=V.length;et<st;et++){let Q=n.get(V[et]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[et])}n.remove(w)}let S=0;function H(){S=0}function k(){let w=S;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),S+=1,w}function Z(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function nt(w,_){let V=n.get(w);if(w.isVideoTexture&&Ut(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){let et=w.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,w,_);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function Y(w,_){let V=n.get(w);if(w.version>0&&V.__version!==w.version){j(V,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function at(w,_){let V=n.get(w);if(w.version>0&&V.__version!==w.version){j(V,w,_);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function q(w,_){let V=n.get(w);if(w.version>0&&V.__version!==w.version){rt(V,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let tt={[sr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},ut={[ln]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Et={[of]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[Uh]:i.LEQUAL,[cf]:i.EQUAL,[ff]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function It(w,_){if(_.type===Rn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Bn||_.magFilter===Na||_.magFilter===gr||_.magFilter===Gi||_.minFilter===Bn||_.minFilter===Na||_.minFilter===gr||_.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,tt[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,tt[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,tt[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ut[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ut[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Et[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==gr&&_.minFilter!==Gi||_.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $t(w,_){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));let et=_.source,st=d.get(et);st===void 0&&(st={},d.set(et,st));let Q=Z(_);if(Q!==w.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[Q].usedTimes++;let Ct=st[w.__cacheKey];Ct!==void 0&&(st[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&g(_)),w.__cacheKey=Q,w.__webglTexture=st[Q].texture}return V}function j(w,_,V){let et=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(et=i.TEXTURE_3D);let st=$t(w,_),Q=_.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+V);let Ct=n.get(Q);if(Q.version!==Ct.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let _t=ne.getPrimaries(ne.workingColorSpace),At=_.colorSpace===On?null:ne.getPrimaries(_.colorSpace),Zt=_.colorSpace===On||_t===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ht=M(_.image,!1,s.maxTextureSize);ht=pe(_,ht);let St=r.convert(_.format,_.colorSpace),Pt=r.convert(_.type),Ft=E(_.internalFormat,St,Pt,_.colorSpace,_.isVideoTexture);It(et,_);let Rt,te=_.mipmaps,Ht=_.isVideoTexture!==!0,fe=Ct.__version===void 0||st===!0,U=Q.dataReady,xt=L(_,ht);if(_.isDepthTexture)Ft=b(_.format===Ts,_.type),fe&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Ft,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,St,Pt,null));else if(_.isDataTexture)if(te.length>0){Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,xt,Ft,te[0].width,te[0].height);for(let J=0,K=te.length;J<K;J++)Rt=te[J],Ht?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,St,Pt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Ft,Rt.width,Rt.height,0,St,Pt,Rt.data);_.generateMipmaps=!1}else Ht?(fe&&e.texStorage2D(i.TEXTURE_2D,xt,Ft,ht.width,ht.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,St,Pt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ht.width,ht.height,0,St,Pt,ht.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ft,te[0].width,te[0].height,ht.depth);for(let J=0,K=te.length;J<K;J++)if(Rt=te[J],_.format!==_n)if(St!==null)if(Ht){if(U)if(_.layerUpdates.size>0){let Mt=ch(Rt.width,Rt.height,_.format,_.type);for(let bt of _.layerUpdates){let zt=Rt.data.subarray(bt*Mt/Rt.data.BYTES_PER_ELEMENT,(bt+1)*Mt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,bt,Rt.width,Rt.height,1,St,zt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ht.depth,St,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ft,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ht.depth,St,Pt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ft,Rt.width,Rt.height,ht.depth,0,St,Pt,Rt.data)}else{Ht&&fe&&e.texStorage2D(i.TEXTURE_2D,xt,Ft,te[0].width,te[0].height);for(let J=0,K=te.length;J<K;J++)Rt=te[J],_.format!==_n?St!==null?Ht?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,St,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ft,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,St,Pt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Ft,Rt.width,Rt.height,0,St,Pt,Rt.data)}else if(_.isDataArrayTexture)if(Ht){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ft,ht.width,ht.height,ht.depth),U)if(_.layerUpdates.size>0){let J=ch(ht.width,ht.height,_.format,_.type);for(let K of _.layerUpdates){let Mt=ht.data.subarray(K*J/ht.data.BYTES_PER_ELEMENT,(K+1)*J/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ht.width,ht.height,1,St,Pt,Mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Pt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ht.width,ht.height,ht.depth,0,St,Pt,ht.data);else if(_.isData3DTexture)Ht?(fe&&e.texStorage3D(i.TEXTURE_3D,xt,Ft,ht.width,ht.height,ht.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Pt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ht.width,ht.height,ht.depth,0,St,Pt,ht.data);else if(_.isFramebufferTexture){if(fe)if(Ht)e.texStorage2D(i.TEXTURE_2D,xt,Ft,ht.width,ht.height);else{let J=ht.width,K=ht.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ft,J,K,0,St,Pt,null),J>>=1,K>>=1}}else if(te.length>0){if(Ht&&fe){let J=Dt(te[0]);e.texStorage2D(i.TEXTURE_2D,xt,Ft,J.width,J.height)}for(let J=0,K=te.length;J<K;J++)Rt=te[J],Ht?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,St,Pt,Rt):e.texImage2D(i.TEXTURE_2D,J,Ft,St,Pt,Rt);_.generateMipmaps=!1}else if(Ht){if(fe){let J=Dt(ht);e.texStorage2D(i.TEXTURE_2D,xt,Ft,J.width,J.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Pt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ft,St,Pt,ht);m(_)&&u(et),Ct.__version=Q.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function rt(w,_,V){if(_.image.length!==6)return;let et=$t(w,_),st=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let Q=n.get(st);if(st.version!==Q.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let Ct=ne.getPrimaries(ne.workingColorSpace),_t=_.colorSpace===On?null:ne.getPrimaries(_.colorSpace),At=_.colorSpace===On||Ct===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Zt=_.isCompressedTexture||_.image[0].isCompressedTexture,ht=_.image[0]&&_.image[0].isDataTexture,St=[];for(let K=0;K<6;K++)!Zt&&!ht?St[K]=M(_.image[K],!0,s.maxCubemapSize):St[K]=ht?_.image[K].image:_.image[K],St[K]=pe(_,St[K]);let Pt=St[0],Ft=r.convert(_.format,_.colorSpace),Rt=r.convert(_.type),te=E(_.internalFormat,Ft,Rt,_.colorSpace),Ht=_.isVideoTexture!==!0,fe=Q.__version===void 0||et===!0,U=st.dataReady,xt=L(_,Pt);It(i.TEXTURE_CUBE_MAP,_);let J;if(Zt){Ht&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,te,Pt.width,Pt.height);for(let K=0;K<6;K++){J=St[K].mipmaps;for(let Mt=0;Mt<J.length;Mt++){let bt=J[Mt];_.format!==_n?Ft!==null?Ht?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,bt.width,bt.height,Ft,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,te,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,bt.width,bt.height,Ft,Rt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,te,bt.width,bt.height,0,Ft,Rt,bt.data)}}}else{if(J=_.mipmaps,Ht&&fe){J.length>0&&xt++;let K=Dt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,te,K.width,K.height)}for(let K=0;K<6;K++)if(ht){Ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,St[K].width,St[K].height,Ft,Rt,St[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,St[K].width,St[K].height,0,Ft,Rt,St[K].data);for(let Mt=0;Mt<J.length;Mt++){let zt=J[Mt].image[K].image;Ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,zt.width,zt.height,Ft,Rt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,te,zt.width,zt.height,0,Ft,Rt,zt.data)}}else{Ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ft,Rt,St[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Ft,Rt,St[K]);for(let Mt=0;Mt<J.length;Mt++){let bt=J[Mt];Ht?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,Ft,Rt,bt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,te,Ft,Rt,bt.image[K])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),Q.__version=st.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ct(w,_,V,et,st,Q){let Ct=r.convert(V.format,V.colorSpace),_t=r.convert(V.type),At=E(V.internalFormat,Ct,_t,V.colorSpace),Zt=n.get(_),ht=n.get(V);if(ht.__renderTarget=_,!Zt.__hasExternalTextures){let St=Math.max(1,_.width>>Q),Pt=Math.max(1,_.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,At,St,Pt,_.depth,0,Ct,_t,null):e.texImage2D(st,Q,At,St,Pt,0,Ct,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Qt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,ht.__webglTexture,0,jt(_)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,ht.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(w,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let et=_.depthTexture,st=et&&et.isDepthTexture?et.type:null,Q=b(_.stencilBuffer,st),Ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=jt(_);Qt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,Q,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,w)}else{let et=_.textures;for(let st=0;st<et.length;st++){let Q=et[st],Ct=r.convert(Q.format,Q.colorSpace),_t=r.convert(Q.type),At=E(Q.internalFormat,Ct,_t,Q.colorSpace),Zt=jt(_);V&&Qt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,At,_.width,_.height):Qt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,At,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,At,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(_.depthTexture);et.__renderTarget=_,(!et.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),nt(_.depthTexture,0);let st=et.__webglTexture,Q=jt(_);if(_.depthTexture.format===xs)Qt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(_.depthTexture.format===Ts)Qt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Nt(w){let _=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),et){let st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=et}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");yt(_.__webglFramebuffer,w)}else if(V){_.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[et]),_.__webglDepthbuffer[et]===void 0)_.__webglDepthbuffer[et]=i.createRenderbuffer(),ft(_.__webglDepthbuffer[et],w,!1);else{let st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ft(_.__webglDepthbuffer,w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(w,_,V){let et=n.get(w);_!==void 0&&ct(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Nt(w)}function ie(w){let _=w.texture,V=n.get(w),et=n.get(_);w.addEventListener("dispose",I);let st=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=_.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[_t]=[];for(let At=0;At<_.mipmaps.length;At++)V.__webglFramebuffer[_t][At]=i.createFramebuffer()}else V.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let _t=0;_t<_.mipmaps.length;_t++)V.__webglFramebuffer[_t]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let _t=0,At=st.length;_t<At;_t++){let Zt=n.get(st[_t]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Qt(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){let At=st[_t];V.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_t]);let Zt=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),St=E(At.internalFormat,Zt,ht,At.colorSpace,w.isXRRenderTarget===!0),Pt=jt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,St,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,V.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(V.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),It(i.TEXTURE_CUBE_MAP,_);for(let _t=0;_t<6;_t++)if(_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)ct(V.__webglFramebuffer[_t][At],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,At);else ct(V.__webglFramebuffer[_t],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let _t=0,At=st.length;_t<At;_t++){let Zt=st[_t],ht=n.get(Zt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),It(i.TEXTURE_2D,Zt),ct(V.__webglFramebuffer,w,Zt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m(Zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_t=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,et.__webglTexture),It(_t,_),_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)ct(V.__webglFramebuffer[At],w,_,i.COLOR_ATTACHMENT0,_t,At);else ct(V.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,_t,0);m(_)&&u(_t),e.unbindTexture()}w.depthBuffer&&Nt(w)}function Vt(w){let _=w.textures;for(let V=0,et=_.length;V<et;V++){let st=_[V];if(m(st)){let Q=A(w),Ct=n.get(st).__webglTexture;e.bindTexture(Q,Ct),u(Q),e.unbindTexture()}}}let ce=[],F=[];function Xe(w){if(w.samples>0){if(Qt(w)===!1){let _=w.textures,V=w.width,et=w.height,st=i.COLOR_BUFFER_BIT,Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(w),_t=_.length>1;if(_t)for(let At=0;At<_.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<_.length;At++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Zt=n.get(_[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,st,i.NEAREST),l===!0&&(ce.length=0,F.length=0,ce.push(i.COLOR_ATTACHMENT0+At),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ce.push(Q),F.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let At=0;At<_.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let Zt=n.get(_[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function jt(w){return Math.min(s.maxSamples,w.samples)}function Qt(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ut(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function pe(w,_){let V=w.colorSpace,et=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Ds&&V!==On&&(ne.getTransfer(V)===de?(et!==_n||st!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function Dt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=H,this.setTexture2D=nt,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=q,this.rebindTextures=Bt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Qt}function r0(i,t){function e(n,s=On){let r,o=ne.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===_n)return i.RGBA;if(n===Ch)return i.LUMINANCE;if(n===Ih)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Jo||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),u=this._getHandJoint(c,M);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},o0=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,v=null,M=new gl,m=e.getContextAttributes(),u=null,A=null,E=[],b=[],L=new oe,R=null,I=new ke;I.viewport=new ae;let B=new ke;B.viewport=new ae;let g=[I,B],y=new ml,S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=E[j];return rt===void 0&&(rt=new ir,E[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=E[j];return rt===void 0&&(rt=new ir,E[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=E[j];return rt===void 0&&(rt=new ir,E[j]=rt),rt.getHandSpace()};function k(j){let rt=b.indexOf(j.inputSource);if(rt===-1)return;let ct=E[rt];ct!==void 0&&(ct.update(j.inputSource,j.frame,c||o),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",nt);for(let j=0;j<E.length;j++){let rt=b[j];rt!==null&&(b[j]=null,E[j].disconnect(rt))}S=null,H=null,M.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,A=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",nt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new si(p.framebufferWidth,p.framebufferHeight,{format:_n,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,ct=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Ts:xs,ct=m.stencil?Es:Wi);let yt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new si(d.textureWidth,d.textureHeight,{format:_n,type:ii,depthTexture:new ia(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function nt(j){for(let rt=0;rt<j.removed.length;rt++){let ct=j.removed[rt],ft=b.indexOf(ct);ft>=0&&(b[ft]=null,E[ft].disconnect(ct))}for(let rt=0;rt<j.added.length;rt++){let ct=j.added[rt],ft=b.indexOf(ct);if(ft===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=b.length){b.push(ct),ft=Nt;break}else if(b[Nt]===null){b[Nt]=ct,ft=Nt;break}if(ft===-1)break}let yt=E[ft];yt&&yt.connect(ct)}}let Y=new z,at=new z;function q(j,rt,ct){Y.setFromMatrixPosition(rt.matrixWorld),at.setFromMatrixPosition(ct.matrixWorld);let ft=Y.distanceTo(at),yt=rt.projectionMatrix.elements,Nt=ct.projectionMatrix.elements,Bt=yt[14]/(yt[10]-1),ie=yt[14]/(yt[10]+1),Vt=(yt[9]+1)/yt[5],ce=(yt[9]-1)/yt[5],F=(yt[8]-1)/yt[0],Xe=(Nt[8]+1)/Nt[0],jt=Bt*F,Qt=Bt*Xe,Ut=ft/(-F+Xe),pe=Ut*-F;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(pe),j.translateZ(Ut),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),yt[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Dt=Bt+Ut,w=ie+Ut,_=jt-pe,V=Qt+(ft-pe),et=Vt*ie/w*Dt,st=ce*ie/w*Dt;j.projectionMatrix.makePerspective(_,V,et,st,Dt,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,ct=j.far;M.texture!==null&&(M.depthNear>0&&(rt=M.depthNear),M.depthFar>0&&(ct=M.depthFar)),y.near=B.near=I.near=rt,y.far=B.far=I.far=ct,(S!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,H=y.far),I.layers.mask=j.layers.mask|2,B.layers.mask=j.layers.mask|4,y.layers.mask=I.layers.mask|B.layers.mask;let ft=j.parent,yt=y.cameras;tt(y,ft);for(let Nt=0;Nt<yt.length;Nt++)tt(yt[Nt],ft);yt.length===2?q(y,I,B):y.projectionMatrix.copy(I.projectionMatrix),ut(j,y,ft)};function ut(j,rt,ct){ct===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=el*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let Et=null;function It(j,rt){if(h=rt.getViewerPose(c||o),v=rt,h!==null){let ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let ft=!1;ct.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Nt=0;Nt<ct.length;Nt++){let Bt=ct[Nt],ie=null;if(p!==null)ie=p.getViewport(Bt);else{let ce=f.getViewSubImage(d,Bt);ie=ce.viewport,Nt===0&&(t.setRenderTargetTextures(A,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(A))}let Vt=g[Nt];Vt===void 0&&(Vt=new ke,Vt.layers.enable(Nt),Vt.viewport=new ae,g[Nt]=Vt),Vt.matrix.fromArray(Bt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Bt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ie.x,ie.y,ie.width,ie.height),Nt===0&&(y.matrix.copy(Vt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(Vt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let Nt=f.getDepthInformation(ct[0]);Nt&&Nt.isValid&&Nt.texture&&M.init(t,Nt,s.renderState)}}for(let ct=0;ct<E.length;ct++){let ft=b[ct],yt=E[ct];ft!==null&&yt!==void 0&&yt.update(ft,rt,c||o)}Et&&Et(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}let $t=new Bh;$t.setAnimationLoop(It),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}},Oi=new cn,c0=new Yt;function h0(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Oh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,A,E,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),M(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,A,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Pe&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Pe&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let A=t.get(u),E=A.envMap,b=A.envMapRotation;E&&(m.envMap.value=E,Oi.copy(b),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(Oi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,A,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*A,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,A){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Pe&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function M(m,u){let A=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,E){let b=E.program;n.uniformBlockBinding(A,b)}function c(A,E){let b=s[A.id];b===void 0&&(v(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",m));let L=E.program;n.updateUBOMapping(A,L);let R=t.render.frame;r[A.id]!==R&&(d(A),r[A.id]=R)}function h(A){let E=f();A.__bindingPointIndex=E;let b=i.createBuffer(),L=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let E=s[A.id],b=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,I=b.length;R<I;R++){let B=Array.isArray(b[R])?b[R]:[b[R]];for(let g=0,y=B.length;g<y;g++){let S=B[g];if(p(S,R,g,L)===!0){let H=S.__offset,k=Array.isArray(S.value)?S.value:[S.value],Z=0;for(let nt=0;nt<k.length;nt++){let Y=k[nt],at=M(Y);typeof Y=="number"||typeof Y=="boolean"?(S.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,H+Z,S.__data)):Y.isMatrix3?(S.__data[0]=Y.elements[0],S.__data[1]=Y.elements[1],S.__data[2]=Y.elements[2],S.__data[3]=0,S.__data[4]=Y.elements[3],S.__data[5]=Y.elements[4],S.__data[6]=Y.elements[5],S.__data[7]=0,S.__data[8]=Y.elements[6],S.__data[9]=Y.elements[7],S.__data[10]=Y.elements[8],S.__data[11]=0):(Y.toArray(S.__data,Z),Z+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,E,b,L){let R=A.value,I=E+"_"+b;if(L[I]===void 0)return typeof R=="number"||typeof R=="boolean"?L[I]=R:L[I]=R.clone(),!0;{let B=L[I];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return L[I]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function v(A){let E=A.uniforms,b=0,L=16;for(let I=0,B=E.length;I<B;I++){let g=Array.isArray(E[I])?E[I]:[E[I]];for(let y=0,S=g.length;y<S;y++){let H=g[y],k=Array.isArray(H.value)?H.value:[H.value];for(let Z=0,nt=k.length;Z<nt;Z++){let Y=k[Z],at=M(Y),q=b%L,tt=q%at.boundary,ut=q+tt;b+=tt,ut!==0&&L-ut<at.storage&&(b+=L-ut),H.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=at.storage}}}let R=b%L;return R>0&&(b+=L-R),A.__size=b,A.__cache={},this}function M(A){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function m(A){let E=A.target;E.removeEventListener("dispose",m);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var sa=class{constructor(t={}){let{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),M=new Int32Array(4),m=null,u=null,A=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=bi,this.toneMappingExposure=1;let b=this,L=!1,R=0,I=0,B=null,g=-1,y=null,S=new ae,H=new ae,k=null,Z=new kt(0),nt=0,Y=e.width,at=e.height,q=1,tt=null,ut=null,Et=new ae(0,0,Y,at),It=new ae(0,0,Y,at),$t=!1,j=new ar,rt=!1,ct=!1,ft=new Yt,yt=new Yt,Nt=new z,Bt=new ae,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function ce(){return B===null?q:1}let F=n;function Xe(x,N){return e.getContext(x,N)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let N="webgl2";if(F=Xe(N,x),F===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let jt,Qt,Ut,pe,Dt,w,_,V,et,st,Q,Ct,_t,At,Zt,ht,St,Pt,Ft,Rt,te,Ht,fe,U;function xt(){jt=new Am(F),jt.init(),Ht=new r0(F,jt),Qt=new Mm(F,jt,t,Ht),Ut=new n0(F,jt),Qt.reverseDepthBuffer&&d&&Ut.buffers.depth.setReversed(!0),pe=new Im(F),Dt=new Gg,w=new s0(F,jt,Ut,Dt,Qt,Ht,pe),_=new Sm(b),V=new Tm(b),et=new Of(F),fe=new xm(F,et),st=new Rm(F,et,pe,fe),Q=new Lm(F,st,et,pe),Ft=new Pm(F,Qt,w),ht=new bm(Dt),Ct=new Hg(b,_,V,jt,Qt,fe,ht),_t=new h0(b,Dt),At=new Xg,Zt=new Kg(jt),Pt=new _m(b,_,V,Ut,Q,p,l),St=new t0(b,Q,Qt),U=new u0(F,pe,Qt,Ut),Rt=new ym(F,jt,pe),te=new Cm(F,jt,pe),pe.programs=Ct.programs,b.capabilities=Qt,b.extensions=jt,b.properties=Dt,b.renderLists=At,b.shadowMap=St,b.state=Ut,b.info=pe}xt();let J=new vl(b,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=jt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=jt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(x){x!==void 0&&(q=x,this.setSize(Y,at,!1))},this.getSize=function(x){return x.set(Y,at)},this.setSize=function(x,N,G=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=x,at=N,e.width=Math.floor(x*q),e.height=Math.floor(N*q),G===!0&&(e.style.width=x+"px",e.style.height=N+"px"),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(Y*q,at*q).floor()},this.setDrawingBufferSize=function(x,N,G){Y=x,at=N,q=G,e.width=Math.floor(x*G),e.height=Math.floor(N*G),this.setViewport(0,0,x,N)},this.getCurrentViewport=function(x){return x.copy(S)},this.getViewport=function(x){return x.copy(Et)},this.setViewport=function(x,N,G,W){x.isVector4?Et.set(x.x,x.y,x.z,x.w):Et.set(x,N,G,W),Ut.viewport(S.copy(Et).multiplyScalar(q).round())},this.getScissor=function(x){return x.copy(It)},this.setScissor=function(x,N,G,W){x.isVector4?It.set(x.x,x.y,x.z,x.w):It.set(x,N,G,W),Ut.scissor(H.copy(It).multiplyScalar(q).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(x){Ut.setScissorTest($t=x)},this.setOpaqueSort=function(x){tt=x},this.setTransparentSort=function(x){ut=x},this.getClearColor=function(x){return x.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(x=!0,N=!0,G=!0){let W=0;if(x){let D=!1;if(B!==null){let ot=B.texture.format;D=ot===Bl||ot===Ol||ot===Fl}if(D){let ot=B.texture.type,mt=ot===ii||ot===Wi||ot===rr||ot===Es||ot===Dl||ot===Ul,pt=Pt.getClearColor(),Tt=Pt.getClearAlpha(),Ot=pt.r,Gt=pt.g,gt=pt.b;mt?(v[0]=Ot,v[1]=Gt,v[2]=gt,v[3]=Tt,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Ot,M[1]=Gt,M[2]=gt,M[3]=Tt,F.clearBufferiv(F.COLOR,0,M))}else W|=F.COLOR_BUFFER_BIT}N&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),At.dispose(),Zt.dispose(),Dt.dispose(),_.dispose(),V.dispose(),Q.dispose(),fe.dispose(),U.dispose(),Ct.dispose(),J.dispose(),J.removeEventListener("sessionstart",O),J.removeEventListener("sessionend",X),$.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let x=pe.autoReset,N=St.enabled,G=St.autoUpdate,W=St.needsUpdate,D=St.type;xt(),pe.autoReset=x,St.enabled=N,St.autoUpdate=G,St.needsUpdate=W,St.type=D}function bt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function zt(x){let N=x.target;N.removeEventListener("dispose",zt),xe(N)}function xe(x){Re(x),Dt.remove(x)}function Re(x){let N=Dt.get(x).programs;N!==void 0&&(N.forEach(function(G){Ct.releaseProgram(G)}),x.isShaderMaterial&&Ct.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,G,W,D,ot){N===null&&(N=ie);let mt=D.isMesh&&D.matrixWorld.determinant()<0,pt=Ce(x,N,G,W,D);Ut.setMaterial(W,mt);let Tt=G.index,Ot=1;if(W.wireframe===!0){if(Tt=st.getWireframeAttribute(G),Tt===void 0)return;Ot=2}let Gt=G.drawRange,gt=G.attributes.position,Jt=Gt.start*Ot,re=(Gt.start+Gt.count)*Ot;ot!==null&&(Jt=Math.max(Jt,ot.start*Ot),re=Math.min(re,(ot.start+ot.count)*Ot)),Tt!==null?(Jt=Math.max(Jt,0),re=Math.min(re,Tt.count)):gt!=null&&(Jt=Math.max(Jt,0),re=Math.min(re,gt.count));let ve=re-Jt;if(ve<0||ve===1/0)return;fe.setup(D,W,pt,G,Tt);let Je,he=Rt;if(Tt!==null&&(Je=et.get(Tt),he=te,he.setIndex(Je)),D.isMesh)W.wireframe===!0?(Ut.setLineWidth(W.wireframeLinewidth*ce()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(D.isLine){let Lt=W.linewidth;Lt===void 0&&(Lt=1),Ut.setLineWidth(Lt*ce()),D.isLineSegments?he.setMode(F.LINES):D.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else D.isPoints?he.setMode(F.POINTS):D.isSprite&&he.setMode(F.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)he.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))he.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Lt=D._multiDrawStarts,Yn=D._multiDrawCounts,ue=D._multiDrawCount,wn=Tt?et.get(Tt).bytesPerElement:1,es=Dt.get(W).currentProgram.getUniforms();for(let sn=0;sn<ue;sn++)es.setValue(F,"_gl_DrawID",sn),he.render(Lt[sn]/wn,Yn[sn])}else if(D.isInstancedMesh)he.renderInstances(Jt,ve,D.count);else if(G.isInstancedBufferGeometry){let Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Yn=Math.min(G.instanceCount,Lt);he.renderInstances(Jt,ve,Yn)}else he.render(Jt,ve)};function T(x,N,G){x.transparent===!0&&x.side===Qe&&x.forceSinglePass===!1?(x.side=Pe,x.needsUpdate=!0,se(x,N,G),x.side=Si,x.needsUpdate=!0,se(x,N,G),x.side=Qe):se(x,N,G)}this.compile=function(x,N,G=null){G===null&&(G=x),u=Zt.get(G),u.init(N),E.push(u),G.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),x!==G&&x.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(u.pushLight(D),D.castShadow&&u.pushShadow(D))}),u.setupLights();let W=new Set;return x.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ot=D.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let pt=ot[mt];T(pt,G,D),W.add(pt)}else T(ot,G,D),W.add(ot)}),E.pop(),u=null,W},this.compileAsync=function(x,N,G=null){let W=this.compile(x,N,G);return new Promise(D=>{function ot(){if(W.forEach(function(mt){Dt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){D(x);return}setTimeout(ot,10)}jt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let C=null;function P(x){C&&C(x)}function O(){$.stop()}function X(){$.start()}let $=new Bh;$.setAnimationLoop(P),typeof self<"u"&&$.setContext(self),this.setAnimationLoop=function(x){C=x,J.setAnimationLoop(x),x===null?$.stop():$.start()},J.addEventListener("sessionstart",O),J.addEventListener("sessionend",X),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(N),N=J.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,N,B),u=Zt.get(x,E.length),u.init(N),E.push(u),yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(yt),ct=this.localClippingEnabled,rt=ht.init(this.clippingPlanes,ct),m=At.get(x,A.length),m.init(),A.push(m),J.enabled===!0&&J.isPresenting===!0){let ot=b.xr.getDepthSensingMesh();ot!==null&&dt(ot,N,-1/0,b.sortObjects)}dt(x,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(tt,ut),Vt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Vt&&Pt.addToRenderList(m,x),this.info.render.frame++,rt===!0&&ht.beginShadows();let G=u.state.shadowsArray;St.render(G,x,N),rt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,D=m.transmissive;if(u.setupLights(),N.isArrayCamera){let ot=N.cameras;if(D.length>0)for(let mt=0,pt=ot.length;mt<pt;mt++){let Tt=ot[mt];Wt(W,D,x,Tt)}Vt&&Pt.render(x);for(let mt=0,pt=ot.length;mt<pt;mt++){let Tt=ot[mt];lt(m,x,Tt,Tt.viewport)}}else D.length>0&&Wt(W,D,x,N),Vt&&Pt.render(x),lt(m,x,N);B!==null&&(w.updateMultisampleRenderTarget(B),w.updateRenderTargetMipmap(B)),x.isScene===!0&&x.onAfterRender(b,x,N),fe.resetDefaultState(),g=-1,y=null,E.pop(),E.length>0?(u=E[E.length-1],rt===!0&&ht.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function dt(x,N,G,W){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)u.pushLight(x),x.castShadow&&u.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||j.intersectsSprite(x)){W&&Bt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(yt);let mt=Q.update(x),pt=x.material;pt.visible&&m.push(x,mt,pt,G,Bt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||j.intersectsObject(x))){let mt=Q.update(x),pt=x.material;if(W&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Bt.copy(x.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Bt.copy(mt.boundingSphere.center)),Bt.applyMatrix4(x.matrixWorld).applyMatrix4(yt)),Array.isArray(pt)){let Tt=mt.groups;for(let Ot=0,Gt=Tt.length;Ot<Gt;Ot++){let gt=Tt[Ot],Jt=pt[gt.materialIndex];Jt&&Jt.visible&&m.push(x,mt,Jt,G,Bt.z,gt)}}else pt.visible&&m.push(x,mt,pt,G,Bt.z,null)}}let ot=x.children;for(let mt=0,pt=ot.length;mt<pt;mt++)dt(ot[mt],N,G,W)}function lt(x,N,G,W){let D=x.opaque,ot=x.transmissive,mt=x.transparent;u.setupLightsView(G),rt===!0&&ht.setGlobalState(b.clippingPlanes,G),W&&Ut.viewport(S.copy(W)),D.length>0&&ee(D,N,G),ot.length>0&&ee(ot,N,G),mt.length>0&&ee(mt,N,G),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Wt(x,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new si(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?hr:ii,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ot=u.state.transmissionRenderTarget[W.id],mt=W.viewport||S;ot.setSize(mt.z,mt.w);let pt=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(Z),nt=b.getClearAlpha(),nt<1&&b.setClearColor(16777215,.5),b.clear(),Vt&&Pt.render(G);let Tt=b.toneMapping;b.toneMapping=bi;let Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),rt===!0&&ht.setGlobalState(b.clippingPlanes,W),ee(x,G,W),w.updateMultisampleRenderTarget(ot),w.updateRenderTargetMipmap(ot),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let gt=0,Jt=N.length;gt<Jt;gt++){let re=N[gt],ve=re.object,Je=re.geometry,he=re.material,Lt=re.group;if(he.side===Qe&&ve.layers.test(W.layers)){let Yn=he.side;he.side=Pe,he.needsUpdate=!0,Me(ve,G,W,Je,he,Lt),he.side=Yn,he.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(ot),w.updateRenderTargetMipmap(ot))}b.setRenderTarget(pt),b.setClearColor(Z,nt),Ot!==void 0&&(W.viewport=Ot),b.toneMapping=Tt}function ee(x,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let D=0,ot=x.length;D<ot;D++){let mt=x[D],pt=mt.object,Tt=mt.geometry,Ot=W===null?mt.material:W,Gt=mt.group;pt.layers.test(G.layers)&&Me(pt,N,G,Tt,Ot,Gt)}}function Me(x,N,G,W,D,ot){x.onBeforeRender(b,N,G,W,D,ot),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),D.onBeforeRender(b,N,G,W,x,ot),D.transparent===!0&&D.side===Qe&&D.forceSinglePass===!1?(D.side=Pe,D.needsUpdate=!0,b.renderBufferDirect(G,N,W,D,x,ot),D.side=Si,D.needsUpdate=!0,b.renderBufferDirect(G,N,W,D,x,ot),D.side=Qe):b.renderBufferDirect(G,N,W,D,x,ot),x.onAfterRender(b,N,G,W,D,ot)}function se(x,N,G){N.isScene!==!0&&(N=ie);let W=Dt.get(x),D=u.state.lights,ot=u.state.shadowsArray,mt=D.state.version,pt=Ct.getParameters(x,D.state,ot,N,G),Tt=Ct.getProgramCacheKey(pt),Ot=W.programs;W.environment=x.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(x.isMeshStandardMaterial?V:_).get(x.envMap||W.environment),W.envMapRotation=W.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,Ot===void 0&&(x.addEventListener("dispose",zt),Ot=new Map,W.programs=Ot);let Gt=Ot.get(Tt);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===mt)return be(x,pt),Gt}else pt.uniforms=Ct.getUniforms(x),x.onBeforeCompile(pt,b),Gt=Ct.acquireProgram(pt,Tt),Ot.set(Tt,Gt),W.uniforms=pt.uniforms;let gt=W.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(gt.clippingPlanes=ht.uniform),be(x,pt),W.needsLights=nn(x),W.lightsStateVersion=mt,W.needsLights&&(gt.ambientLightColor.value=D.state.ambient,gt.lightProbe.value=D.state.probe,gt.directionalLights.value=D.state.directional,gt.directionalLightShadows.value=D.state.directionalShadow,gt.spotLights.value=D.state.spot,gt.spotLightShadows.value=D.state.spotShadow,gt.rectAreaLights.value=D.state.rectArea,gt.ltc_1.value=D.state.rectAreaLTC1,gt.ltc_2.value=D.state.rectAreaLTC2,gt.pointLights.value=D.state.point,gt.pointLightShadows.value=D.state.pointShadow,gt.hemisphereLights.value=D.state.hemi,gt.directionalShadowMap.value=D.state.directionalShadowMap,gt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,gt.spotShadowMap.value=D.state.spotShadowMap,gt.spotLightMatrix.value=D.state.spotLightMatrix,gt.spotLightMap.value=D.state.spotLightMap,gt.pointShadowMap.value=D.state.pointShadowMap,gt.pointShadowMatrix.value=D.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function ge(x){if(x.uniformsList===null){let N=x.currentProgram.getUniforms();x.uniformsList=Ms.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function be(x,N){let G=Dt.get(x);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Ce(x,N,G,W,D){N.isScene!==!0&&(N=ie),w.resetTextureUnits();let ot=N.fog,mt=W.isMeshStandardMaterial?N.environment:null,pt=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ds,Tt=(W.isMeshStandardMaterial?V:_).get(W.envMap||mt),Ot=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Gt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),gt=!!G.morphAttributes.position,Jt=!!G.morphAttributes.normal,re=!!G.morphAttributes.color,ve=bi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ve=b.toneMapping);let Je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=Je!==void 0?Je.length:0,Lt=Dt.get(W),Yn=u.state.lights;if(rt===!0&&(ct===!0||x!==y)){let gn=x===y&&W.id===g;ht.setState(W,x,gn)}let ue=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Yn.state.version||Lt.outputColorSpace!==pt||D.isBatchedMesh&&Lt.batching===!1||!D.isBatchedMesh&&Lt.batching===!0||D.isBatchedMesh&&Lt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Lt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Lt.instancing===!1||!D.isInstancedMesh&&Lt.instancing===!0||D.isSkinnedMesh&&Lt.skinning===!1||!D.isSkinnedMesh&&Lt.skinning===!0||D.isInstancedMesh&&Lt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Lt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Lt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Lt.instancingMorph===!1&&D.morphTexture!==null||Lt.envMap!==Tt||W.fog===!0&&Lt.fog!==ot||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ht.numPlanes||Lt.numIntersection!==ht.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==Gt||Lt.morphTargets!==gt||Lt.morphNormals!==Jt||Lt.morphColors!==re||Lt.toneMapping!==ve||Lt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Lt.__version=W.version);let wn=Lt.currentProgram;ue===!0&&(wn=se(W,N,D));let es=!1,sn=!1,Xs=!1,_e=wn.getUniforms(),Nn=Lt.uniforms;if(Ut.useProgram(wn.program)&&(es=!0,sn=!0,Xs=!0),W.id!==g&&(g=W.id,sn=!0),es||y!==x){Ut.buffers.depth.getReversed()?(ft.copy(x.projectionMatrix),vf(ft),_f(ft),_e.setValue(F,"projectionMatrix",ft)):_e.setValue(F,"projectionMatrix",x.projectionMatrix),_e.setValue(F,"viewMatrix",x.matrixWorldInverse);let di=_e.map.cameraPosition;di!==void 0&&di.setValue(F,Nt.setFromMatrixPosition(x.matrixWorld)),Qt.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,sn=!0,Xs=!0)}if(D.isSkinnedMesh){_e.setOptional(F,D,"bindMatrix"),_e.setOptional(F,D,"bindMatrixInverse");let gn=D.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),_e.setValue(F,"boneTexture",gn.boneTexture,w))}D.isBatchedMesh&&(_e.setOptional(F,D,"batchingTexture"),_e.setValue(F,"batchingTexture",D._matricesTexture,w),_e.setOptional(F,D,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",D._indirectTexture,w),_e.setOptional(F,D,"batchingColorTexture"),D._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",D._colorsTexture,w));let qs=G.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Ft.update(D,G,wn),(sn||Lt.receiveShadow!==D.receiveShadow)&&(Lt.receiveShadow=D.receiveShadow,_e.setValue(F,"receiveShadow",D.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Nn.envMap.value=Tt,Nn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Nn.envMapIntensity.value=N.environmentIntensity),sn&&(_e.setValue(F,"toneMappingExposure",b.toneMappingExposure),Lt.needsLights&&qe(Nn,Xs),ot&&W.fog===!0&&_t.refreshFogUniforms(Nn,ot),_t.refreshMaterialUniforms(Nn,W,q,at,u.state.transmissionRenderTarget[x.id]),Ms.upload(F,ge(Lt),Nn,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ms.upload(F,ge(Lt),Nn,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(F,"center",D.center),_e.setValue(F,"modelViewMatrix",D.modelViewMatrix),_e.setValue(F,"normalMatrix",D.normalMatrix),_e.setValue(F,"modelMatrix",D.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let gn=W.uniformsGroups;for(let di=0,pi=gn.length;di<pi;di++){let lc=gn[di];U.update(lc,wn),U.bind(lc,wn)}}return wn}function qe(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function nn(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(x,N,G){Dt.get(x.texture).__webglTexture=N,Dt.get(x.depthTexture).__webglTexture=G;let W=Dt.get(x);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,N){let G=Dt.get(x);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,G=0){B=x,R=N,I=G;let W=!0,D=null,ot=!1,mt=!1;if(x){let Tt=Dt.get(x);if(Tt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Tt.__webglFramebuffer===void 0)w.setupRenderTarget(x);else if(Tt.__hasExternalTextures)w.rebindTextures(x,Dt.get(x.texture).__webglTexture,Dt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let gt=x.depthTexture;if(Tt.__boundDepthTexture!==gt){if(gt!==null&&Dt.has(gt)&&(x.width!==gt.image.width||x.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(x)}}let Ot=x.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let Gt=Dt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?D=Gt[N][G]:D=Gt[N],ot=!0):x.samples>0&&w.useMultisampledRTT(x)===!1?D=Dt.get(x).__webglMultisampledFramebuffer:Array.isArray(Gt)?D=Gt[G]:D=Gt,S.copy(x.viewport),H.copy(x.scissor),k=x.scissorTest}else S.copy(Et).multiplyScalar(q).floor(),H.copy(It).multiplyScalar(q).floor(),k=$t;if(Ut.bindFramebuffer(F.FRAMEBUFFER,D)&&W&&Ut.drawBuffers(x,D),Ut.viewport(S),Ut.scissor(H),Ut.setScissorTest(k),ot){let Tt=Dt.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,G)}else if(mt){let Tt=Dt.get(x.texture),Ot=N||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.__webglTexture,G||0,Ot)}g=-1},this.readRenderTargetPixels=function(x,N,G,W,D,ot,mt){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Dt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&mt!==void 0&&(pt=pt[mt]),pt){Ut.bindFramebuffer(F.FRAMEBUFFER,pt);try{let Tt=x.texture,Ot=Tt.format,Gt=Tt.type;if(!Qt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-W&&G>=0&&G<=x.height-D&&F.readPixels(N,G,W,D,Ht.convert(Ot),Ht.convert(Gt),ot)}finally{let Tt=B!==null?Dt.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(x,N,G,W,D,ot,mt){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Dt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&mt!==void 0&&(pt=pt[mt]),pt){let Tt=x.texture,Ot=Tt.format,Gt=Tt.type;if(!Qt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=x.width-W&&G>=0&&G<=x.height-D){Ut.bindFramebuffer(F.FRAMEBUFFER,pt);let gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,ot.byteLength,F.STREAM_READ),F.readPixels(N,G,W,D,Ht.convert(Ot),Ht.convert(Gt),0);let Jt=B!==null?Dt.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,Jt);let re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gf(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ot),F.deleteBuffer(gt),F.deleteSync(re),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,N=null,G=0){x.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,x=arguments[1]);let W=Math.pow(2,-G),D=Math.floor(x.image.width*W),ot=Math.floor(x.image.height*W),mt=N!==null?N.x:0,pt=N!==null?N.y:0;w.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,mt,pt,D,ot),Ut.unbindTexture()},this.copyTextureToTexture=function(x,N,G=null,W=null,D=0){x.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,x=arguments[1],N=arguments[2],D=arguments[3]||0,G=null);let ot,mt,pt,Tt,Ot,Gt,gt,Jt,re,ve=x.isCompressedTexture?x.mipmaps[D]:x.image;G!==null?(ot=G.max.x-G.min.x,mt=G.max.y-G.min.y,pt=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,Ot=G.min.y,Gt=G.isBox3?G.min.z:0):(ot=ve.width,mt=ve.height,pt=ve.depth||1,Tt=0,Ot=0,Gt=0),W!==null?(gt=W.x,Jt=W.y,re=W.z):(gt=0,Jt=0,re=0);let Je=Ht.convert(N.format),he=Ht.convert(N.type),Lt;N.isData3DTexture?(w.setTexture3D(N,0),Lt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Lt=F.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Yn=F.getParameter(F.UNPACK_ROW_LENGTH),ue=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wn=F.getParameter(F.UNPACK_SKIP_PIXELS),es=F.getParameter(F.UNPACK_SKIP_ROWS),sn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gt);let Xs=x.isDataArrayTexture||x.isData3DTexture,_e=N.isDataArrayTexture||N.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let Nn=Dt.get(x),qs=Dt.get(N),gn=Dt.get(Nn.__renderTarget),di=Dt.get(qs.__renderTarget);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let pi=0;pi<pt;pi++)Xs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(x).__webglTexture,D,Gt+pi),x.isDepthTexture?(_e&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,D,re+pi),F.blitFramebuffer(Tt,Ot,ot,mt,gt,Jt,ot,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):_e?F.copyTexSubImage3D(Lt,D,gt,Jt,re+pi,Tt,Ot,ot,mt):F.copyTexSubImage2D(Lt,D,gt,Jt,re+pi,Tt,Ot,ot,mt);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _e?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Lt,D,gt,Jt,re,ot,mt,pt,Je,he,ve.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,D,gt,Jt,re,ot,mt,pt,Je,ve.data):F.texSubImage3D(Lt,D,gt,Jt,re,ot,mt,pt,Je,he,ve):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,D,gt,Jt,ot,mt,Je,he,ve.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,D,gt,Jt,ve.width,ve.height,Je,ve.data):F.texSubImage2D(F.TEXTURE_2D,D,gt,Jt,ot,mt,Je,he,ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Yn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wn),F.pixelStorei(F.UNPACK_SKIP_ROWS,es),F.pixelStorei(F.UNPACK_SKIP_IMAGES,sn),D===0&&N.generateMipmaps&&F.generateMipmap(Lt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(x,N,G=null,W=null,D=0){return x.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,x=arguments[2],N=arguments[3],D=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,N,G,W,D)},this.initRenderTarget=function(x){Dt.get(x).__webglFramebuffer===void 0&&w.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?w.setTextureCube(x,0):x.isData3DTexture?w.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?w.setTexture2DArray(x,0):w.setTexture2D(x,0),Ut.unbindTexture()},this.resetState=function(){R=0,I=0,B=null,Ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hh=new z,uh=new ae,fh=new ae,f0=new z,dh=new Yt,Or=new z,uo=new ri,ph=new Yt,fo=new $r,aa=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingBox.expandByPoint(Or)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Or),this.boundingSphere.expandByPoint(Or)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(s),t.ray.intersectsSphere(uo)!==!1&&(ph.copy(s).invert(),fo.copy(t.ray).applyMatrix4(ph),!(this.boundingBox!==null&&fo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;uh.fromBufferAttribute(s.attributes.skinIndex,t),fh.fromBufferAttribute(s.attributes.skinWeight,t),hh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=fh.getComponent(r);if(o!==0){let a=uh.getComponent(r);dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(f0.copy(hh).applyMatrix4(dh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},or=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},oa=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mh=new Yt,d0=new Yt,la=class i{constructor(t=[],e=[]){this.uuid=Us(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:d0;mh.multiplyMatrices(a,e[r]),mh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new oa(e,t,t,_n,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new or),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ca=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Yt,gh=new Yt,Br=[],vh=new zn,p0=new Yt,js=new Kt,Qs=new ri,Ps=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),vh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),gh.multiplyMatrices(n,gs),js.matrixWorld=gh,js.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Nl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ha=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ua=class i extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,d=new z,p=[],v=[],M=[],m=[];for(let u=0;u<=n;u++){let A=[],E=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){let R=L/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+E*a),f.y=t*Math.cos(o+E*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+E*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(R+b,1-E),A.push(c++)}h.push(A)}for(let u=0;u<n;u++)for(let A=0;A<e;A++){let E=h[u][A+1],b=h[u][A],L=h[u+1][A],R=h[u+1][A+1];(u!==0||o>0)&&p.push(E,b,R),(u!==n-1||l<Math.PI)&&p.push(b,L,R)}this.setIndex(p),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(M,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mc:r=t,a=2*e-n;break;case gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:o=t,l=2*n-e;break;case gc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),M=v*v,m=M*v,u=-d*m+2*d*M-d*v,A=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*v+1,E=(-1-p)*m+(1.5+p)*M+.5*v,b=p*m-p*M;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+A*o[c+L]+E*o[l+L]+b*o[f+L];return r}},xl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},yl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let v=0;v!==n;++v){let M=e[f+v];if(M!==e[d+v]||M!==e[p+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=tl;var qi=class extends In{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Xr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends In{};Ml.prototype.ValueTypeName="color";var bl=class extends In{};bl.prototype.ValueTypeName="number";var Sl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends In{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends In{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Xr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends In{};wl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},g0=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},po=new Yt,_h=new z,xh=new z,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yh=new Yt,tr=new z,mo=new z,Al=class extends pa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),yh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh)}},ma=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends pa{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",v0=new RegExp("["+kl+"]","g"),Vl="[^"+kl+"]",_0="[^"+kl.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",Vl),y0=/(WCOD+)?/.source.replace("WCOD",_0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),S0=new RegExp("^"+x0+y0+M0+b0+"$"),w0=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Cl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xa=class extends Is{constructor(){super();let t=new Cn;t.deleteAttribute("uv");let e=new He({side:Pe}),n=new He,s=new ma(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Kt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Kt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Kt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Kt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Kt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Kt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new Kt(t,Fs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Kt(t,Fs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let v=new Kt(t,Fs(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let M=new Kt(t,Fs(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);let m=new Kt(t,Fs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Kt(t,Fs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fs(i){let t=new Ei;return t.color.setScalar(i),t}var un=Uint8Array,Os=Uint16Array,E0=Int32Array,Gh=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wh=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),T0=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xh=function(i,t){for(var e=new Os(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new E0(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},qh=Xh(Gh,2),Yh=qh.b,A0=qh.r;Yh[28]=258,A0[258]=28;var Zh=Xh(Wh,0),R0=Zh.b,xv=Zh.r,Xl=new Os(32768);for(le=0;le<32768;++le)ai=(le&43690)>>1|(le&21845)<<1,ai=(ai&52428)>>2|(ai&13107)<<2,ai=(ai&61680)>>4|(ai&3855)<<4,Xl[le]=((ai&65280)>>8|(ai&255)<<8)>>1;var ai,le,ur=(function(i,t,e){for(var n=i.length,s=0,r=new Os(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Os(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Os(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=o[i[s]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)a[Xl[f]>>l]=c}else for(a=new Os(n),s=0;s<n;++s)i[s]&&(a[s]=Xl[o[i[s]-1]++]>>15-i[s]);return a}),fr=new un(288);for(le=0;le<144;++le)fr[le]=8;var le;for(le=144;le<256;++le)fr[le]=9;var le;for(le=256;le<280;++le)fr[le]=7;var le;for(le=280;le<288;++le)fr[le]=8;var le,Jh=new un(32);for(le=0;le<32;++le)Jh[le]=5;var le;var C0=ur(fr,9,1);var I0=ur(Jh,5,1),Gl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Pn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Wl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},P0=function(i){return(i+7)/8|0},L0=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))};var D0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ln=function(i,t,e){var n=new Error(t||D0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ln),!e)throw n;return n},U0=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,f=t.p||0,d=t.b||0,p=t.l,v=t.d,M=t.m,m=t.n;if(!s||h&&!p)return a?new un(0):e.subarray(0,t.b||0);a&&(e=new un(s*3));var u=function(ie){var Vt=e.length;if(ie>Vt){var ce=new un(Math.max(Vt*2,ie));ce.set(e),e=ce}};do{if(!p){h=Pn(i,f,1);var A=Pn(i,f+1,3);if(f+=3,A)if(A==1)p=C0,v=I0,M=9,m=5;else if(A==2){var R=Pn(i,f,31)+257,I=Pn(i,f+10,15)+4,B=R+Pn(i,f+5,31)+1;f+=14;for(var g=new un(B),y=new un(19),S=0;S<I;++S)y[T0[S]]=Pn(i,f+S*3,7);f+=I*3;for(var H=Gl(y),k=(1<<H)-1,Z=ur(y,H,1),S=0;S<B;){var nt=Z[Pn(i,f,k)];f+=nt&15;var E=nt>>4;if(E<16)g[S++]=E;else{var Y=0,at=0;for(E==16?(at=3+Pn(i,f,3),f+=2,Y=g[S-1]):E==17?(at=3+Pn(i,f,7),f+=3):E==18&&(at=11+Pn(i,f,127),f+=7);at--;)g[S++]=Y}}var q=g.subarray(0,R),tt=g.subarray(R);M=Gl(q),m=Gl(tt),p=ur(q,M,1),v=ur(tt,m,1)}else Ln(1);else{var E=P0(f)+4,b=i[E-4]|i[E-3]<<8,L=E+b;if(L>s){l&&Ln(0);break}c&&u(d+b),e.set(i.subarray(E,Math.min(L,E+e.length-d)),d),t.b=d+=b,t.p=f=L*8,t.f=h;continue}if(f>o){l&&Ln(0);break}}c&&u(d+131072);for(var ut=(1<<M)-1,Et=(1<<m)-1,It=f;;It=f){var Y=p[Wl(i,f)&ut],$t=Y>>4;if(f+=Y&15,f>o){l&&Ln(0);break}if(Y||Ln(2),$t<256)e[d++]=$t;else if($t==256){It=f,p=null;break}else{var j=$t-254;if($t>264){var S=$t-257,rt=Gh[S];j=Pn(i,f,(1<<rt)-1)+Yh[S],f+=rt}var ct=v[Wl(i,f)&Et],ft=ct>>4;ct||Ln(3),f+=ct&15;var tt=R0[ft];if(ft>3){var rt=Wh[ft];tt+=Wl(i,f)&(1<<rt)-1,f+=rt}if(f>o){l&&Ln(0);break}c&&u(d+131072);var yt=d+j;if(d<tt){var Nt=r-tt,Bt=Math.min(tt,yt);for(Nt+d<0&&Ln(3);d<Bt;++d)e[d]=n[Nt+d]}for(;d<yt;++d)e[d]=e[d-tt]}}t.l=p,t.p=It,t.b=d,t.f=h,p&&(h=1,t.m=M,t.d=v,t.n=m)}while(!h&&(c||d<e.length));return d!=e.length&&a?L0(e,0,d):e.subarray(0,d)};var N0=new un(0);var F0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Ln(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},O0=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function $h(i,t){var e=F0(i),n=i.length-e-8,s=O0(i);return(n<0||s>n*1032)&&Ln(6,"invalid gzip data"),U0(i.subarray(e,-8),{i:2},t&&t.out||new un(s),t&&t.dictionary)}var B0=typeof TextDecoder<"u"&&new TextDecoder,z0=0;try{B0.decode(N0,{stream:!0}),z0=1}catch{}var bv={skin:{value:new kt("#ffffff")},bag:{value:new kt("#ffffff")}};function Bs(i={}){let t={tSkin:{value:new kt(1,1,1)},tBag:{value:new kt(1,1,1)}},e=new He({roughness:1,metalness:1,...i});return e.userData.U=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 col; attribute vec4 mt; varying vec4 vC; varying vec4 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=col; vM=mt;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec4 vM; uniform vec3 tSkin; uniform vec3 tBag;`).replace("#include <color_fragment>","vec3 c0=pow(vC.rgb,vec3(2.15)); float tg=vM.x*255./40.; if(tg>.5&&tg<1.5) c0*=tSkin; else if(tg>1.5&&tg<2.5) c0*=tBag; diffuseColor.rgb*=c0;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vC.a,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=c0*vM.y*4.;").replace("#include <aomap_fragment>","float ao=mix(.38,1.,vM.w); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao; reflectedLight.directDiffuse*=mix(.55,1.,vM.w);")},e}async function ya(i){let t=await fetch(i);if(!t.ok)throw new Error(i);return k0($h(new Uint8Array(await t.arrayBuffer())))}function k0(i){let t=new DataView(i.buffer,i.byteOffset),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={x:n.x,g:{}};for(let[o,a,l,c]of n.g){let h=n.x.H?3:0,f=18+h,d=i.subarray(s,s+a*f);s+=a*f;let p=new Float32Array(a*3),v=new Float32Array(a*3),M=new Uint8Array(a*4),m=new Uint8Array(a*4),u=h&&new Uint8Array(a*4),A=h&&new Float32Array(a*4);for(let L=0;L<a;L++){for(let R=0;R<3;R++){p[L*3+R]=n.lo[R]+n.s[R]*(d[a*(R*2)+L]+d[a*(R*2+1)+L]*256);let I=d[a*(6+R)+L];v[L*3+R]=(I>127?I-256:I)/127}for(let R=0;R<4;R++)M[L*4+R]=d[a*(10+R)+L],m[L*4+R]=d[a*(14+R)+L];if(h){u[L*4]=d[a*18+L],u[L*4+1]=d[a*19+L];let R=d[a*20+L]/255;A[L*4]=1-R,A[L*4+1]=R}}let E=c?new Uint32Array(i.slice(s,s+l*4).buffer):new Uint16Array(i.slice(s,s+l*2).buffer);s+=l*(c?4:2);let b=new hn;b.setAttribute("position",new Se(p,3)),b.setAttribute("normal",new Se(v,3)),b.setAttribute("col",new Se(M,4,!0)),b.setAttribute("mt",new Se(m,4,!0)),h&&(b.setAttribute("skinIndex",new Se(u,4)),b.setAttribute("skinWeight",new Se(A,4))),b.setIndex(new Se(E,1)),r.g[o]=b}return r}var Kh=new cn,jh=new Ze,kn=z,dr=class{constructor(t,e,n){let s=t.x,r=[],o=(d,p)=>{let v=new or;d>=0?(r[d].add(v),v.position.copy(p).sub(r[d].userData.w)):v.position.copy(p),v.userData.w=p.clone(),r.push(v)},a=Math.sin(s.AB),l=Math.cos(s.AB),c=d=>new kn(d*s.sh[0],s.H+s.sh[1],-.004),h=d=>c(d).add(new kn(d*a*s.el,-l*s.el,0));o(-1,new kn(0,s.H,0)),o(0,new kn(0,s.H,0)),o(1,new kn(0,s.H+.53,0));for(let d of[1,-1])o(0,new kn(d*.07,s.H,0)),o(r.length-1,new kn(d*.07,s.KN,0)),o(r.length-1,new kn(d*.07,s.AN,0));for(let d of[1,-1])o(1,c(d)),o(r.length-1,h(d));this.B=r,this.x=s,this.root=new on,this.mat=n;let f=new la(r);this.meshes={},this.root.add(r[0]),r[0].updateMatrixWorld(!0),f.calculateInverses(),this.sk=f;for(let d of e){let p=new aa(t.g[d],n);p.bind(f,new Yt),p.frustumCulled=!1,p.castShadow=!0,p.receiveShadow=!0,this.root.add(p),this.meshes[d]=p}this.P={},this.T={hL:0,kL:0,hR:0,kR:0,aL:0,eL:.18,aR:0,eR:.18,bL:.14,bR:.14,iL:0,iR:0,ln:0,tw:0,hx:0,hy:0,hz:0,bob:0},Object.assign(this.P,this.T),this.apply()}apply(){let t=this.P,e=this.B,n=this.x;e[0].position.y=n.H+t.bob,e[1].rotation.set(t.ln,t.tw,0),e[2].rotation.set(t.hx,t.hy,t.hz),e[3].rotation.x=-t.hL,e[4].rotation.x=t.kL,e[5].rotation.x=(t.hL-t.kL)*.5,e[6].rotation.x=-t.hR,e[7].rotation.x=t.kR,e[8].rotation.x=(t.hR-t.kR)*.5;for(let[s,r,o,a,l,c]of[[9,1,t.aL,t.bL,t.eL,t.iL],[11,-1,t.aR,t.bR,t.eR,t.iR]]){Kh.set(-o,0,r*a,"XZY"),jh.setFromEuler(new cn(0,0,-r*n.AB)),e[s].quaternion.setFromEuler(Kh).multiply(jh);let h=new kn(-Math.cos(n.AB),-r*Math.sin(n.AB),0);e[s+1].quaternion.setFromAxisAngle(h,l),c&&e[s+1].quaternion.premultiply(new Ze().setFromAxisAngle(new kn(r*Math.sin(n.AB),-Math.cos(n.AB),0),c))}}walk(t,e=1){let n=Math.sin(t),s=Math.cos(t),r=this.T;r.hL=(.5*n+.04)*e,r.hR=(-.5*n+.04)*e,r.kL=(.08+.85*Math.pow(Math.max(0,s),1.6))*e,r.kR=(.08+.85*Math.pow(Math.max(0,-s),1.6))*e,r.aL=-.45*n*e,r.aR=.45*n*e,r.eL=.32,r.eR=.32,r.bL=r.bR=.12,r.iL=r.iR=0,r.ln=.05*e,r.tw=.1*n*e,r.bob=-.028*e+.024*Math.abs(s)*e,r.hx=r.hz=0,r.hy=-.06*n*e,Object.assign(this.P,r),this.apply()}ease(t){for(let e in this.T)this.P[e]+=(this.T[e]-this.P[e])*t;this.apply()}},Vn={calm:{aL:-.03,eL:.18,aR:.02,eR:.22,bL:.14,bR:.14,hx:0,hy:0,hz:0,ln:0},happy:{aL:1,eL:1.6,aR:2.6,eR:.45,bL:.45,bR:.55,hx:-.06,hz:.06,ln:-.05},think:{aL:.4,eL:1.35,aR:.85,eR:2.05,bL:.05,bR:-.05,iL:.5,iR:-.35,hx:-.02,hz:-.12,ln:.02},sure:{aL:.02,eL:.5,aR:.85,eR:1.9,bL:.35,bR:.32,hx:.05,hz:0,ln:-.03},shock:{aL:.75,eL:1.65,aR:.8,eR:1.7,bL:.5,bR:.5,hx:-.08,hz:0,ln:-.12},sad:{aL:.06,eL:.12,aR:.06,eR:.12,bL:.08,bR:.08,hx:.16,hz:.05,ln:.09},ask:{aL:.35,eL:1.2,aR:.55,eR:1.25,bL:.25,bR:.35,hx:.03,hz:.04,ln:.03}};for(let i in Vn)Vn[i]={hL:0,kL:.02,hR:0,kR:.02,iL:0,iR:0,tw:0,hy:0,bob:0,...Vn[i]};var zs=z;var Ti=4.8,ba=30,Sa=5,yn=i=>Sa+i*Ti,Ma=[],Ne=Sa+ba*Ti+16;{let i=0,t=0,e=.25;for(let n=-14;n<=Ne+14;n+=e){let s=.42*Math.sin(n/13)+.22*Math.sin(n/6.1+1);Ma.push([n,i,t,s]),i+=Math.sin(s)*e,t-=Math.cos(s)*e}}function dn(i,t=0){let e=Math.min(Ma.length-1.001,Math.max(0,(i+14)/.25)),n=e|0,s=e-n,r=Ma[n],o=Ma[n+1],a=r[1]+(o[1]-r[1])*s,l=r[2]+(o[2]-r[2])*s,c=r[3]+(o[3]-r[3])*s;return{x:a+Math.cos(c)*t,z:l+Math.sin(c)*t,a:c,p:new zs(a+Math.cos(c)*t,0,l+Math.sin(c)*t),d:new zs(Math.sin(c),0,-Math.cos(c)),r:new zs(Math.cos(c),0,Math.sin(c))}}var Ai=i=>Math.atan2(i.x,i.z),V0=i=>Math.min(4,Math.max(0,Math.floor((i-Sa+Ti*.6)/(Ti*6))));function ql(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ha(s);return r.colorSpace=Ke,r.wrapS=r.wrapT=sr,r.anisotropy=4,r}var fn=(i=>()=>(i=i*16807%2147483647)/2147483647)(77),H0=()=>ql(512,512,(i,t,e)=>{i.fillStyle="#a08c74",i.fillRect(0,0,t,e);let n=["#d8c3a6","#cfb798","#e0cdb2","#c8af90","#d3bb9c"],s=8,r=t/s;for(let o=0;o<s*2;o++)for(let a=-1;a<s;a++){let l=a*r+o%2*r/2,c=o*r/2;i.fillStyle=n[fn()*5|0],i.beginPath(),i.roundRect(l+2,c+2,r-4,r/2-4,4),i.fill(),i.fillStyle="#ffffff22",i.fillRect(l+4,c+3,r-10,2)}}),G0=()=>ql(256,256,(i,t,e)=>{i.fillStyle="#86ae5a",i.fillRect(0,0,t,e);for(let n=0;n<900;n++)i.fillStyle=["#7ba34e","#90b863","#739a48","#9cc270"][fn()*4|0],i.globalAlpha=.55,i.beginPath(),i.ellipse(fn()*t,fn()*e,2+fn()*7,1+fn()*3,fn()*3,0,7),i.fill()});function oi(i,t,e,n,s=-13,r=Ne+12,o=.8,a=3,l=3,c){let h=[],f=[],d=[],p=[],v=0;for(let u=s;u<=r;u+=o){let A=dn(u,i),E=dn(u,t);if(h.push(A.x,e+(c?c(u,0):0),A.z,E.x,e+(c?c(u,1):0),E.z),f.push(i/l,u/a,t/l,u/a),p.push(0,1,0,0,1,0),v){let b=v*2;d.push(b-2,b-1,b,b-1,b+1,b)}v++}let M=new hn;M.setAttribute("position",new Ue(h,3)),M.setAttribute("uv",new Ue(f,2)),M.setAttribute("normal",new Ue(p,3)),M.setIndex(d);let m=new Kt(M,n);return m.receiveShadow=!0,m}function Qh(i){let t=new Cn(.16,.13,.94),e=new Ps(t,new He({roughness:.8}),220),n=new Yt,s=new Ze,r=new kt,o=0;for(let a=-12;a<Ne+10&&o<220;a+=.96){let l=dn(a,i);s.setFromAxisAngle(new zs(0,1,0),-l.a),n.compose(new zs(l.x,.045,l.z),s,new zs(1,1,1)),e.setMatrixAt(o,n),e.setColorAt(o,r.set(o%2?"#f3eee2":"#d5574a")),o++}return e.count=o,e.receiveShadow=!0,e.frustumCulled=!1,e}async function tu(i,t,e){let n=new on;i.add(n);let s=G0(),r=H0();s.repeat.set(1,1);let o=new He({map:s,roughness:1}),a=new He({map:r,roughness:.9});n.add(oi(-40,40,-.03,o,-13,Ne+12,2,4,4));let l=new Kt(new Rs(400,400),new He({color:"#86ae5a",roughness:1}));l.rotation.x=-Math.PI/2,l.position.set(0,-.08,-70),n.add(l),n.add(oi(-1.55,1.55,0,a,-13,Ne+12,.6,2.2,2.2),Qh(-1.62),Qh(1.62));let c=Ti*6,h=g=>Sa-Ti*.6+c*g,f=a.clone();f.color.set("#e9dcc8"),n.add(oi(-3.4,-1.7,-.006,f,-13,h(1)+1,.8,2.2,2.2),oi(1.7,8,-.006,f,-13,h(1)-2,.8,2.2,2.2),oi(-9,-1.7,-.006,f,h(4)+2,Ne+12,.8,2.2,2.2),oi(1.7,9,-.006,f,h(4)+3,Ne+12,.8,2.2,2.2),oi(-9,9,-.009,f,Ne-13,Ne+12,.8,2.2,2.2));let d=new He({color:"#4fa3b8",roughness:.12,metalness:.15,transparent:!0,opacity:.93}),p=ql(256,256,(g,y,S)=>{g.fillStyle="#808080",g.fillRect(0,0,y,S);for(let H=0;H<260;H++){g.strokeStyle=fn()>.5?"#a5a5a5":"#5c5c5c",g.lineWidth=1+fn()*2,g.beginPath();let k=fn()*y,Z=fn()*S;g.moveTo(k,Z),g.quadraticCurveTo(k+14,Z+3-fn()*6,k+28+fn()*20,Z),g.stroke()}});p.colorSpace=On,d.bumpMap=p,d.bumpScale=1.2;let v=oi(5.6,34,.012,d,h(3)-5,h(4)+1,.8,5,5);n.add(v);let M=new He({color:"#cbbfa8",roughness:.9});n.add(oi(5.2,5.7,.03,M,h(3)-5,h(4)+1,.8));for(let[g,y,S,H]of[[62,11,"#a9c4d8",46],[48,6.5,"#9cc0a4",52]]){let k=[],Z=[];for(let at of[-1,1]){let q=k.length/3;for(let tt=0;tt<=H;tt++){let ut=40-tt*(260/H),Et=y*(.45+.3*Math.sin(tt*.9+at*2+g)+.25*Math.sin(tt*.37+g*2));if(k.push(at*g,-1,ut,at*(g+6),Math.max(1,Et),ut),tt<H){let It=q+tt*2;at<0?Z.push(It,It+2,It+1,It+1,It+2,It+3):Z.push(It,It+1,It+2,It+1,It+3,It+2)}}}{let at=k.length/3;for(let q=0;q<=H;q++){let tt=-70+q*(140/H),ut=y*(.6+.3*Math.sin(q*.8+g)+.25*Math.sin(q*.33));if(k.push(tt,-1,-Ne-g+20,tt,Math.max(1.5,ut),-Ne-g+14),q<H){let Et=at+q*2;Z.push(Et,Et+2,Et+1,Et+1,Et+2,Et+3)}}}let nt=new hn;nt.setAttribute("position",new Ue(k,3)),nt.setIndex(Z),nt.computeVertexNormals();let Y=new Kt(nt,new Ei({color:S,side:Qe,fog:!1}));Y.frustumCulled=!1,n.add(Y)}let m=new Kt(new ua(150,24,14),new xn({side:Pe,depthWrite:!1,fog:!1,uniforms:{t:{value:0}},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ float y=max(d.y,0.); vec3 c=mix(vec3(1.,.93,.80),vec3(.55,.80,.96),smoothstep(0.,.22,y)); c=mix(c,vec3(.25,.58,.90),smoothstep(.2,.8,y)); vec2 p=d.xz/(y+.22)*1.3+vec2(t*.01,0.); float f=n(p)*.5+n(p*2.1)*.28+n(p*4.3)*.14+n(p*8.7)*.08; c=mix(c,vec3(1.,.985,.96),smoothstep(.50,.72,f)*smoothstep(.02,.2,y)*.92); gl_FragColor=vec4(pow(c,vec3(1.)),1.); }`}));m.renderOrder=-1,i.add(m);let u=Bs({side:Qe}),A=["shopA","shopB","shopC","shopD","shopE","tree","tree2","cart","palm","pot","lamp","pole","flag","stall","fence","wallT","school","temple","chedi","hall","boat","board"],E={};await Promise.all(A.map(async g=>{E[g]=(await ya("m/s_"+g+".bin")).g.m,e&&e()}));let b=[],L=(g,y,S,H=1,k=0,Z={})=>{let nt=dn(y,S),Y=new Kt(E[g],u);return Y.position.set(nt.x,Z.y||0,nt.z),Y.rotation.y=-nt.a+(S<0?Math.PI/2:-Math.PI/2)+k,Y.scale.setScalar(H),Y.castShadow=!Z.ns,Y.receiveShadow=!0,n.add(Y),b.push(Y),Y.userData.r=Z.far||46,Y},R=g=>yn(g*6+5)+1.9,I=(g,y)=>[0,1,2,3,4].every(S=>Math.abs(g-R(S)-.2)>y),B=(g,y=1.5)=>{for(let S=0;S<ba;S++)if(S%6<5&&Math.abs(g-yn(S)-.1)<y)return!1;return!0};{let g=["shopA","shopB","shopC","shopE","shopD","shopB"],y=0;for(let S=-10;S<h(1)-1;S+=3.15)I(S,2.6)&&L(g[y++%6],S,-3.5,1.6);for(let S=-8,H=0;S<h(1)-2;S+=3.3,H++)L(["stall","shopD","stall","shopC"][H%4],S,H%2?10.5:8.2,H%2?1.6:1.25);for(let S=-7;S<h(1);S+=4.8)L("tree2",S,5.9,1.15,S);for(let S=0;S<6;S+=2)L("pot",yn(S)+2.4,-2.2,1.1);L("cart",yn(1)+2.35,-2.75,1.15,.2)}{for(let g=h(1)+.4;g<h(2)-2;g+=3.12)I(g,2.3)&&L("fence",g,-2.7,1.3);L("school",h(1)+8,-8.2,1.5,0,{far:60}),L("school",h(1)+20,-8.6,1.5,0,{far:60}),L("flag",h(1)+14,-5.4,1.35);for(let g=h(1)+2;g<h(2)-1;g+=4.6)L(g%2>1?"tree":"tree2",g,-4.9,1.15,g);for(let g=h(1)+1;g<h(2);g+=5.2)L("tree",g,7.2,1.35,g);L("board",yn(8)+2.4,-2.1,1);for(let g=h(1)+4;g<h(2);g+=6.3)L("shopB",g,11.5,1.6)}{for(let g=h(2)+.6;g<h(3)-1.5;g+=2.9)I(g,2.3)&&L("wallT",g,-2.8,1.2);L("temple",h(2)+8,-7.6,1.75,0,{far:60}),L("chedi",h(2)+16.5,-7.2,1.8,0,{far:60}),L("temple",h(2)+24,-8.4,1.35,0,{far:60});for(let g=h(2)+2;g<h(3)-1;g+=5.1)L("tree",g,-5,1.2,g*2);for(let g=h(2)+1;g<h(3);g+=3.7)L(g%3>1.4?"palm":"tree2",g,6.6+g%2,1.35,g)}{let g=["shopE","shopA"],y=0;for(let S=h(3)+1.5;S<h(4)-1.5;S+=4.3)I(S,2.8)&&L(g[y++%2],S,-3.9,1.6),L("palm",S+2.1,-5.2,1.5,S);for(let S=h(3);S<h(4)-1;S+=4.8)B(S+2.4,1.3)&&L("lamp",S+2.4,-2.1,1.35);[2,9,15,22].forEach((S,H)=>{let k=L("boat",h(3)+S,8.2+H%2*2.6,1.7,1.2+H*.4,{y:.06});k.userData.bob=H});for(let S=h(3)-3;S<h(4);S+=3.6)L(S%2>1?"tree":"palm",S,30,2.2,S,{far:70,ns:1})}{for(let S=h(4)+2.4;S<Ne-9;S+=4.8)I(S,2.2)&&L("tree",S,-3.6,1.2,S),B(S,1.2)&&L("lamp",S,-2.2,1.35),L("pot",S+1.4,-2.3,1.2);for(let S=h(4)+3;S<Ne-8;S+=3.9)L(["shopB","shopD","shopC"][(S|0)%3],S,9.2,1.6);for(let S=h(4)+3;S<Ne-10;S+=3.9)I(S,2)&&L(["shopD","shopB","shopA"][(S|0)%3],S,-6.4,1.6);let g=dn(Ne-3.4,0),y=new Kt(E.hall,u);y.position.copy(g.p),y.rotation.y=Math.atan2(-g.d.x,-g.d.z),y.scale.setScalar(1.9),y.castShadow=y.receiveShadow=!0,y.userData.r=90,n.add(y),b.push(y);for(let S of[-3,3]){let H=L("flag",Ne-7,S,1.5);H.userData.r=80}}for(let g=-4;g<Ne-6;g+=13.7)B(g,1.6)&&V0(g)!==3&&L("pole",g,-1.95,1.35);return{G:n,items:b,river:v,sky:m,foeS:R,tick(g,y,S){m.position.set(y.x,0,y.z),m.material.uniforms.t.value=g,p.offset.set(g*.012,g*.02);for(let H of b)H.visible=(H.position.x-y.x)**2+(H.position.z-y.z)**2<H.userData.r**2,H.userData.bob!==void 0&&(H.position.y=.06+Math.sin(g*1.3+H.userData.bob*2)*.03)}}}var W0=[[1.05,1.08,1.1],[.97,.94,.89],[.81,.71,.61],[.56,.46,.38]],X0=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"];function Yl(i,t,e){let n=i.userData.U,s=W0[t];n.tSkin.value.setRGB(...s.map(r=>Math.pow(r,2.2))),n.tBag.value.set(X0[e]).multiplyScalar(1.7)}var Hn={yai:"\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C",daeng:"\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07",lung:"\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19",kru:"\u0E04\u0E23\u0E39\u0E2A\u0E31\u0E07\u0E04\u0E21",jao:"\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25",mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",praew:"\u0E41\u0E1E\u0E23\u0E27",nam:"\u0E19\u0E49\u0E33",phum:"\u0E20\u0E39\u0E21\u0E34",tonkhao:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},eu={yai:1,daeng:2,lung:2,kru:1,jao:1,mind:0,praew:1,nam:1,phum:2,tonkhao:1},Zi={1:["daeng","kru","yai","lung","jao"],2:["nam","phum","mind","praew","tonkhao"],3:["daeng","mind","yai","phum","jao"],4:["lung","praew","nam","yai","kru"],5:["phum","kru","tonkhao","daeng","jao"],6:["lung","mind","praew","nam","jao"],7:["daeng","tonkhao","yai","lung","kru"]};var nu=["\u0E01\u0E01","\u0E01\u0E02\u0E04\u0E07","\u0E01\u0E02\u0E04\u0E07\u0E08","\u0E01\u0E0E","\u0E01\u0E0E\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E01\u0E0E\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22\u0E21\u0E2B\u0E32\u0E0A\u0E19","\u0E01\u0E0E\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E01\u0E14","\u0E01\u0E14\u0E14\u0E31\u0E19","\u0E01\u0E15\u0E31\u0E0D\u0E0D\u0E39","\u0E01\u0E15\u0E34\u0E01\u0E32","\u0E01\u0E23\u0E07","\u0E01\u0E23\u0E13\u0E35","\u0E01\u0E23\u0E21","\u0E01\u0E23\u0E21\u0E18\u0E23\u0E23\u0E21\u0E4C","\u0E01\u0E23\u0E21\u0E2A\u0E23\u0E23\u0E1E\u0E32\u0E01\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E21\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E23\u0E42\u0E0A\u0E01","\u0E01\u0E23\u0E23\u0E44\u0E01\u0E23","\u0E01\u0E23\u0E2D\u0E01","\u0E01\u0E23\u0E2D\u0E1A","\u0E01\u0E23\u0E30","\u0E01\u0E23\u0E30\u0E08\u0E01","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E02\u0E49\u0E32\u0E07","\u0E01\u0E23\u0E30\u0E08\u0E01\u0E23\u0E16","\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07","\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E1A","\u0E01\u0E23\u0E30\u0E0A\u0E32\u0E01","\u0E01\u0E23\u0E30\u0E14\u0E32\u0E29","\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E23\u0E27\u0E07","\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E23\u0E30\u0E17\u0E37\u0E1A","\u0E01\u0E23\u0E30\u0E17\u0E39\u0E49\u0E16\u0E32\u0E21","\u0E01\u0E23\u0E30\u0E1A\u0E27\u0E19\u0E01\u0E32\u0E23","\u0E01\u0E23\u0E30\u0E1A\u0E35\u0E48","\u0E01\u0E23\u0E30\u0E1B\u0E38\u0E01\u0E2D\u0E2D\u0E21\u0E2A\u0E34\u0E19","\u0E01\u0E23\u0E30\u0E2A\u0E2D\u0E1A\u0E17\u0E23\u0E32\u0E22","\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32","\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01","\u0E01\u0E23\u0E32\u0E1A\u0E1E\u0E23\u0E30","\u0E01\u0E23\u0E35\u0E14","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E21\u0E2B\u0E32\u0E19\u0E04\u0E23","\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F","\u0E01\u0E23\u0E38\u0E48\u0E19","\u0E01\u0E23\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E1A","\u0E01\u0E25\u0E21\u0E01\u0E25\u0E37\u0E19","\u0E01\u0E25\u0E31\u0E1A","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32","\u0E01\u0E25\u0E31\u0E27","\u0E01\u0E25\u0E31\u0E48\u0E19\u0E41\u0E01\u0E25\u0E49\u0E07","\u0E01\u0E25\u0E31\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E43\u0E08","\u0E01\u0E25\u0E32\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E08\u0E49\u0E07","\u0E01\u0E25\u0E32\u0E07\u0E41\u0E14\u0E14","\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19","\u0E01\u0E25\u0E34\u0E48\u0E19\u0E2B\u0E2D\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E04\u0E19","\u0E01\u0E25\u0E44\u0E01","\u0E01\u0E25\u0E48\u0E2D\u0E07","\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E42\u0E1F\u0E21","\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E16\u0E36\u0E07","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E27\u0E48\u0E32","\u0E01\u0E25\u0E48\u0E32\u0E27\u0E2B\u0E32","\u0E01\u0E25\u0E49\u0E2D\u0E07","\u0E01\u0E25\u0E49\u0E2D\u0E07\u0E27\u0E07\u0E08\u0E23\u0E1B\u0E34\u0E14","\u0E01\u0E25\u0E49\u0E32","\u0E01\u0E25\u0E49\u0E32\u0E2B\u0E32\u0E0D","\u0E01\u0E27\u0E48\u0E32","\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E01\u0E2A\u0E21","\u0E01\u0E2A\u0E34\u0E13","\u0E01\u0E2D\u0E07","\u0E01\u0E2D\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E1A\u0E01","\u0E01\u0E30","\u0E01\u0E31\u0E01\u0E02\u0E31\u0E07","\u0E01\u0E31\u0E07\u0E27\u0E25","\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E19\u0E0A\u0E19","\u0E01\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E31\u0E19\u0E19\u0E49\u0E33","\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E01\u0E31\u0E19\u0E40\u0E2D\u0E07","\u0E01\u0E31\u0E19\u0E41\u0E25\u0E30\u0E01\u0E31\u0E19","\u0E01\u0E31\u0E1A","\u0E01\u0E31\u0E21\u0E1E\u0E39\u0E0A\u0E32","\u0E01\u0E31\u0E49\u0E19","\u0E01\u0E32","\u0E01\u0E32\u0E0A\u0E32\u0E14","\u0E01\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E01\u0E32\u0E23\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E01\u0E38\u0E28\u0E25","\u0E01\u0E32\u0E23\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E04\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E01\u0E32\u0E23\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E01\u0E32\u0E23\u0E16\u0E21","\u0E01\u0E32\u0E23\u0E16\u0E48\u0E27\u0E07","\u0E01\u0E32\u0E23\u0E17\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E17\u0E2D","\u0E01\u0E32\u0E23\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E14\u0E35","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E01\u0E32\u0E23\u0E18\u0E33\u0E23\u0E07","\u0E01\u0E32\u0E23\u0E19\u0E33","\u0E01\u0E32\u0E23\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E01\u0E32\u0E23\u0E1A\u0E49\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E21\u0E39\u0E25","\u0E01\u0E32\u0E23\u0E1B\u0E30\u0E17\u0E30","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E31\u0E01","\u0E01\u0E32\u0E23\u0E1C\u0E25\u0E34\u0E15","\u0E01\u0E32\u0E23\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E19\u0E31\u0E19","\u0E01\u0E32\u0E23\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E01\u0E32\u0E23\u0E1F\u0E49\u0E2D\u0E19\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E01\u0E32\u0E23\u0E22\u0E37\u0E21","\u0E01\u0E32\u0E23\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E30\u0E07\u0E31\u0E1A","\u0E01\u0E32\u0E23\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E23\u0E33","\u0E01\u0E32\u0E23\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E01\u0E32\u0E23\u0E25\u0E30\u0E40\u0E25\u0E48\u0E19","\u0E01\u0E32\u0E23\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E01\u0E32\u0E23\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E19","\u0E01\u0E32\u0E23\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E01\u0E32\u0E23\u0E2D\u0E1A\u0E23\u0E21","\u0E01\u0E32\u0E23\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E32\u0E23\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E01\u0E32\u0E23\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E01\u0E32\u0E23\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E1E\u0E17\u0E22\u0E4C","\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07","\u0E01\u0E32\u0E23\u0E41\u0E2B\u0E48","\u0E01\u0E32\u0E23\u0E41\u0E2D\u0E1A","\u0E01\u0E32\u0E23\u0E42\u0E04\u0E49\u0E07","\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E01\u0E32\u0E23\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E01\u0E32\u0E23\u0E4C\u0E14","\u0E01\u0E32\u0E23\u0E4C\u0E15\u0E39\u0E19","\u0E01\u0E33\u0E01\u0E31\u0E1A","\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30","\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E43\u0E2B\u0E49","\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E01\u0E33\u0E41\u0E1E\u0E07","\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E01\u0E34\u0E08\u0E01\u0E32\u0E23","\u0E01\u0E34\u0E19","\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E01\u0E34\u0E42\u0E25\u0E40\u0E21\u0E15\u0E23","\u0E01\u0E34\u0E48\u0E07","\u0E01\u0E34\u0E48\u0E07\u0E44\u0E21\u0E49","\u0E01\u0E35\u0E14\u0E01\u0E31\u0E19","\u0E01\u0E35\u0E2C\u0E32","\u0E01\u0E35\u0E48","\u0E01\u0E38\u0E21\u0E20\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E01\u0E39\u0E49","\u0E01\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E01\u0E39\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E01\u0E47","\u0E01\u0E47\u0E15\u0E32\u0E21","\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E01\u0E48\u0E2D","\u0E01\u0E48\u0E2D\u0E15\u0E31\u0E49\u0E07","\u0E01\u0E48\u0E2D\u0E19","\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E01\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E01\u0E49\u0E2D\u0E07","\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19","\u0E01\u0E49\u0E32\u0E27","\u0E01\u0E49\u0E32\u0E27\u0E01\u0E48\u0E32\u0E22","\u0E01\u0E49\u0E32\u0E27\u0E23\u0E49\u0E32\u0E27","\u0E01\u0E4B\u0E27\u0E22","\u0E02\u0E08\u0E31\u0E14","\u0E02\u0E13\u0E30","\u0E02\u0E13\u0E30\u0E17\u0E35\u0E48","\u0E02\u0E19","\u0E02\u0E19\u0E21","\u0E02\u0E19\u0E21\u0E08\u0E32\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E40\u0E25\u0E47\u0E01","\u0E02\u0E19\u0E32\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u0E02\u0E22\u0E30","\u0E02\u0E22\u0E31\u0E19","\u0E02\u0E22\u0E32\u0E22","\u0E02\u0E27\u0E14","\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E27\u0E49\u0E32\u0E07","\u0E02\u0E2D","\u0E02\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E02\u0E2D\u0E07","\u0E02\u0E2D\u0E07\u0E02\u0E27\u0E31\u0E0D","\u0E02\u0E2D\u0E07\u0E08\u0E23\u0E34\u0E07","\u0E02\u0E2D\u0E07\u0E14\u0E35","\u0E02\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E02\u0E2D\u0E07\u0E16\u0E27\u0E32\u0E22","\u0E02\u0E2D\u0E07\u0E27\u0E31\u0E14","\u0E02\u0E2D\u0E07\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E02\u0E2D\u0E07\u0E40\u0E01\u0E48\u0E32","\u0E02\u0E2D\u0E07\u0E41\u0E17\u0E49","\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13","\u0E02\u0E2D\u0E1A\u0E40\u0E02\u0E15","\u0E02\u0E2D\u0E1D\u0E19","\u0E02\u0E2D\u0E1E\u0E23","\u0E02\u0E2D\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E02\u0E2D\u0E41\u0E2A\u0E14\u0E07\u0E04\u0E27\u0E32\u0E21\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E02\u0E2D\u0E42\u0E17\u0E29","\u0E02\u0E2D\u0E43\u0E2B\u0E49","\u0E02\u0E31\u0E07","\u0E02\u0E31\u0E14","\u0E02\u0E31\u0E14\u0E01\u0E31\u0E19","\u0E02\u0E31\u0E14\u0E02\u0E27\u0E32\u0E07","\u0E02\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E02\u0E31\u0E14\u0E40\u0E01\u0E25\u0E32","\u0E02\u0E31\u0E14\u0E41\u0E22\u0E49\u0E07","\u0E02\u0E31\u0E19\u0E42\u0E15\u0E01","\u0E02\u0E31\u0E1A","\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E02\u0E31\u0E1A\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E2D\u0E19","\u0E02\u0E31\u0E49\u0E19\u0E15\u0E48\u0E33","\u0E02\u0E31\u0E49\u0E27","\u0E02\u0E32","\u0E02\u0E32\u0E14","\u0E02\u0E32\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E02\u0E32\u0E14\u0E41\u0E04\u0E25\u0E19","\u0E02\u0E32\u0E22","\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E02\u0E32\u0E22\u0E15\u0E48\u0E2D","\u0E02\u0E32\u0E22\u0E1D\u0E32\u0E01","\u0E02\u0E32\u0E22\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E02\u0E32\u0E27","\u0E02\u0E33","\u0E02\u0E35\u0E48","\u0E02\u0E35\u0E49\u0E42\u0E01\u0E07","\u0E02\u0E36\u0E49\u0E19","\u0E02\u0E36\u0E49\u0E19\u0E01\u0E31\u0E1A","\u0E02\u0E36\u0E49\u0E19\u0E0A\u0E37\u0E48\u0E2D","\u0E02\u0E36\u0E49\u0E19\u0E28\u0E32\u0E25","\u0E02\u0E36\u0E49\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B","\u0E02\u0E39\u0E48","\u0E02\u0E42\u0E21\u0E22","\u0E02\u0E48\u0E21\u0E02\u0E39\u0E48","\u0E02\u0E48\u0E32\u0E27","\u0E02\u0E48\u0E32\u0E27\u0E14\u0E48\u0E27\u0E19","\u0E02\u0E48\u0E32\u0E27\u0E1B\u0E25\u0E2D\u0E21","\u0E02\u0E48\u0E32\u0E27\u0E25\u0E37\u0E2D","\u0E02\u0E48\u0E32\u0E27\u0E2A\u0E32\u0E23","\u0E02\u0E49\u0E2D","\u0E02\u0E49\u0E2D\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21","\u0E02\u0E49\u0E2D\u0E04\u0E34\u0E14","\u0E02\u0E49\u0E2D\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E02\u0E49\u0E2D\u0E14\u0E35","\u0E02\u0E49\u0E2D\u0E15\u0E01\u0E25\u0E07","\u0E02\u0E49\u0E2D\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E02\u0E49\u0E2D\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E02\u0E49\u0E2D\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E02\u0E49\u0E2D\u0E22\u0E01\u0E40\u0E27\u0E49\u0E19","\u0E02\u0E49\u0E2D\u0E2A\u0E23\u0E38\u0E1B","\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E02\u0E49\u0E2D\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E02\u0E49\u0E2D\u0E2D\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D","\u0E02\u0E49\u0E2D\u0E41\u0E01\u0E49\u0E15\u0E31\u0E27","\u0E02\u0E49\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E15\u0E49\u0E19","\u0E02\u0E49\u0E32\u0E07\u0E17\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E25\u0E48\u0E32\u0E07","\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E02\u0E49\u0E32\u0E21","\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E02\u0E49\u0E32\u0E21\u0E16\u0E19\u0E19","\u0E02\u0E49\u0E32\u0E21\u0E1E\u0E23\u0E21\u0E41\u0E14\u0E19","\u0E02\u0E49\u0E32\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E02\u0E49\u0E32\u0E27","\u0E02\u0E49\u0E32\u0E27\u0E15\u0E49\u0E2D\u0E07","\u0E02\u0E49\u0E32\u0E27\u0E40\u0E22\u0E47\u0E19","\u0E02\u0E49\u0E32\u0E27\u0E42\u0E1E\u0E14","\u0E02\u0E49\u0E32\u0E2B\u0E25\u0E27\u0E07\u0E43\u0E2B\u0E0D\u0E48","\u0E04\u0E07","\u0E04\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E04\u0E13\u0E30","\u0E04\u0E13\u0E30\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E04\u0E13\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E04\u0E14\u0E35","\u0E04\u0E14\u0E35\u0E2D\u0E32\u0E0D\u0E32","\u0E04\u0E14\u0E35\u0E41\u0E1E\u0E48\u0E07","\u0E04\u0E15\u0E07","\u0E04\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E19","\u0E04\u0E19\u0E02\u0E31\u0E1A","\u0E04\u0E19\u0E02\u0E31\u0E1A\u0E23\u0E16","\u0E04\u0E19\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07","\u0E04\u0E19\u0E07\u0E32\u0E19","\u0E04\u0E19\u0E14\u0E35","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E14\u0E49\u0E32\u0E27","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E19\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E04\u0E19\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E04\u0E19\u0E23\u0E49\u0E32\u0E22","\u0E04\u0E19\u0E25\u0E30","\u0E04\u0E19\u0E2B\u0E19\u0E38\u0E48\u0E21\u0E2A\u0E32\u0E27","\u0E04\u0E19\u0E2D\u0E37\u0E48\u0E19","\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E04\u0E19\u0E42\u0E15","\u0E04\u0E19\u0E43\u0E14","\u0E04\u0E19\u0E43\u0E14\u0E04\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E04\u0E19\u0E43\u0E19","\u0E04\u0E19\u0E44\u0E17\u0E22","\u0E04\u0E1A\u0E2B\u0E32","\u0E04\u0E23\u0E1A","\u0E04\u0E23\u0E1A\u0E16\u0E49\u0E27\u0E19","\u0E04\u0E23\u0E1A\u0E27\u0E32\u0E23\u0E30","\u0E04\u0E23\u0E1A\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E04\u0E23\u0E2D\u0E07\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E04\u0E23\u0E2D\u0E1A","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E25\u0E38\u0E21","\u0E04\u0E23\u0E31\u0E1A","\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E04\u0E23\u0E32\u0E27","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01","\u0E04\u0E23\u0E36\u0E48\u0E07","\u0E04\u0E23\u0E39","\u0E04\u0E25\u0E2D\u0E07","\u0E04\u0E25\u0E2D\u0E14","\u0E04\u0E25\u0E31\u0E07","\u0E04\u0E25\u0E32\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19","\u0E04\u0E25\u0E34\u0E1B","\u0E04\u0E25\u0E37\u0E48\u0E19","\u0E04\u0E25\u0E49\u0E32\u0E22","\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21","\u0E04\u0E27\u0E1A\u0E04\u0E39\u0E48","\u0E04\u0E27\u0E23","\u0E04\u0E27\u0E31\u0E19","\u0E04\u0E27\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E04\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E08\u0E33","\u0E04\u0E27\u0E32\u0E21\u0E0A\u0E2D\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E14\u0E39\u0E41\u0E25","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E15\u0E48\u0E32\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E27\u0E32\u0E21\u0E1A\u0E31\u0E19\u0E40\u0E17\u0E34\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E1E\u0E2D\u0E14\u0E35","\u0E04\u0E27\u0E32\u0E21\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E31\u0E01","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E07\u0E1A","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E19\u0E43\u0E08","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E01\u0E23\u0E07\u0E01\u0E25\u0E31\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E08\u0E23\u0E34\u0E0D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E09\u0E37\u0E48\u0E2D\u0E22\u0E0A\u0E32","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2B\u0E47\u0E19","\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2D\u0E37\u0E49\u0E2D\u0E40\u0E1F\u0E37\u0E49\u0E2D","\u0E04\u0E27\u0E32\u0E21\u0E41\u0E23\u0E07","\u0E04\u0E27\u0E32\u0E21\u0E43\u0E19","\u0E04\u0E2D\u0E19\u0E40\u0E2A\u0E34\u0E23\u0E4C\u0E15","\u0E04\u0E2D\u0E21\u0E21\u0E2D\u0E19\u0E2A\u0E4C","\u0E04\u0E2D\u0E21\u0E21\u0E34\u0E27\u0E19\u0E34\u0E2A\u0E15\u0E4C","\u0E04\u0E2D\u0E22","\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C","\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21","\u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E04\u0E31\u0E14\u0E04\u0E49\u0E32\u0E19","\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E04\u0E31\u0E14\u0E41\u0E22\u0E01","\u0E04\u0E31\u0E1F","\u0E04\u0E32\u0E14","\u0E04\u0E32\u0E14\u0E2B\u0E27\u0E31\u0E07","\u0E04\u0E32\u0E1A","\u0E04\u0E33","\u0E04\u0E33\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E04\u0E33\u0E02\u0E27\u0E31\u0E0D","\u0E04\u0E33\u0E02\u0E2D","\u0E04\u0E33\u0E15\u0E2D\u0E1A","\u0E04\u0E33\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E04\u0E33\u0E19\u0E27\u0E13","\u0E04\u0E33\u0E19\u0E31\u0E1A","\u0E04\u0E33\u0E19\u0E36\u0E07\u0E16\u0E36\u0E07","\u0E04\u0E33\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E04\u0E33\u0E1A\u0E2D\u0E01\u0E40\u0E25\u0E48\u0E32","\u0E04\u0E33\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07","\u0E04\u0E33\u0E23\u0E49\u0E2D\u0E07\u0E02\u0E2D","\u0E04\u0E33\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E04\u0E33\u0E2A\u0E19\u0E2D\u0E07","\u0E04\u0E33\u0E2A\u0E2D\u0E19","\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E04\u0E33\u0E2B\u0E22\u0E32\u0E1A","\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E04\u0E33\u0E40\u0E2A\u0E19\u0E2D","\u0E04\u0E34\u0E14","\u0E04\u0E34\u0E14\u0E04\u0E49\u0E19","\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07","\u0E04\u0E34\u0E27","\u0E04\u0E35\u0E22\u0E4C","\u0E04\u0E37\u0E19","\u0E04\u0E37\u0E19\u0E19\u0E35\u0E49","\u0E04\u0E37\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E04\u0E37\u0E19\u0E40\u0E07\u0E34\u0E19","\u0E04\u0E37\u0E2D","\u0E04\u0E38\u0E01\u0E04\u0E32\u0E21","\u0E04\u0E38\u0E13","\u0E04\u0E38\u0E13\u0E04\u0E48\u0E32","\u0E04\u0E38\u0E13\u0E18\u0E23\u0E23\u0E21","\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E","\u0E04\u0E38\u0E13\u0E22\u0E32\u0E22","\u0E04\u0E38\u0E13\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E04\u0E38\u0E13\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34","\u0E04\u0E38\u0E21","\u0E04\u0E38\u0E22","\u0E04\u0E38\u0E49\u0E07","\u0E04\u0E38\u0E49\u0E21","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E23\u0E2D\u0E07","\u0E04\u0E38\u0E49\u0E21\u0E04\u0E48\u0E32","\u0E04\u0E39\u0E48","\u0E04\u0E39\u0E48\u0E01\u0E23\u0E13\u0E35","\u0E04\u0E39\u0E48\u0E2A\u0E21\u0E23\u0E2A","\u0E04\u0E48\u0E2D\u0E22","\u0E04\u0E48\u0E2D\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E48\u0E2D\u0E22\u0E44\u0E1B","\u0E04\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E07\u0E27\u0E14","\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07","\u0E04\u0E48\u0E32\u0E19\u0E34\u0E22\u0E21","\u0E04\u0E48\u0E32\u0E1A\u0E33\u0E23\u0E38\u0E07","\u0E04\u0E48\u0E32\u0E22","\u0E04\u0E48\u0E32\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E04\u0E48\u0E32\u0E2A\u0E34\u0E19\u0E44\u0E2B\u0E21\u0E17\u0E14\u0E41\u0E17\u0E19","\u0E04\u0E48\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E04\u0E48\u0E32\u0E41\u0E23\u0E07","\u0E04\u0E49\u0E19","\u0E04\u0E49\u0E32","\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22","\u0E04\u0E49\u0E32\u0E07","\u0E04\u0E49\u0E32\u0E07\u0E0A\u0E33\u0E23\u0E30","\u0E04\u0E49\u0E32\u0E19","\u0E06\u0E48\u0E32","\u0E07\u0E01","\u0E07\u0E14","\u0E07\u0E1A","\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E07\u0E27\u0E07","\u0E07\u0E27\u0E14","\u0E07\u0E2D\u0E01\u0E40\u0E07\u0E22","\u0E07\u0E31\u0E14","\u0E07\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E01\u0E32\u0E23","\u0E07\u0E32\u0E19\u0E1A\u0E38\u0E0D","\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E18\u0E35","\u0E07\u0E32\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E07\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E07\u0E32\u0E19\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E07\u0E32\u0E19\u0E28\u0E1E","\u0E07\u0E32\u0E19\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25","\u0E07\u0E39","\u0E07\u0E48\u0E32\u0E22","\u0E08\u0E07\u0E43\u0E08","\u0E08\u0E14","\u0E08\u0E14\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22","\u0E08\u0E19","\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32","\u0E08\u0E19\u0E16\u0E36\u0E07","\u0E08\u0E1A","\u0E08\u0E21\u0E19\u0E49\u0E33","\u0E08\u0E23\u0E32\u0E08\u0E23","\u0E08\u0E23\u0E34\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E08\u0E31\u0E07","\u0E08\u0E23\u0E34\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E08\u0E23\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E08\u0E2D","\u0E08\u0E2D\u0E14","\u0E08\u0E2D\u0E21\u0E17\u0E31\u0E1E","\u0E08\u0E30","\u0E08\u0E30\u0E41\u0E08\u0E49\u0E07","\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19","\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14","\u0E08\u0E31\u0E14","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23","\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19","\u0E08\u0E31\u0E14\u0E08\u0E49\u0E32\u0E07","\u0E08\u0E31\u0E14\u0E09\u0E32\u0E01","\u0E08\u0E31\u0E14\u0E0B\u0E37\u0E49\u0E2D","\u0E08\u0E31\u0E14\u0E15\u0E31\u0E49\u0E07","\u0E08\u0E31\u0E14\u0E17\u0E33","\u0E08\u0E31\u0E14\u0E2A\u0E23\u0E23","\u0E08\u0E31\u0E14\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E08\u0E31\u0E14\u0E40\u0E01\u0E47\u0E1A","\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07","\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E08\u0E31\u0E1A","\u0E08\u0E31\u0E1A\u0E01\u0E38\u0E21","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48","\u0E08\u0E31\u0E1A\u0E09\u0E25\u0E32\u0E01","\u0E08\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07","\u0E08\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E08\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32","\u0E08\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E08\u0E32","\u0E08\u0E32\u0E01","\u0E08\u0E32\u0E01\u0E01\u0E31\u0E19","\u0E08\u0E32\u0E01\u0E19\u0E31\u0E49\u0E19","\u0E08\u0E32\u0E07","\u0E08\u0E32\u0E23\u0E35\u0E15","\u0E08\u0E33\u0E01\u0E31\u0E14","\u0E08\u0E33\u0E04\u0E38\u0E01","\u0E08\u0E33\u0E19\u0E27\u0E19","\u0E08\u0E33\u0E19\u0E27\u0E19\u0E21\u0E32\u0E01","\u0E08\u0E33\u0E19\u0E2D\u0E07","\u0E08\u0E33\u0E19\u0E33","\u0E08\u0E33\u0E25\u0E2D\u0E07","\u0E08\u0E33\u0E2B\u0E19\u0E48\u0E32\u0E22","\u0E08\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E08\u0E33\u0E40\u0E25\u0E22","\u0E08\u0E33\u0E44\u0E14\u0E49","\u0E08\u0E33\u0E44\u0E27\u0E49","\u0E08\u0E34\u0E15","\u0E08\u0E34\u0E15\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E08\u0E36\u0E07","\u0E08\u0E38","\u0E08\u0E38\u0E14","\u0E08\u0E38\u0E14\u0E02\u0E32\u0E22","\u0E08\u0E38\u0E14\u0E14\u0E35","\u0E08\u0E38\u0E14\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E08\u0E38\u0E14\u0E22\u0E37\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E08\u0E38\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E08\u0E48\u0E32\u0E22","\u0E08\u0E49\u0E32\u0E07","\u0E09\u0E01\u0E09\u0E27\u0E22","\u0E09\u0E1A\u0E31\u0E1A","\u0E09\u0E25\u0E32\u0E01","\u0E09\u0E31\u0E19","\u0E09\u0E32\u0E01","\u0E09\u0E38\u0E01\u0E40\u0E09\u0E34\u0E19","\u0E09\u0E49\u0E2D\u0E42\u0E01\u0E07","\u0E0A\u0E01\u0E15\u0E48\u0E2D\u0E22","\u0E0A\u0E14\u0E40\u0E0A\u0E22","\u0E0A\u0E14\u0E43\u0E0A\u0E49","\u0E0A\u0E19","\u0E0A\u0E19\u0E1A\u0E17","\u0E0A\u0E19\u0E30","\u0E0A\u0E19\u0E30\u0E40\u0E25\u0E34\u0E28","\u0E0A\u0E21","\u0E0A\u0E21\u0E23\u0E21","\u0E0A\u0E21\u0E40\u0E0A\u0E22","\u0E0A\u0E23\u0E32","\u0E0A\u0E25\u0E1A\u0E38\u0E23\u0E35","\u0E0A\u0E27\u0E19","\u0E0A\u0E2D\u0E1A","\u0E0A\u0E30\u0E15\u0E32","\u0E0A\u0E30\u0E25\u0E2D","\u0E0A\u0E31\u0E01\u0E0A\u0E49\u0E32","\u0E0A\u0E31\u0E01\u0E1E\u0E23\u0E30","\u0E0A\u0E31\u0E14","\u0E0A\u0E31\u0E14\u0E40\u0E08\u0E19","\u0E0A\u0E31\u0E19","\u0E0A\u0E31\u0E48\u0E07\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E0A\u0E31\u0E48\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27","\u0E0A\u0E31\u0E48\u0E27\u0E42\u0E21\u0E07","\u0E0A\u0E31\u0E49\u0E19","\u0E0A\u0E31\u0E49\u0E19\u0E15\u0E49\u0E19","\u0E0A\u0E32\u0E15\u0E23\u0E35","\u0E0A\u0E32\u0E15\u0E34","\u0E0A\u0E32\u0E15\u0E34\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E0A\u0E32\u0E1A\u0E39","\u0E0A\u0E32\u0E22","\u0E0A\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07","\u0E0A\u0E32\u0E22\u0E41\u0E14\u0E19","\u0E0A\u0E32\u0E23\u0E4C\u0E08","\u0E0A\u0E32\u0E27","\u0E0A\u0E32\u0E27\u0E19\u0E32","\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19","\u0E0A\u0E32\u0E27\u0E2A\u0E27\u0E19","\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E0A\u0E32\u0E27\u0E44\u0E17\u0E22","\u0E0A\u0E33\u0E23\u0E30","\u0E0A\u0E33\u0E23\u0E38\u0E14","\u0E0A\u0E34\u0E07\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E0A\u0E34\u0E49\u0E19","\u0E0A\u0E35\u0E15","\u0E0A\u0E35\u0E27\u0E20\u0E32\u0E1E","\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E0A\u0E35\u0E49","\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E0A\u0E35\u0E49\u0E19\u0E33","\u0E0A\u0E35\u0E49\u0E41\u0E08\u0E07","\u0E0A\u0E37\u0E48\u0E19\u0E0A\u0E2D\u0E1A","\u0E0A\u0E37\u0E48\u0E2D","\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0A\u0E38\u0E14","\u0E0A\u0E38\u0E21\u0E0A\u0E19","\u0E0A\u0E38\u0E21\u0E19\u0E38\u0E21","\u0E0A\u0E48\u0E27\u0E07","\u0E0A\u0E48\u0E27\u0E07\u0E19\u0E35\u0E49","\u0E0A\u0E48\u0E27\u0E07\u0E2B\u0E25\u0E31\u0E07","\u0E0A\u0E48\u0E27\u0E22","\u0E0A\u0E48\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E0A\u0E48\u0E2D\u0E07","\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E32\u0E07","\u0E0A\u0E48\u0E32\u0E07","\u0E0A\u0E49\u0E32","\u0E0A\u0E49\u0E33","\u0E0B\u0E1A\u0E40\u0E0B\u0E32","\u0E0B\u0E2D\u0E1F\u0E15\u0E4C","\u0E0B\u0E2D\u0E22","\u0E0B\u0E31\u0E07","\u0E0B\u0E35\u0E23\u0E35\u0E2A\u0E4C","\u0E0B\u0E36\u0E48\u0E07","\u0E0B\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E0B\u0E37\u0E48\u0E2D\u0E2A\u0E31\u0E15\u0E22\u0E4C","\u0E0B\u0E37\u0E49\u0E2D","\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E32\u0E22","\u0E0B\u0E37\u0E49\u0E2D\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E0B\u0E38\u0E1A\u0E0B\u0E34\u0E1A","\u0E0B\u0E48\u0E2D\u0E19","\u0E0B\u0E48\u0E2D\u0E21","\u0E0B\u0E49\u0E2D\u0E19","\u0E0B\u0E49\u0E2D\u0E21","\u0E0B\u0E49\u0E32\u0E22","\u0E0B\u0E49\u0E33","\u0E0B\u0E49\u0E33\u0E0A\u0E31\u0E49\u0E19","\u0E0B\u0E49\u0E33\u0E40\u0E15\u0E34\u0E21","\u0E0D\u0E31\u0E15\u0E15\u0E34","\u0E0D\u0E32\u0E15\u0E34","\u0E0D\u0E35\u0E48\u0E1B\u0E38\u0E48\u0E19","\u0E0E\u0E35\u0E01\u0E32","\u0E10\u0E32\u0E19","\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25","\u0E10\u0E32\u0E19\u0E30","\u0E14\u0E19\u0E15\u0E23\u0E35","\u0E14\u0E27\u0E07","\u0E14\u0E27\u0E07\u0E14\u0E32\u0E27","\u0E14\u0E2D\u0E01\u0E1C\u0E25","\u0E14\u0E2D\u0E01\u0E40\u0E1A\u0E35\u0E49\u0E22","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49","\u0E14\u0E2D\u0E22","\u0E14\u0E31\u0E07","\u0E14\u0E31\u0E07\u0E01\u0E25\u0E48\u0E32\u0E27","\u0E14\u0E31\u0E49\u0E07\u0E40\u0E14\u0E34\u0E21","\u0E14\u0E32\u0E23\u0E13\u0E35","\u0E14\u0E32\u0E25\u0E42\u0E17\u0E2A\u0E30","\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E14\u0E33","\u0E14\u0E33\u0E23\u0E07","\u0E14\u0E33\u0E23\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23","\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25","\u0E14\u0E34\u0E1A","\u0E14\u0E35","\u0E14\u0E35\u0E01\u0E27\u0E48\u0E32","\u0E14\u0E35\u0E02\u0E36\u0E49\u0E19","\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E14\u0E35\u0E08\u0E23\u0E34\u0E07","\u0E14\u0E35\u0E21\u0E32\u0E01","\u0E14\u0E35\u0E41\u0E15\u0E48","\u0E14\u0E36\u0E01","\u0E14\u0E36\u0E07\u0E14\u0E39\u0E14","\u0E14\u0E37\u0E48\u0E21","\u0E14\u0E38\u0E25\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E14\u0E39","\u0E14\u0E39\u0E01\u0E48\u0E2D\u0E19","\u0E14\u0E39\u0E16\u0E39\u0E01","\u0E14\u0E39\u0E41\u0E25","\u0E14\u0E48\u0E27\u0E19","\u0E14\u0E48\u0E32","\u0E14\u0E48\u0E32\u0E17\u0E2D","\u0E14\u0E48\u0E32\u0E19","\u0E14\u0E49\u0E27\u0E22","\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19","\u0E14\u0E49\u0E2D\u0E22","\u0E14\u0E49\u0E32\u0E19","\u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07","\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E15\u0E01","\u0E15\u0E01\u0E25\u0E07","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19","\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E2D\u0E07","\u0E15\u0E19","\u0E15\u0E19\u0E40\u0E2D\u0E07","\u0E15\u0E23\u0E07","\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E23\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E15\u0E23\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E15\u0E23\u0E07\u0E44\u0E2B\u0E19","\u0E15\u0E23\u0E27\u0E08","\u0E15\u0E23\u0E27\u0E08\u0E01\u0E32\u0E23","\u0E15\u0E23\u0E27\u0E08\u0E02\u0E48\u0E32\u0E27","\u0E15\u0E23\u0E27\u0E08\u0E04\u0E49\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E08\u0E31\u0E1A","\u0E15\u0E23\u0E27\u0E08\u0E14\u0E39","\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A","\u0E15\u0E23\u0E32","\u0E15\u0E23\u0E32\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E23\u0E32\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E15\u0E25\u0E2D\u0E14","\u0E15\u0E25\u0E2D\u0E14\u0E08\u0E19","\u0E15\u0E25\u0E2D\u0E14\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E15\u0E25\u0E2D\u0E14\u0E21\u0E32","\u0E15\u0E25\u0E2D\u0E14\u0E44\u0E1B","\u0E15\u0E25\u0E32\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E19\u0E31\u0E14","\u0E15\u0E25\u0E32\u0E14\u0E2A\u0E14","\u0E15\u0E2D\u0E19","\u0E15\u0E2D\u0E19\u0E04\u0E48\u0E33","\u0E15\u0E2D\u0E19\u0E17\u0E35\u0E48","\u0E15\u0E2D\u0E19\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49","\u0E15\u0E2D\u0E19\u0E41\u0E23\u0E01","\u0E15\u0E2D\u0E1A","\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A","\u0E15\u0E2D\u0E1A\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E15\u0E2D\u0E1A\u0E42\u0E15\u0E49","\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01","\u0E15\u0E30\u0E40\u0E20\u0E32","\u0E15\u0E30\u0E42\u0E01\u0E19","\u0E15\u0E31\u0E01\u0E1A\u0E32\u0E15\u0E23","\u0E15\u0E31\u0E14","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E31\u0E14\u0E15\u0E48\u0E2D\u0E20\u0E32\u0E1E","\u0E15\u0E31\u0E14\u0E1C\u0E48\u0E32\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E14\u0E35","\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19\u0E43\u0E08","\u0E15\u0E31\u0E14\u0E40\u0E22\u0E47\u0E1A","\u0E15\u0E31\u0E27","\u0E15\u0E31\u0E27\u0E08\u0E23\u0E34\u0E07","\u0E15\u0E31\u0E27\u0E16\u0E31\u0E07","\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E15\u0E31\u0E27\u0E1C\u0E39\u0E49","\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23","\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E15\u0E31\u0E27\u0E40\u0E23\u0E32","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02","\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07","\u0E15\u0E31\u0E27\u0E41\u0E17\u0E19","\u0E15\u0E31\u0E49\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E33\u0E16\u0E32\u0E21","\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32","\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E15\u0E31\u0E49\u0E07\u0E15\u0E23\u0E07","\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48","\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E15\u0E31\u0E4B\u0E27","\u0E15\u0E32","\u0E15\u0E32\u0E0A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E19","\u0E15\u0E32\u0E21","\u0E15\u0E32\u0E21\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E15\u0E32\u0E21\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E15\u0E32\u0E21\u0E10\u0E32\u0E19\u0E30","\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27","\u0E15\u0E32\u0E21\u0E17\u0E35\u0E48","\u0E15\u0E32\u0E21\u0E1B\u0E01\u0E15\u0E34","\u0E15\u0E32\u0E21\u0E21\u0E32","\u0E15\u0E32\u0E21\u0E23\u0E2D\u0E22","\u0E15\u0E32\u0E21\u0E24\u0E14\u0E39\u0E01\u0E32\u0E25","\u0E15\u0E32\u0E21\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E15\u0E32\u0E21\u0E2D\u0E33\u0E40\u0E20\u0E2D\u0E43\u0E08","\u0E15\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E32\u0E21\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E15\u0E32\u0E21\u0E43\u0E08","\u0E15\u0E32\u0E22","\u0E15\u0E32\u0E23\u0E32\u0E07","\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E15\u0E33\u0E2B\u0E19\u0E34","\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07","\u0E15\u0E34\u0E14","\u0E15\u0E34\u0E14\u0E01\u0E31\u0E1A","\u0E15\u0E34\u0E14\u0E04\u0E38\u0E01","\u0E15\u0E34\u0E14\u0E15\u0E31\u0E27","\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E15\u0E34\u0E14\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E15\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E15\u0E34\u0E14\u0E1B\u0E49\u0E32\u0E22","\u0E15\u0E34\u0E21\u0E2D\u0E23\u0E4C","\u0E15\u0E34\u0E27","\u0E15\u0E34\u0E4A\u0E01","\u0E15\u0E34\u0E4A\u0E01\u0E15\u0E47\u0E2D\u0E01","\u0E15\u0E35","\u0E15\u0E35\u0E04\u0E27\u0E32\u0E21","\u0E15\u0E35\u0E15\u0E23\u0E32","\u0E15\u0E35\u0E19\u0E08\u0E01","\u0E15\u0E35\u0E23\u0E32\u0E04\u0E32","\u0E15\u0E36\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E23\u0E30\u0E2B\u0E19\u0E01","\u0E15\u0E37\u0E48\u0E19\u0E15\u0E31\u0E27","\u0E15\u0E38\u0E25\u0E32\u0E01\u0E32\u0E23","\u0E15\u0E48\u0E2D","\u0E15\u0E48\u0E2D\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E2D\u0E15\u0E49\u0E32\u0E19","\u0E15\u0E48\u0E2D\u0E17\u0E49\u0E32\u0E22","\u0E15\u0E48\u0E2D\u0E21\u0E32","\u0E15\u0E48\u0E2D\u0E22\u0E2D\u0E14","\u0E15\u0E48\u0E2D\u0E23\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E2B\u0E19\u0E49\u0E32","\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E15\u0E48\u0E2D\u0E44\u0E1B","\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E19\u0E35\u0E49","\u0E15\u0E48\u0E32\u0E07","\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19","\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E15\u0E48\u0E32\u0E07\u0E27\u0E31\u0E22","\u0E15\u0E48\u0E33\u0E01\u0E27\u0E48\u0E32","\u0E15\u0E49\u0E19","\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E15\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E15\u0E49\u0E19\u0E17\u0E38\u0E19","\u0E15\u0E49\u0E19\u0E19\u0E49\u0E33","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0E15\u0E49\u0E2D\u0E07","\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23","\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21","\u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E16\u0E19\u0E19","\u0E16\u0E25\u0E2D\u0E01","\u0E16\u0E27\u0E32\u0E22","\u0E16\u0E2D\u0E14\u0E16\u0E2D\u0E19","\u0E16\u0E2D\u0E19\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E16\u0E2D\u0E19\u0E15\u0E31\u0E27","\u0E16\u0E2D\u0E22","\u0E16\u0E2D\u0E22\u0E23\u0E16","\u0E16\u0E31\u0E07","\u0E16\u0E31\u0E14\u0E44\u0E1B","\u0E16\u0E32\u0E21","\u0E16\u0E32\u0E27\u0E23","\u0E16\u0E34\u0E48\u0E19","\u0E16\u0E35\u0E48","\u0E16\u0E36\u0E07","\u0E16\u0E36\u0E07\u0E41\u0E01\u0E48\u0E01\u0E23\u0E23\u0E21","\u0E16\u0E37\u0E2D","\u0E16\u0E37\u0E2D\u0E27\u0E48\u0E32","\u0E16\u0E37\u0E2D\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E16\u0E37\u0E2D\u0E2B\u0E38\u0E49\u0E19","\u0E16\u0E37\u0E2D\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E16\u0E37\u0E2D\u0E40\u0E1B\u0E47\u0E19","\u0E16\u0E38\u0E07","\u0E16\u0E38\u0E07\u0E1E\u0E25\u0E32\u0E2A\u0E15\u0E34\u0E01","\u0E16\u0E39\u0E01","\u0E16\u0E39\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E16\u0E39\u0E01\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E16\u0E39\u0E01\u0E08\u0E31\u0E1A","\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07","\u0E16\u0E39\u0E01\u0E17\u0E35\u0E48","\u0E16\u0E39\u0E01\u0E1B\u0E23\u0E31\u0E1A","\u0E16\u0E48\u0E27\u0E07","\u0E16\u0E48\u0E27\u0E07\u0E14\u0E38\u0E25","\u0E16\u0E48\u0E32\u0E22","\u0E16\u0E48\u0E32\u0E22\u0E17\u0E2D\u0E14","\u0E16\u0E48\u0E32\u0E22\u0E20\u0E32\u0E1E","\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B","\u0E16\u0E49\u0E2D\u0E22\u0E04\u0E33","\u0E16\u0E49\u0E32","\u0E17\u0E14","\u0E17\u0E14\u0E25\u0E2D\u0E07","\u0E17\u0E19","\u0E17\u0E19\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21","\u0E17\u0E1A\u0E17\u0E27\u0E19","\u0E17\u0E23\u0E07","\u0E17\u0E23\u0E07\u0E1C\u0E21","\u0E17\u0E23\u0E21\u0E32\u0E19","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E32\u0E01\u0E23","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E17\u0E23\u0E32\u0E1A","\u0E17\u0E24\u0E29\u0E0E\u0E35","\u0E17\u0E27\u0E07\u0E16\u0E32\u0E21","\u0E17\u0E27\u0E34\u0E20\u0E32\u0E04\u0E35","\u0E17\u0E28\u0E19\u0E34\u0E22\u0E21","\u0E17\u0E28\u0E27\u0E23\u0E23\u0E29","\u0E17\u0E2B\u0E32\u0E23","\u0E17\u0E2D","\u0E17\u0E2D\u0E07\u0E04\u0E33","\u0E17\u0E2D\u0E1C\u0E49\u0E32","\u0E17\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E19","\u0E17\u0E30\u0E40\u0E25","\u0E17\u0E30\u0E40\u0E25\u0E32\u0E30","\u0E17\u0E31\u0E01","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","\u0E17\u0E31\u0E01\u0E17\u0E49\u0E27\u0E07","\u0E17\u0E31\u0E01\u0E29\u0E30","\u0E17\u0E31\u0E14\u0E17\u0E32\u0E19","\u0E17\u0E31\u0E19","\u0E17\u0E31\u0E19\u0E17\u0E35","\u0E17\u0E31\u0E19\u0E2A\u0E21\u0E31\u0E22","\u0E17\u0E31\u0E1A","\u0E17\u0E31\u0E1A\u0E0B\u0E49\u0E2D\u0E19","\u0E17\u0E31\u0E28\u0E19\u0E04\u0E15\u0E34","\u0E17\u0E31\u0E28\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E31\u0E48\u0E27","\u0E17\u0E31\u0E48\u0E27\u0E16\u0E36\u0E07","\u0E17\u0E31\u0E48\u0E27\u0E42\u0E25\u0E01","\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E17\u0E31\u0E49\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E37\u0E19","\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48","\u0E17\u0E31\u0E49\u0E07\u0E19\u0E35\u0E49","\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07","\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14","\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E17\u0E32\u0E07","\u0E17\u0E32\u0E07\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23","\u0E17\u0E32\u0E07\u0E08\u0E34\u0E15\u0E43\u0E08","\u0E17\u0E32\u0E07\u0E15\u0E23\u0E07","\u0E17\u0E32\u0E07\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E17\u0E32\u0E07\u0E2D\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E2D\u0E32\u0E0D\u0E32","\u0E17\u0E32\u0E07\u0E2D\u0E49\u0E2D\u0E21","\u0E17\u0E32\u0E07\u0E40\u0E02\u0E49\u0E32","\u0E17\u0E32\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49","\u0E17\u0E32\u0E07\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E17\u0E32\u0E22\u0E32\u0E17","\u0E17\u0E32\u0E23\u0E01","\u0E17\u0E32\u0E2A","\u0E17\u0E33","\u0E17\u0E33\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21","\u0E17\u0E33\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E17\u0E33\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E31\u0E01","\u0E17\u0E33\u0E0B\u0E49\u0E33","\u0E17\u0E33\u0E14\u0E35","\u0E17\u0E33\u0E15\u0E32\u0E21","\u0E17\u0E33\u0E15\u0E48\u0E2D","\u0E17\u0E33\u0E19\u0E32","\u0E17\u0E33\u0E1A\u0E38\u0E0D","\u0E17\u0E33\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E17\u0E33\u0E1C\u0E34\u0E14","\u0E17\u0E33\u0E21\u0E32\u0E2B\u0E32\u0E01\u0E34\u0E19","\u0E17\u0E33\u0E23\u0E49\u0E32\u0E22","\u0E17\u0E33\u0E25\u0E32\u0E22","\u0E17\u0E33\u0E2A\u0E27\u0E19","\u0E17\u0E33\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E17\u0E33\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E17\u0E33\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E17\u0E33\u0E40\u0E19\u0E35\u0E22\u0E1A\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E17\u0E33\u0E40\u0E1B\u0E47\u0E19","\u0E17\u0E33\u0E40\u0E25","\u0E17\u0E33\u0E40\u0E27\u0E23","\u0E17\u0E33\u0E43\u0E2B\u0E49","\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E33\u0E44\u0E14\u0E49","\u0E17\u0E33\u0E44\u0E21","\u0E17\u0E34\u0E28","\u0E17\u0E34\u0E28\u0E17\u0E32\u0E07","\u0E17\u0E34\u0E49\u0E07","\u0E17\u0E35\u0E21","\u0E17\u0E35\u0E25\u0E30","\u0E17\u0E35\u0E25\u0E30\u0E19\u0E49\u0E2D\u0E22","\u0E17\u0E35\u0E2B\u0E25\u0E31\u0E07","\u0E17\u0E35\u0E44\u0E23","\u0E17\u0E35\u0E48","\u0E17\u0E35\u0E48\u0E08\u0E23\u0E34\u0E07","\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E17\u0E35\u0E48\u0E08\u0E31\u0E1A","\u0E17\u0E35\u0E48\u0E14\u0E34\u0E19","\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E17\u0E35\u0E48\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E01","\u0E17\u0E35\u0E48\u0E21\u0E32","\u0E17\u0E35\u0E48\u0E23\u0E27\u0E21","\u0E17\u0E35\u0E48\u0E23\u0E30\u0E25\u0E36\u0E01","\u0E17\u0E35\u0E48\u0E23\u0E32\u0E1A","\u0E17\u0E35\u0E48\u0E27\u0E31\u0E14","\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32","\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14","\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E34\u0E14","\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A","\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07","\u0E17\u0E35\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E17\u0E35\u0E48\u0E42\u0E25\u0E48\u0E07","\u0E17\u0E35\u0E48\u0E43\u0E14","\u0E17\u0E35\u0E48\u0E44\u0E2B\u0E19","\u0E17\u0E38","\u0E17\u0E38\u0E01","\u0E17\u0E38\u0E01\u0E04\u0E19","\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E17\u0E38\u0E01\u0E17\u0E35\u0E48","\u0E17\u0E38\u0E01\u0E1B\u0E35","\u0E17\u0E38\u0E01\u0E1D\u0E48\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E23\u0E32\u0E22","\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19","\u0E17\u0E38\u0E01\u0E2A\u0E34\u0E48\u0E07","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E17\u0E38\u0E01\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E17\u0E38\u0E15\u0E34\u0E22\u0E20\u0E39\u0E21\u0E34","\u0E17\u0E38\u0E19","\u0E17\u0E38\u0E19\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32","\u0E17\u0E38\u0E48\u0E21","\u0E17\u0E39\u0E1A","\u0E17\u0E48\u0E2D\u0E07\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E17\u0E48\u0E32","\u0E17\u0E48\u0E32\u0E19","\u0E17\u0E49\u0E2D\u0E07","\u0E17\u0E49\u0E2D\u0E07\u0E15\u0E25\u0E32\u0E14","\u0E17\u0E49\u0E2D\u0E07\u0E16\u0E34\u0E48\u0E19","\u0E17\u0E49\u0E32\u0E17\u0E32\u0E22","\u0E17\u0E49\u0E32\u0E22","\u0E18\u0E07","\u0E18\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E19","\u0E18\u0E19\u0E32","\u0E18\u0E23","\u0E18\u0E23\u0E23\u0E21","\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E18\u0E23\u0E23\u0E21\u0E14\u0E32","\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E18\u0E23\u0E23\u0E21\u0E40\u0E19\u0E35\u0E22\u0E21","\u0E18\u0E31\u0E19\u0E27\u0E32\u0E04\u0E21","\u0E18\u0E33\u0E23\u0E07","\u0E18\u0E38\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E18\u0E38\u0E23\u0E30","\u0E19\u0E04\u0E23","\u0E19\u0E17\u0E23\u0E4C","\u0E19\u0E21\u0E31\u0E2A\u0E01\u0E32\u0E23","\u0E19\u0E27\u0E14","\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E01","\u0E19\u0E2D\u0E01\u0E40\u0E27\u0E25\u0E32","\u0E19\u0E2D\u0E19","\u0E19\u0E2D\u0E23\u0E4C","\u0E19\u0E2D\u0E23\u0E4C\u0E40\u0E27\u0E22\u0E4C","\u0E19\u0E30","\u0E19\u0E31\u0E01","\u0E19\u0E31\u0E01\u0E01\u0E32\u0E23\u0E17\u0E39\u0E15","\u0E19\u0E31\u0E01\u0E01\u0E35\u0E2C\u0E32","\u0E19\u0E31\u0E01\u0E02\u0E31\u0E15\u0E24\u0E01\u0E29\u0E4C","\u0E19\u0E31\u0E01\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E19\u0E31\u0E01\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E19\u0E31\u0E01\u0E2A\u0E37\u0E1A","\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E19\u0E31\u0E14","\u0E19\u0E31\u0E19\u0E17\u0E19\u0E32\u0E01\u0E32\u0E23","\u0E19\u0E31\u0E1A","\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E19\u0E31\u0E1A\u0E16\u0E37\u0E2D","\u0E19\u0E31\u0E48\u0E07","\u0E19\u0E31\u0E49\u0E19","\u0E19\u0E32\u0E07","\u0E19\u0E32\u0E07\u0E2A\u0E32\u0E27","\u0E19\u0E32\u0E17\u0E35","\u0E19\u0E32\u0E19","\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25","\u0E19\u0E32\u0E22","\u0E19\u0E32\u0E22\u0E01","\u0E19\u0E32\u0E22\u0E01\u0E2F","\u0E19\u0E32\u0E22\u0E01\u0E40\u0E17\u0E28\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E19\u0E32\u0E22\u0E08\u0E49\u0E32\u0E07","\u0E19\u0E32\u0E22\u0E17\u0E2B\u0E32\u0E23","\u0E19\u0E32\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E19\u0E33","\u0E19\u0E33\u0E21\u0E32","\u0E19\u0E33\u0E44\u0E1B\u0E2A\u0E39\u0E48","\u0E19\u0E33\u0E44\u0E1B\u0E43\u0E0A\u0E49","\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E19\u0E34\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E19\u0E34\u0E15\u0E34\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E19\u0E34\u0E15\u0E34\u0E23\u0E31\u0E10","\u0E19\u0E34\u0E17\u0E23\u0E23\u0E28\u0E01\u0E32\u0E23","\u0E19\u0E34\u0E17\u0E32\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E19\u0E34\u0E19\u0E17\u0E32","\u0E19\u0E34\u0E22\u0E21","\u0E19\u0E34\u0E22\u0E32\u0E21","\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E19\u0E34\u0E2A\u0E34\u0E15","\u0E19\u0E34\u0E48\u0E07","\u0E19\u0E34\u0E48\u0E07\u0E40\u0E09\u0E22","\u0E19\u0E35\u0E49","\u0E19\u0E36\u0E01\u0E16\u0E36\u0E07","\u0E19\u0E42\u0E22\u0E1A\u0E32\u0E22","\u0E19\u0E48\u0E32","\u0E19\u0E48\u0E32\u0E19","\u0E19\u0E48\u0E32\u0E19\u0E19\u0E49\u0E33","\u0E19\u0E48\u0E32\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E19\u0E48\u0E32\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E19\u0E48\u0E32\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E07","\u0E19\u0E49\u0E2D\u0E07\u0E0A\u0E32\u0E22","\u0E19\u0E49\u0E2D\u0E22","\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32","\u0E19\u0E49\u0E2D\u0E22\u0E25\u0E07","\u0E19\u0E49\u0E33","\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21","\u0E19\u0E49\u0E33\u0E1B\u0E23\u0E30\u0E1B\u0E32","\u0E19\u0E49\u0E33\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E19\u0E49\u0E33\u0E1D\u0E19","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01","\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E49\u0E32","\u0E1A\u0E17","\u0E1A\u0E17\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E1A\u0E17\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E1A\u0E17\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E1A\u0E19","\u0E1A\u0E23\u0E23\u0E08\u0E38","\u0E1A\u0E23\u0E23\u0E17\u0E31\u0E14\u0E10\u0E32\u0E19","\u0E1A\u0E23\u0E23\u0E1E\u0E1A\u0E38\u0E23\u0E38\u0E29","\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E22","\u0E1A\u0E23\u0E23\u0E25\u0E38\u0E19\u0E34\u0E15\u0E34\u0E20\u0E32\u0E27\u0E30","\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1A\u0E23\u0E34\u0E1A\u0E17","\u0E1A\u0E23\u0E34\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17","\u0E1A\u0E23\u0E34\u0E2A\u0E38\u0E17\u0E18\u0E34\u0E4C","\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1A\u0E23\u0E34\u0E40\u0E27\u0E13","\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1A\u0E25\u0E39\u0E17\u0E39\u0E18","\u0E1A\u0E25\u0E47\u0E2D\u0E01","\u0E1A\u0E27\u0E0A","\u0E1A\u0E2D","\u0E1A\u0E2D\u0E01","\u0E1A\u0E2D\u0E01\u0E15\u0E48\u0E2D","\u0E1A\u0E2D\u0E23\u0E4C\u0E14","\u0E1A\u0E2D\u0E25","\u0E1A\u0E2D\u0E2A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A\u0E43\u0E0A\u0E49","\u0E1A\u0E31\u0E0D\u0E0A\u0E35","\u0E1A\u0E31\u0E0D\u0E0D\u0E31\u0E15\u0E34","\u0E1A\u0E31\u0E15\u0E23","\u0E1A\u0E31\u0E19","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","\u0E1A\u0E31\u0E19\u0E44\u0E14","\u0E1A\u0E31\u0E27","\u0E1A\u0E31\u0E49\u0E07\u0E44\u0E1F","\u0E1A\u0E32\u0E07","\u0E1A\u0E32\u0E07\u0E04\u0E19","\u0E1A\u0E32\u0E07\u0E23\u0E32\u0E22","\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19","\u0E1A\u0E32\u0E07\u0E41\u0E2B\u0E48\u0E07","\u0E1A\u0E32\u0E14\u0E40\u0E08\u0E47\u0E1A","\u0E1A\u0E32\u0E17","\u0E1A\u0E32\u0E17\u0E20\u0E32\u0E04","\u0E1A\u0E34\u0E14\u0E32","\u0E1A\u0E38\u0E01\u0E23\u0E38\u0E01","\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E1A\u0E38\u0E04\u0E25\u0E32\u0E01\u0E23","\u0E1A\u0E38\u0E04\u0E25\u0E34\u0E01\u0E20\u0E32\u0E1E","\u0E1A\u0E38\u0E0D","\u0E1A\u0E38\u0E15\u0E23","\u0E1A\u0E38\u0E1A","\u0E1A\u0E38\u0E1E\u0E01\u0E32\u0E23\u0E35","\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E1A\u0E48\u0E19","\u0E1A\u0E48\u0E19\u0E27\u0E48\u0E32","\u0E1A\u0E48\u0E2D\u0E22","\u0E1A\u0E48\u0E2D\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E1A\u0E49\u0E32\u0E07","\u0E1A\u0E49\u0E32\u0E19","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1A\u0E4A\u0E2D\u0E1A","\u0E1B\u0E01","\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1B\u0E01\u0E15\u0E34","\u0E1B\u0E01\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E01\u0E41\u0E02\u0E47\u0E07","\u0E1B\u0E0F\u0E34\u0E0D\u0E0D\u0E32","\u0E1B\u0E0F\u0E34\u0E17\u0E34\u0E19","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E1B\u0E0F\u0E34\u0E1A\u0E31\u0E15\u0E34\u0E15\u0E19","\u0E1B\u0E0F\u0E34\u0E23\u0E39\u0E1B","\u0E1B\u0E0F\u0E34\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18","\u0E1B\u0E10\u0E21\u0E20\u0E39\u0E21\u0E34","\u0E1B\u0E19","\u0E1B\u0E19\u0E40\u0E1B\u0E37\u0E49\u0E2D\u0E19","\u0E1B\u0E21","\u0E1B\u0E23\u0E19\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19\u0E20\u0E31\u0E22","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E28\u0E43\u0E0A\u0E49","\u0E1B\u0E23\u0E30\u0E04\u0E2D\u0E07","\u0E1B\u0E23\u0E30\u0E08\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E1B\u0E35","\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E01\u0E23","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E04\u0E21","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E19","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E21\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E0A\u0E38\u0E21","\u0E1B\u0E23\u0E30\u0E13\u0E32\u0E21","\u0E1B\u0E23\u0E30\u0E15\u0E39","\u0E1B\u0E23\u0E30\u0E16\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E23\u0E30\u0E17\u0E31\u0E1A","\u0E1B\u0E23\u0E30\u0E17\u0E49\u0E27\u0E07","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E18\u0E32\u0E19\u0E32\u0E18\u0E34\u0E1A\u0E14\u0E35","\u0E1B\u0E23\u0E30\u0E1E\u0E24\u0E15\u0E34","\u0E1B\u0E23\u0E30\u0E20\u0E32\u0E2A","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E1B\u0E23\u0E30\u0E21\u0E38\u0E02","\u0E1B\u0E23\u0E30\u0E22\u0E38\u0E01\u0E15\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E1A","\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14","\u0E1B\u0E23\u0E30\u0E2B\u0E32\u0E23\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E1B\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19","\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E1B\u0E23\u0E30\u0E40\u0E1E\u0E13\u0E35","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17","\u0E1B\u0E23\u0E30\u0E40\u0E21\u0E34\u0E19","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E04","\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1B\u0E23\u0E31\u0E0A\u0E0D\u0E32","\u0E1B\u0E23\u0E31\u0E1A","\u0E1B\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E27","\u0E1B\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E38\u0E07","\u0E1B\u0E23\u0E32\u0E01\u0E0F","\u0E1B\u0E23\u0E32\u0E0A\u0E0D\u0E4C","\u0E1B\u0E23\u0E32\u0E1A\u0E1B\u0E23\u0E32\u0E21","\u0E1B\u0E23\u0E32\u0E28\u0E08\u0E32\u0E01","\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32","\u0E1B\u0E25\u0E2D\u0E14\u0E20\u0E31\u0E22","\u0E1B\u0E25\u0E2D\u0E21","\u0E1B\u0E25\u0E32","\u0E1B\u0E25\u0E32\u0E22","\u0E1B\u0E25\u0E39\u0E01","\u0E1B\u0E25\u0E39\u0E01\u0E1B\u0E48\u0E32","\u0E1B\u0E25\u0E39\u0E01\u0E1D\u0E31\u0E07","\u0E1B\u0E25\u0E48\u0E2D\u0E22","\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E21\u0E37\u0E2D","\u0E1B\u0E27\u0E07\u0E0A\u0E19","\u0E1B\u0E2D\u0E01","\u0E1B\u0E2D\u0E14","\u0E1B\u0E31\u0E08\u0E08\u0E31\u0E22","\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E1B\u0E31\u0E14","\u0E1B\u0E31\u0E48\u0E19","\u0E1B\u0E32","\u0E1B\u0E32\u0E23\u0E4C\u0E15\u0E35\u0E49","\u0E1B\u0E34\u0E14","\u0E1B\u0E34\u0E14\u0E15\u0E32\u0E22","\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32","\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E1B\u0E34\u0E48\u0E19","\u0E1B\u0E35","\u0E1B\u0E35\u0E01\u0E48\u0E2D\u0E19","\u0E1B\u0E35\u0E07\u0E1A\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1B\u0E35\u0E19","\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48","\u0E1B\u0E38\u0E48\u0E21","\u0E1B\u0E38\u0E4B\u0E22","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32","\u0E1B\u0E39\u0E48\u0E22\u0E48\u0E32\u0E15\u0E32\u0E22\u0E32\u0E22","\u0E1B\u0E48\u0E27\u0E22","\u0E1B\u0E48\u0E32","\u0E1B\u0E49\u0E2D\u0E07","\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19","\u0E1B\u0E49\u0E2D\u0E21","\u0E1B\u0E49\u0E32\u0E22","\u0E1B\u0E49\u0E32\u0E41\u0E14\u0E07","\u0E1B\u0E4A\u0E2D\u0E1B","\u0E1C\u0E21","\u0E1C\u0E25","\u0E1C\u0E25\u0E01\u0E23\u0E30\u0E17\u0E1A","\u0E1C\u0E25\u0E07\u0E32\u0E19","\u0E1C\u0E25\u0E14\u0E35","\u0E1C\u0E25\u0E15\u0E2D\u0E1A\u0E41\u0E17\u0E19","\u0E1C\u0E25\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E1C\u0E25\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E1E\u0E25\u0E2D\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E1C\u0E25\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E1C\u0E25\u0E31\u0E01","\u0E1C\u0E25\u0E31\u0E01\u0E14\u0E31\u0E19","\u0E1C\u0E25\u0E34\u0E15","\u0E1C\u0E25\u0E40\u0E2A\u0E35\u0E22","\u0E1C\u0E25\u0E44\u0E21\u0E49","\u0E1C\u0E2A\u0E21\u0E1C\u0E2A\u0E32\u0E19","\u0E1C\u0E31\u0E01","\u0E1C\u0E31\u0E07","\u0E1C\u0E34","\u0E1C\u0E34\u0E14","\u0E1C\u0E34\u0E14\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1C\u0E34\u0E14\u0E17\u0E32\u0E07","\u0E1C\u0E34\u0E14\u0E17\u0E35\u0E48","\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E1C\u0E35","\u0E1C\u0E39\u0E01","\u0E1C\u0E39\u0E01\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19","\u0E1C\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E01\u0E23\u0E30\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E01\u0E33\u0E2B\u0E19\u0E14","\u0E1C\u0E39\u0E49\u0E02\u0E31\u0E1A\u0E02\u0E35\u0E48","\u0E1C\u0E39\u0E49\u0E02\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E04\u0E19","\u0E1C\u0E39\u0E49\u0E04\u0E49\u0E32","\u0E1C\u0E39\u0E49\u0E0A\u0E19\u0E30","\u0E1C\u0E39\u0E49\u0E0A\u0E32\u0E22","\u0E1C\u0E39\u0E49\u0E0A\u0E35\u0E49\u0E02\u0E32\u0E14","\u0E1C\u0E39\u0E49\u0E0A\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E0B\u0E37\u0E49\u0E2D","\u0E1C\u0E39\u0E49\u0E14\u0E39","\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25","\u0E1C\u0E39\u0E49\u0E15\u0E31\u0E14\u0E2A\u0E34\u0E19","\u0E1C\u0E39\u0E49\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21","\u0E1C\u0E39\u0E49\u0E15\u0E49\u0E2D\u0E07\u0E2B\u0E32","\u0E1C\u0E39\u0E49\u0E17\u0E23\u0E07","\u0E1C\u0E39\u0E49\u0E17\u0E33","\u0E1C\u0E39\u0E49\u0E19\u0E33","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E2B\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E1A\u0E23\u0E34\u0E42\u0E20\u0E04","\u0E1C\u0E39\u0E49\u0E1A\u0E31\u0E0D\u0E0A\u0E32","\u0E1C\u0E39\u0E49\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E1C\u0E39\u0E49\u0E1B\u0E48\u0E27\u0E22","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E1C\u0E39\u0E49\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E1C\u0E39\u0E49\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E1C\u0E39\u0E49\u0E22\u0E37\u0E21","\u0E1C\u0E39\u0E49\u0E23\u0E39\u0E49","\u0E1C\u0E39\u0E49\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E1C\u0E39\u0E49\u0E25\u0E35\u0E49\u0E20\u0E31\u0E22","\u0E1C\u0E39\u0E49\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E1C\u0E39\u0E49\u0E2A\u0E37\u0E1A\u0E2A\u0E31\u0E19\u0E14\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E2B\u0E0D\u0E34\u0E07","\u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23","\u0E1C\u0E39\u0E49\u0E2D\u0E37\u0E48\u0E19","\u0E1C\u0E39\u0E49\u0E2D\u0E48\u0E32\u0E19","\u0E1C\u0E39\u0E49\u0E40\u0E0A\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E12\u0E48\u0E32","\u0E1C\u0E39\u0E49\u0E40\u0E22\u0E32\u0E27\u0E4C","\u0E1C\u0E39\u0E49\u0E40\u0E2A\u0E19\u0E2D","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19","\u0E1C\u0E39\u0E49\u0E41\u0E17\u0E19\u0E23\u0E32\u0E29\u0E0E\u0E23","\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49","\u0E1C\u0E39\u0E49\u0E43\u0E14","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E0D\u0E48","\u0E1C\u0E39\u0E49\u0E43\u0E2B\u0E49","\u0E1C\u0E48\u0E2D\u0E19","\u0E1C\u0E48\u0E2D\u0E19\u0E0A\u0E33\u0E23\u0E30","\u0E1C\u0E48\u0E32\u0E15\u0E31\u0E14","\u0E1C\u0E48\u0E32\u0E19","\u0E1C\u0E48\u0E32\u0E19\u0E23\u0E32\u0E04\u0E32","\u0E1C\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E02\u0E32\u0E27\u0E21\u0E49\u0E32","\u0E1C\u0E49\u0E32\u0E0B\u0E34\u0E48\u0E19","\u0E1C\u0E49\u0E32\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07","\u0E1C\u0E49\u0E32\u0E44\u0E2B\u0E21","\u0E1D\u0E19","\u0E1D\u0E31\u0E48\u0E07","\u0E1D\u0E32\u0E01","\u0E1D\u0E32\u0E22","\u0E1D\u0E36\u0E01","\u0E1D\u0E36\u0E01\u0E07\u0E32\u0E19","\u0E1D\u0E36\u0E01\u0E1D\u0E19","\u0E1D\u0E36\u0E01\u0E2D\u0E1A\u0E23\u0E21","\u0E1D\u0E37\u0E19\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E1D\u0E38\u0E48\u0E19","\u0E1D\u0E48\u0E32","\u0E1D\u0E48\u0E32\u0E1D\u0E37\u0E19","\u0E1D\u0E48\u0E32\u0E22","\u0E1D\u0E48\u0E32\u0E22\u0E04\u0E49\u0E32\u0E19","\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E19","\u0E1E\u0E07\u0E29\u0E4C","\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E1E\u0E1A","\u0E1E\u0E22\u0E32\u0E01\u0E23\u0E13\u0E4C\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E1E\u0E22\u0E32\u0E19","\u0E1E\u0E22\u0E32\u0E22\u0E32\u0E21","\u0E1E\u0E23\u0E23\u0E04","\u0E1E\u0E23\u0E30","\u0E1E\u0E23\u0E30\u0E04\u0E38\u0E13","\u0E1E\u0E23\u0E30\u0E21\u0E2B\u0E32\u0E01\u0E29\u0E31\u0E15\u0E23\u0E34\u0E22\u0E4C","\u0E1E\u0E23\u0E30\u0E23\u0E32\u0E0A\u0E27\u0E31\u0E07","\u0E1E\u0E23\u0E30\u0E2A\u0E07\u0E06\u0E4C","\u0E1E\u0E23\u0E30\u0E2D\u0E07\u0E04\u0E4C","\u0E1E\u0E23\u0E32\u0E01","\u0E1E\u0E23\u0E49\u0E2D\u0E21","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E1A","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E2B\u0E19\u0E49\u0E32","\u0E1E\u0E24\u0E15\u0E34","\u0E1E\u0E24\u0E15\u0E34\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E24\u0E2B\u0E31\u0E2A\u0E1A\u0E14\u0E35","\u0E1E\u0E25","\u0E1E\u0E25\u0E30","\u0E1E\u0E25\u0E32\u0E14","\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E25\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E1E\u0E27\u0E01","\u0E1E\u0E27\u0E01\u0E1E\u0E49\u0E2D\u0E07","\u0E1E\u0E27\u0E01\u0E40\u0E23\u0E32","\u0E1E\u0E2D","\u0E1E\u0E2D\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13","\u0E1E\u0E2D\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E1E\u0E2D\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E1E\u0E2D\u0E43\u0E08","\u0E1E\u0E31\u0E01","\u0E1E\u0E31\u0E01\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07","\u0E1E\u0E31\u0E07","\u0E1E\u0E31\u0E12\u0E19\u0E32","\u0E1E\u0E31\u0E19\u0E18\u0E01\u0E23\u0E13\u0E35","\u0E1E\u0E32","\u0E1E\u0E32\u0E14\u0E2B\u0E31\u0E27","\u0E1E\u0E32\u0E27\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E1E\u0E34\u0E08\u0E32\u0E23\u0E13\u0E32","\u0E1E\u0E34\u0E18\u0E35","\u0E1E\u0E34\u0E19\u0E31\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32","\u0E1E\u0E34\u0E1E\u0E32\u0E17","\u0E1E\u0E34\u0E1E\u0E34\u0E18\u0E20\u0E31\u0E13\u0E11\u0E4C","\u0E1E\u0E34\u0E21\u0E1E\u0E4C","\u0E1E\u0E34\u0E2A\u0E39\u0E08\u0E19\u0E4C","\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E1E\u0E35\u0E23\u0E30\u0E21\u0E34\u0E14","\u0E1E\u0E35\u0E48","\u0E1E\u0E35\u0E48\u0E0A\u0E32\u0E22","\u0E1E\u0E35\u0E48\u0E19\u0E49\u0E2D\u0E07","\u0E1E\u0E35\u0E48\u0E2A\u0E32\u0E27","\u0E1E\u0E36\u0E07","\u0E1E\u0E36\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E07\u0E04\u0E4C","\u0E1E\u0E36\u0E48\u0E07","\u0E1E\u0E36\u0E48\u0E07\u0E1E\u0E32","\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48","\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19","\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E1E\u0E38\u0E17\u0E18\u0E21\u0E32\u0E21\u0E01\u0E30","\u0E1E\u0E38\u0E17\u0E18\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E1E\u0E38\u0E18","\u0E1E\u0E38\u0E48\u0E07","\u0E1E\u0E39\u0E14","\u0E1E\u0E39\u0E14\u0E04\u0E38\u0E22","\u0E1E\u0E39\u0E14\u0E08\u0E32","\u0E1E\u0E39\u0E14\u0E27\u0E48\u0E32","\u0E1E\u0E39\u0E14\u0E41\u0E17\u0E23\u0E01","\u0E1E\u0E48\u0E19","\u0E1E\u0E48\u0E2D","\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32","\u0E1E\u0E48\u0E2D\u0E41\u0E21\u0E48","\u0E1E\u0E49\u0E19","\u0E1F\u0E23\u0E35","\u0E1F\u0E31\u0E07","\u0E1F\u0E31\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E1F\u0E32\u0E2A\u0E0B\u0E34\u0E2A\u0E15\u0E4C","\u0E1F\u0E34\u0E25\u0E4C\u0E21","\u0E1F\u0E38\u0E15\u0E1A\u0E2D\u0E25","\u0E1F\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E23\u0E49\u0E2D\u0E07","\u0E1F\u0E49\u0E2D\u0E07\u0E28\u0E32\u0E25","\u0E1F\u0E49\u0E2D\u0E07\u0E2B\u0E22\u0E48\u0E32","\u0E1F\u0E49\u0E32","\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E20\u0E31\u0E22","\u0E20\u0E31\u0E22\u0E1E\u0E34\u0E1A\u0E31\u0E15\u0E34","\u0E20\u0E32","\u0E20\u0E32\u0E04","\u0E20\u0E32\u0E04\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A","\u0E20\u0E32\u0E04\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E32\u0E04\u0E23\u0E31\u0E10","\u0E20\u0E32\u0E04\u0E2A\u0E19\u0E32\u0E21","\u0E20\u0E32\u0E04\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E20\u0E32\u0E04\u0E35","\u0E20\u0E32\u0E04\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E20\u0E32\u0E04\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E20\u0E32\u0E04\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E20\u0E32\u0E04\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E0A\u0E19\u0E30\u0E14\u0E34\u0E19\u0E40\u0E1C\u0E32","\u0E20\u0E32\u0E1E","\u0E20\u0E32\u0E1E\u0E16\u0E48\u0E32\u0E22","\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21","\u0E20\u0E32\u0E1E\u0E27\u0E32\u0E14","\u0E20\u0E32\u0E22\u0E19\u0E2D\u0E01","\u0E20\u0E32\u0E22\u0E2B\u0E25\u0E31\u0E07","\u0E20\u0E32\u0E22\u0E43\u0E15\u0E49","\u0E20\u0E32\u0E22\u0E43\u0E19","\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08","\u0E20\u0E32\u0E23\u0E30","\u0E20\u0E32\u0E27\u0E30","\u0E20\u0E32\u0E29\u0E32","\u0E20\u0E32\u0E29\u0E32\u0E16\u0E34\u0E48\u0E19","\u0E20\u0E32\u0E29\u0E32\u0E2D\u0E31\u0E07\u0E01\u0E24\u0E29","\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22","\u0E20\u0E32\u0E29\u0E35","\u0E20\u0E32\u0E29\u0E35\u0E2D\u0E32\u0E01\u0E23","\u0E20\u0E39\u0E21\u0E34","\u0E20\u0E39\u0E21\u0E34\u0E1B\u0E31\u0E0D\u0E0D\u0E32","\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04","\u0E20\u0E39\u0E21\u0E34\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E20\u0E39\u0E21\u0E34\u0E43\u0E08","\u0E20\u0E39\u0E40\u0E02\u0E32","\u0E21\u0E01\u0E23\u0E32\u0E04\u0E21","\u0E21\u0E14","\u0E21\u0E15\u0E34","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E19\u0E38\u0E29\u0E22\u0E4C","\u0E21\u0E23\u0E14\u0E01","\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E17\u0E22\u0E32\u0E25\u0E31\u0E22","\u0E21\u0E2D\u0E07","\u0E21\u0E2D\u0E07\u0E02\u0E49\u0E32\u0E21","\u0E21\u0E2D\u0E07\u0E27\u0E48\u0E32","\u0E21\u0E2D\u0E07\u0E40\u0E2B\u0E47\u0E19","\u0E21\u0E2D\u0E07\u0E42\u0E25\u0E01","\u0E21\u0E2D\u0E1A","\u0E21\u0E2D\u0E1A\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E2D\u0E1A\u0E43\u0E2B\u0E49","\u0E21\u0E2D\u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E44\u0E0B\u0E04\u0E4C","\u0E21\u0E31\u0E01","\u0E21\u0E31\u0E18\u0E22\u0E21\u0E28\u0E36\u0E01\u0E29\u0E32\u0E15\u0E2D\u0E19\u0E15\u0E49\u0E19","\u0E21\u0E31\u0E19","\u0E21\u0E31\u0E48\u0E19\u0E04\u0E07","\u0E21\u0E31\u0E48\u0E27","\u0E21\u0E31\u0E49\u0E07","\u0E21\u0E32","\u0E21\u0E32\u0E01","\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32","\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19","\u0E21\u0E32\u0E08\u0E32\u0E01","\u0E21\u0E32\u0E15\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E01\u0E32\u0E23","\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19","\u0E21\u0E32\u0E15\u0E23\u0E32","\u0E21\u0E32\u0E16\u0E36\u0E07","\u0E21\u0E32\u0E22\u0E14\u0E4C","\u0E21\u0E32\u0E23\u0E14\u0E32","\u0E21\u0E32\u0E23\u0E22\u0E32\u0E17","\u0E21\u0E32\u0E40\u0E25\u0E40\u0E0B\u0E35\u0E22","\u0E21\u0E32\u0E42\u0E14\u0E22\u0E15\u0E25\u0E2D\u0E14","\u0E21\u0E34","\u0E21\u0E34\u0E09\u0E30\u0E19\u0E31\u0E49\u0E19","\u0E21\u0E34\u0E15\u0E23","\u0E21\u0E34\u0E15\u0E23\u0E20\u0E32\u0E1E","\u0E21\u0E34\u0E15\u0E34","\u0E21\u0E34\u0E16\u0E38\u0E19\u0E32\u0E22\u0E19","\u0E21\u0E34\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E21\u0E35","\u0E21\u0E35\u0E04\u0E14\u0E35","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E34\u0E14","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49","\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22","\u0E21\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D","\u0E21\u0E35\u0E14","\u0E21\u0E35\u0E19\u0E32\u0E04\u0E21","\u0E21\u0E35\u0E1A\u0E17\u0E1A\u0E32\u0E17","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E20\u0E32\u0E1E","\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E21\u0E35\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E21\u0E35\u0E1C\u0E25","\u0E21\u0E35\u0E21","\u0E21\u0E35\u0E21\u0E39\u0E25","\u0E21\u0E35\u0E23\u0E30\u0E1A\u0E1A","\u0E21\u0E35\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E21\u0E35\u0E25\u0E39\u0E01","\u0E21\u0E35\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E21\u0E35\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E21\u0E35\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E21\u0E35\u0E2A\u0E48\u0E27\u0E19","\u0E21\u0E35\u0E2D\u0E32\u0E22\u0E38","\u0E21\u0E35\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E21\u0E35\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E21\u0E35\u0E40\u0E07\u0E34\u0E19","\u0E21\u0E35\u0E40\u0E14\u0E35\u0E22","\u0E21\u0E35\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E21\u0E35\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E21\u0E35\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E21\u0E35\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E21\u0E35\u0E42\u0E17\u0E29","\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E21\u0E37\u0E2D","\u0E21\u0E37\u0E2D\u0E2A\u0E2D\u0E07","\u0E21\u0E38\u0E21","\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07","\u0E21\u0E38\u0E48\u0E07","\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32","\u0E21\u0E49\u0E32","\u0E21\u0E49\u0E32\u0E19\u0E31\u0E48\u0E07","\u0E22\u0E01","\u0E22\u0E01\u0E15\u0E31\u0E27","\u0E22\u0E01\u0E21\u0E37\u0E2D","\u0E22\u0E01\u0E22\u0E48\u0E2D\u0E07","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01","\u0E22\u0E2D\u0E14","\u0E22\u0E2D\u0E21","\u0E22\u0E2D\u0E21\u0E04\u0E27\u0E32\u0E21","\u0E22\u0E2D\u0E21\u0E23\u0E31\u0E1A","\u0E22\u0E30","\u0E22\u0E31\u0E01\u0E22\u0E2D\u0E01","\u0E22\u0E31\u0E07","\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19","\u0E22\u0E31\u0E07\u0E04\u0E07","\u0E22\u0E31\u0E07\u0E0A\u0E35\u0E1E","\u0E22\u0E31\u0E07\u0E21\u0E35","\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48","\u0E22\u0E31\u0E07\u0E44\u0E07","\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19","\u0E22\u0E32\u0E01","\u0E22\u0E32\u0E01\u0E08\u0E19","\u0E22\u0E32\u0E01\u0E44\u0E23\u0E49","\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E22\u0E32\u0E21","\u0E22\u0E32\u0E22","\u0E22\u0E32\u0E22\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E22\u0E32\u0E27","\u0E22\u0E32\u0E41\u0E1C\u0E19\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","\u0E22\u0E34\u0E19\u0E22\u0E2D\u0E21","\u0E22\u0E34\u0E48\u0E07","\u0E22\u0E36\u0E14","\u0E22\u0E36\u0E14\u0E16\u0E37\u0E2D","\u0E22\u0E37\u0E19","\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19","\u0E22\u0E37\u0E21","\u0E22\u0E37\u0E48\u0E19","\u0E22\u0E37\u0E48\u0E19\u0E04\u0E33\u0E02\u0E2D","\u0E22\u0E38\u0E04","\u0E22\u0E38\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21","\u0E22\u0E38\u0E1A","\u0E22\u0E38\u0E1A\u0E2A\u0E20\u0E32","\u0E22\u0E38\u0E48\u0E07","\u0E22\u0E39","\u0E22\u0E42\u0E2A\u0E18\u0E23","\u0E22\u0E48\u0E2D","\u0E22\u0E48\u0E2D\u0E22","\u0E22\u0E48\u0E32","\u0E22\u0E48\u0E32\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E49\u0E2D\u0E19","\u0E22\u0E49\u0E32\u0E22","\u0E22\u0E49\u0E32\u0E22\u0E2D\u0E2D\u0E01","\u0E22\u0E49\u0E33","\u0E23\u0E13\u0E23\u0E07\u0E04\u0E4C","\u0E23\u0E14\u0E19\u0E49\u0E33\u0E14\u0E33\u0E2B\u0E31\u0E27","\u0E23\u0E16","\u0E23\u0E16\u0E08\u0E31\u0E01\u0E23\u0E22\u0E32\u0E19\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E15\u0E34\u0E14","\u0E23\u0E16\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E23\u0E16\u0E22\u0E19\u0E15\u0E4C","\u0E23\u0E16\u0E2A\u0E2D\u0E07\u0E41\u0E16\u0E27","\u0E23\u0E16\u0E42\u0E14\u0E22\u0E2A\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E17\u0E32\u0E07","\u0E23\u0E27\u0E14\u0E40\u0E23\u0E47\u0E27","\u0E23\u0E27\u0E1A\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21","\u0E23\u0E27\u0E21\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27","\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27\u0E01\u0E31\u0E19","\u0E23\u0E27\u0E21\u0E16\u0E36\u0E07","\u0E23\u0E27\u0E21\u0E17\u0E31\u0E49\u0E07","\u0E23\u0E27\u0E21\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E23\u0E2A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E2B\u0E31\u0E2A","\u0E23\u0E2D","\u0E23\u0E2D\u0E07","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07","\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A","\u0E23\u0E2D\u0E07\u0E40\u0E17\u0E49\u0E32","\u0E23\u0E2D\u0E1A","\u0E23\u0E2D\u0E1A\u0E14\u0E49\u0E32\u0E19","\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27","\u0E23\u0E2D\u0E22","\u0E23\u0E2D\u0E22\u0E23\u0E49\u0E32\u0E27","\u0E23\u0E30\u0E14\u0E21\u0E17\u0E38\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E31\u0E49\u0E19","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E0A\u0E32\u0E15\u0E34","\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01","\u0E23\u0E30\u0E1A\u0E1A","\u0E23\u0E30\u0E1A\u0E2D\u0E1A","\u0E23\u0E30\u0E1A\u0E32\u0E22","\u0E23\u0E30\u0E1A\u0E38","\u0E23\u0E30\u0E1A\u0E38\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E30\u0E21\u0E31\u0E14\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32","\u0E23\u0E30\u0E27\u0E31\u0E07","\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u0E23\u0E30\u0E40\u0E1A\u0E35\u0E22\u0E1A","\u0E23\u0E31\u0E01","\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E23\u0E31\u0E01\u0E29\u0E32\u0E42\u0E23\u0E04","\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E23\u0E31\u0E07\u0E40\u0E01\u0E35\u0E22\u0E08","\u0E23\u0E31\u0E07\u0E41\u0E01","\u0E23\u0E31\u0E0A\u0E01\u0E32\u0E25","\u0E23\u0E31\u0E10","\u0E23\u0E31\u0E10\u0E18\u0E23\u0E23\u0E21\u0E19\u0E39\u0E0D","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25","\u0E23\u0E31\u0E10\u0E1A\u0E32\u0E25\u0E1C\u0E2A\u0E21","\u0E23\u0E31\u0E10\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E23\u0E31\u0E10\u0E2A\u0E20\u0E32","\u0E23\u0E31\u0E10\u0E40\u0E14\u0E35\u0E48\u0E22\u0E27","\u0E23\u0E31\u0E15\u0E19\u0E42\u0E01\u0E2A\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E23\u0E31\u0E15\u0E19\u0E4C","\u0E23\u0E31\u0E1A","\u0E23\u0E31\u0E1A\u0E04\u0E37\u0E19","\u0E23\u0E31\u0E1A\u0E07\u0E32\u0E19","\u0E23\u0E31\u0E1A\u0E1A\u0E23\u0E34\u0E08\u0E32\u0E04","\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14","\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A","\u0E23\u0E31\u0E1A\u0E1F\u0E31\u0E07","\u0E23\u0E31\u0E1A\u0E20\u0E32\u0E23\u0E30","\u0E23\u0E31\u0E1A\u0E21\u0E23\u0E14\u0E01","\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D","\u0E23\u0E31\u0E1A\u0E23\u0E2D\u0E07","\u0E23\u0E31\u0E1A\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E31\u0E1A\u0E2A\u0E32\u0E23\u0E20\u0E32\u0E1E","\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19","\u0E23\u0E31\u0E1A\u0E40\u0E0A\u0E34\u0E0D","\u0E23\u0E31\u0E1A\u0E40\u0E2B\u0E21\u0E32","\u0E23\u0E31\u0E1A\u0E42\u0E17\u0E29","\u0E23\u0E31\u0E1A\u0E44\u0E14\u0E49","\u0E23\u0E31\u0E2A","\u0E23\u0E31\u0E2A\u0E40\u0E0B\u0E35\u0E22","\u0E23\u0E31\u0E48\u0E27\u0E44\u0E2B\u0E25","\u0E23\u0E31\u0E49\u0E27","\u0E23\u0E32\u0E01","\u0E23\u0E32\u0E01\u0E10\u0E32\u0E19","\u0E23\u0E32\u0E04\u0E32","\u0E23\u0E32\u0E04\u0E32\u0E15\u0E01","\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25","\u0E23\u0E32\u0E0A","\u0E23\u0E32\u0E0A\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E0A\u0E01\u0E34\u0E08\u0E08\u0E32\u0E19\u0E38\u0E40\u0E1A\u0E01\u0E29\u0E32","\u0E23\u0E32\u0E0A\u0E1E\u0E34\u0E18\u0E35","\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E23\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19","\u0E23\u0E32\u0E22\u0E08\u0E48\u0E32\u0E22","\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D","\u0E23\u0E32\u0E22\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E23\u0E32\u0E22\u0E1B\u0E35","\u0E23\u0E32\u0E22\u0E23\u0E31\u0E1A","\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49","\u0E23\u0E32\u0E27","\u0E23\u0E33","\u0E23\u0E34","\u0E23\u0E34\u0E1A\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C\u0E2A\u0E34\u0E19","\u0E23\u0E34\u0E21","\u0E23\u0E34\u0E21\u0E15\u0E25\u0E34\u0E48\u0E07","\u0E23\u0E34\u0E21\u0E16\u0E19\u0E19","\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E23\u0E35\u0E1A","\u0E23\u0E35\u0E1A\u0E14\u0E48\u0E27\u0E19","\u0E23\u0E35\u0E22\u0E4C\u0E1A\u0E19","\u0E23\u0E35\u0E27\u0E34\u0E27","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A","\u0E23\u0E35\u0E44\u0E0B\u0E40\u0E04\u0E34\u0E25","\u0E23\u0E37\u0E49\u0E2D","\u0E23\u0E38\u0E01\u0E25\u0E49\u0E33","\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07","\u0E23\u0E38\u0E21","\u0E23\u0E38\u0E48\u0E19","\u0E23\u0E38\u0E48\u0E19\u0E1E\u0E35\u0E48","\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48","\u0E23\u0E39","\u0E23\u0E39\u0E1B","\u0E23\u0E39\u0E1B\u0E18\u0E23\u0E23\u0E21","\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A","\u0E23\u0E39\u0E49","\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01","\u0E23\u0E39\u0E49\u0E21\u0E32\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E33\u0E19\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E2A\u0E36\u0E01","\u0E23\u0E39\u0E49\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E23\u0E48\u0E27\u0E21","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E1A","\u0E23\u0E48\u0E27\u0E21\u0E07\u0E32\u0E19","\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D","\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22","\u0E23\u0E48\u0E27\u0E21\u0E41\u0E23\u0E07\u0E23\u0E48\u0E27\u0E21\u0E43\u0E08","\u0E23\u0E48\u0E27\u0E21\u0E43\u0E19","\u0E23\u0E48\u0E32\u0E07","\u0E23\u0E48\u0E32\u0E07\u0E01\u0E32\u0E22","\u0E23\u0E48\u0E33\u0E23\u0E27\u0E22\u0E1C\u0E34\u0E14\u0E1B\u0E01\u0E15\u0E34","\u0E23\u0E49\u0E2D\u0E07","\u0E23\u0E49\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E02\u0E4C","\u0E23\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E23\u0E49\u0E2D\u0E07\u0E44\u0E2B\u0E49","\u0E23\u0E49\u0E2D\u0E19","\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30","\u0E23\u0E49\u0E32\u0E19","\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E23\u0E49\u0E32\u0E22","\u0E23\u0E49\u0E32\u0E22\u0E41\u0E23\u0E07","\u0E23\u0E49\u0E32\u0E27","\u0E24\u0E14\u0E39\u0E1D\u0E19","\u0E25\u0E07","\u0E25\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E17\u0E38\u0E19","\u0E25\u0E07\u0E19\u0E32\u0E21","\u0E25\u0E07\u0E21\u0E15\u0E34","\u0E25\u0E07\u0E21\u0E37\u0E2D","\u0E25\u0E07\u0E21\u0E37\u0E2D\u0E17\u0E33","\u0E25\u0E07\u0E25\u0E32\u0E22\u0E21\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D","\u0E25\u0E07\u0E41\u0E02\u0E01","\u0E25\u0E07\u0E42\u0E17\u0E29","\u0E25\u0E14","\u0E25\u0E14\u0E23\u0E32\u0E04\u0E32","\u0E25\u0E14\u0E25\u0E07","\u0E25\u0E1A","\u0E25\u0E1A\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E1A\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E27\u0E07","\u0E25\u0E2D\u0E01","\u0E25\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07","\u0E25\u0E2D\u0E07\u0E14\u0E39","\u0E25\u0E2D\u0E22","\u0E25\u0E2D\u0E22\u0E01\u0E23\u0E30\u0E17\u0E07","\u0E25\u0E2D\u0E22\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E30","\u0E25\u0E30\u0E04\u0E23","\u0E25\u0E30\u0E04\u0E23\u0E43\u0E19","\u0E25\u0E30\u0E17\u0E34\u0E49\u0E07","\u0E25\u0E30\u0E2D\u0E2D\u0E07\u0E1D\u0E19","\u0E25\u0E30\u0E40\u0E21\u0E34\u0E14","\u0E25\u0E30\u0E40\u0E25\u0E22","\u0E25\u0E30\u0E40\u0E27\u0E49\u0E19","\u0E25\u0E31\u0E01\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C","\u0E25\u0E31\u0E01\u0E29\u0E13\u0E30","\u0E25\u0E31\u0E07\u0E40\u0E25","\u0E25\u0E31\u0E17\u0E18\u0E34","\u0E25\u0E31\u0E1A","\u0E25\u0E31\u0E1A\u0E41\u0E25","\u0E25\u0E32\u0E07\u0E2A\u0E32\u0E14","\u0E25\u0E32\u0E19","\u0E25\u0E32\u0E19\u0E08\u0E2D\u0E14\u0E23\u0E16","\u0E25\u0E32\u0E21","\u0E25\u0E32\u0E22","\u0E25\u0E32\u0E27","\u0E25\u0E32\u0E2D\u0E2D\u0E01","\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E25\u0E33\u0E15\u0E49\u0E19","\u0E25\u0E33\u0E1A\u0E32\u0E01","\u0E25\u0E34\u0E07\u0E01\u0E4C","\u0E25\u0E35","\u0E25\u0E37\u0E21","\u0E25\u0E38\u0E07","\u0E25\u0E38\u0E07\u0E2A\u0E21\u0E32\u0E19","\u0E25\u0E39\u0E01","\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32","\u0E25\u0E39\u0E01\u0E08\u0E49\u0E32\u0E07","\u0E25\u0E39\u0E01\u0E0A\u0E32\u0E22","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25","\u0E25\u0E39\u0E01\u0E28\u0E34\u0E29\u0E22\u0E4C","\u0E25\u0E39\u0E01\u0E2A\u0E32\u0E27","\u0E25\u0E39\u0E01\u0E2B\u0E25\u0E32\u0E19","\u0E25\u0E47\u0E2D\u0E01","\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E25\u0E48\u0E27\u0E07\u0E2B\u0E19\u0E49\u0E32","\u0E25\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32","\u0E25\u0E48\u0E32\u0E0A\u0E49\u0E32","\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14","\u0E25\u0E49\u0E19","\u0E25\u0E49\u0E21","\u0E25\u0E49\u0E27\u0E19","\u0E25\u0E49\u0E2D\u0E40\u0E25\u0E35\u0E22\u0E19","\u0E25\u0E49\u0E32","\u0E25\u0E49\u0E32\u0E07","\u0E25\u0E49\u0E32\u0E07\u0E08\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E19","\u0E25\u0E49\u0E32\u0E2A\u0E21\u0E31\u0E22","\u0E27\u0E07","\u0E27\u0E07\u0E43\u0E19","\u0E27\u0E08\u0E30","\u0E27\u0E2B\u0E32","\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E27\u0E31\u0E14","\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E27\u0E31\u0E19","\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48","\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49","\u0E27\u0E31\u0E19\u0E1E\u0E23\u0E30","\u0E27\u0E31\u0E19\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E27\u0E31\u0E19\u0E2B\u0E22\u0E38\u0E14","\u0E27\u0E31\u0E19\u0E2B\u0E25\u0E31\u0E07","\u0E27\u0E31\u0E19\u0E40\u0E01\u0E34\u0E14","\u0E27\u0E31\u0E22","\u0E27\u0E31\u0E22\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E27\u0E31\u0E22\u0E23\u0E38\u0E48\u0E19","\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01","\u0E27\u0E31\u0E22\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E27\u0E31\u0E2A\u0E14\u0E38","\u0E27\u0E32\u0E07","\u0E27\u0E32\u0E07\u0E22\u0E32\u0E1E\u0E34\u0E29","\u0E27\u0E32\u0E07\u0E41\u0E1C\u0E19","\u0E27\u0E32\u0E08\u0E32","\u0E27\u0E32\u0E14","\u0E27\u0E32\u0E22","\u0E27\u0E32\u0E23\u0E30","\u0E27\u0E34\u0E01\u0E24\u0E15","\u0E27\u0E34\u0E01\u0E34","\u0E27\u0E34\u0E08\u0E31\u0E22","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E0D\u0E32\u0E13","\u0E27\u0E34\u0E08\u0E32\u0E23\u0E13\u0E4C","\u0E27\u0E34\u0E0A\u0E32","\u0E27\u0E34\u0E0A\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E0A\u0E32\u0E0A\u0E35\u0E1E","\u0E27\u0E34\u0E14\u0E35\u0E42\u0E2D","\u0E27\u0E34\u0E16\u0E35","\u0E27\u0E34\u0E16\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E27\u0E34\u0E16\u0E35\u0E1B\u0E23\u0E30\u0E0A\u0E32","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E19\u0E34\u0E1E\u0E19\u0E18\u0E4C","\u0E27\u0E34\u0E17\u0E22\u0E32\u0E28\u0E32\u0E2A\u0E15\u0E23\u0E4C","\u0E27\u0E34\u0E18\u0E35","\u0E27\u0E34\u0E18\u0E35\u0E01\u0E32\u0E23","\u0E27\u0E34\u0E18\u0E35\u0E17\u0E33","\u0E27\u0E34\u0E18\u0E35\u0E43\u0E0A\u0E49","\u0E27\u0E34\u0E19\u0E31\u0E22","\u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22","\u0E27\u0E34\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C","\u0E27\u0E34\u0E48\u0E07","\u0E27\u0E34\u0E48\u0E07\u0E23\u0E32\u0E27","\u0E27\u0E34\u0E48\u0E07\u0E2B\u0E19\u0E35","\u0E27\u0E38\u0E48\u0E19\u0E27\u0E32\u0E22","\u0E27\u0E48\u0E32","\u0E27\u0E48\u0E32\u0E01\u0E32\u0E23","\u0E27\u0E48\u0E32\u0E07","\u0E27\u0E48\u0E32\u0E14\u0E49\u0E27\u0E22","\u0E27\u0E48\u0E32\u0E17\u0E35\u0E48","\u0E27\u0E48\u0E32\u0E22\u0E19\u0E49\u0E33","\u0E28\u0E23\u0E31\u0E17\u0E18\u0E32","\u0E28\u0E23\u0E35","\u0E28\u0E23\u0E35\u0E2A\u0E33\u0E42\u0E23\u0E07","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C","\u0E28\u0E31\u0E01\u0E14\u0E34\u0E4C\u0E28\u0E23\u0E35","\u0E28\u0E31\u0E01\u0E22\u0E20\u0E32\u0E1E","\u0E28\u0E32\u0E25","\u0E28\u0E32\u0E25\u0E0E\u0E35\u0E01\u0E32","\u0E28\u0E32\u0E25\u0E17\u0E2B\u0E32\u0E23","\u0E28\u0E32\u0E25\u0E1B\u0E01\u0E04\u0E23\u0E2D\u0E07","\u0E28\u0E32\u0E25\u0E32","\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07","\u0E28\u0E32\u0E2A\u0E19\u0E32","\u0E28\u0E32\u0E2A\u0E19\u0E39\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E01","\u0E28\u0E34\u0E25\u0E1B\u0E30","\u0E28\u0E34\u0E25\u0E1B\u0E34\u0E19","\u0E28\u0E34\u0E25\u0E32","\u0E28\u0E35\u0E25\u0E18\u0E23\u0E23\u0E21","\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E28\u0E38\u0E01\u0E23\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C","\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E23\u0E27\u0E21","\u0E2A\u0E01\u0E1B\u0E23\u0E01","\u0E2A\u0E01\u0E38\u0E25","\u0E2A\u0E04\u0E1A","\u0E2A\u0E07\u0E01\u0E23\u0E32\u0E19\u0E15\u0E4C","\u0E2A\u0E07\u0E04\u0E23\u0E32\u0E21","\u0E2A\u0E07\u0E06\u0E4C","\u0E2A\u0E07\u0E1A","\u0E2A\u0E07\u0E1A\u0E2A\u0E38\u0E02","\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E2A\u0E14","\u0E2A\u0E14\u0E43\u0E2A","\u0E2A\u0E15\u0E23\u0E35","\u0E2A\u0E15\u0E34\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E15\u0E34\u0E4A\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C","\u0E2A\u0E16\u0E32\u0E19","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E07\u0E2A\u0E38\u0E25","\u0E2A\u0E16\u0E32\u0E19\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48","\u0E2A\u0E16\u0E32\u0E19\u0E20\u0E32\u0E1E","\u0E2A\u0E16\u0E32\u0E19\u0E28\u0E36\u0E01\u0E29\u0E32","\u0E2A\u0E16\u0E32\u0E19\u0E30","\u0E2A\u0E16\u0E32\u0E19\u0E35\u0E15\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E16\u0E32\u0E1A\u0E31\u0E19","\u0E2A\u0E16\u0E32\u0E1B\u0E31\u0E15\u0E22\u0E01\u0E23\u0E23\u0E21","\u0E2A\u0E19\u0E18\u0E34\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E19\u0E2D\u0E07","\u0E2A\u0E19\u0E31\u0E1A\u0E2A\u0E19\u0E38\u0E19","\u0E2A\u0E19\u0E32\u0E21","\u0E2A\u0E19\u0E34\u0E17","\u0E2A\u0E19\u0E38\u0E01","\u0E2A\u0E19\u0E43\u0E08","\u0E2A\u0E20\u0E32","\u0E2A\u0E20\u0E32\u0E1E","\u0E2A\u0E20\u0E32\u0E1E\u0E1A\u0E38\u0E04\u0E04\u0E25","\u0E2A\u0E20\u0E32\u0E27\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2A\u0E21","\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E2A\u0E21\u0E14\u0E38\u0E25","\u0E2A\u0E21\u0E17\u0E1A","\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C","\u0E2A\u0E21\u0E21\u0E38\u0E15\u0E34","\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E07\u0E32\u0E19","\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E43\u0E08","\u0E2A\u0E21\u0E31\u0E0A\u0E0A\u0E32","\u0E2A\u0E21\u0E31\u0E22","\u0E2A\u0E21\u0E31\u0E22\u0E01\u0E48\u0E2D\u0E19","\u0E2A\u0E21\u0E32\u0E04\u0E21","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E27\u0E38\u0E12\u0E34\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E2A\u0E20\u0E32","\u0E2A\u0E21\u0E32\u0E23\u0E4C\u0E15","\u0E2A\u0E21\u0E38\u0E14","\u0E2A\u0E21\u0E38\u0E19\u0E44\u0E1E\u0E23","\u0E2A\u0E21\u0E40\u0E14\u0E47\u0E08","\u0E2A\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E2A\u0E21\u0E1C\u0E25","\u0E2A\u0E21\u0E43\u0E19","\u0E2A\u0E23\u0E38\u0E1B","\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1A\u0E49\u0E32\u0E19","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2A\u0E23\u0E23\u0E04\u0E4C","\u0E2A\u0E25\u0E31\u0E1A","\u0E2A\u0E25\u0E32\u0E01","\u0E2A\u0E25\u0E34\u0E1B","\u0E2A\u0E27","\u0E2A\u0E27\u0E19","\u0E2A\u0E27\u0E19\u0E2A\u0E31\u0E15\u0E27\u0E4C","\u0E2A\u0E27\u0E21","\u0E2A\u0E27\u0E22","\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E01\u0E32\u0E23","\u0E2A\u0E27\u0E35\u0E40\u0E14\u0E19","\u0E2A\u0E27\u0E48\u0E32\u0E07","\u0E2A\u0E2A","\u0E2A\u0E2B\u0E18\u0E23\u0E23\u0E21","\u0E2A\u0E2B\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E2B\u0E1E\u0E31\u0E19\u0E18\u0E23\u0E31\u0E10","\u0E2A\u0E2B\u0E23\u0E31\u0E10\u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E32","\u0E2A\u0E2B\u0E23\u0E32\u0E0A\u0E2D\u0E32\u0E13\u0E32\u0E08\u0E31\u0E01\u0E23","\u0E2A\u0E2D\u0E07","\u0E2A\u0E2D\u0E14\u0E04\u0E25\u0E49\u0E2D\u0E07","\u0E2A\u0E2D\u0E19","\u0E2A\u0E2D\u0E1A","\u0E2A\u0E2D\u0E1A\u0E16\u0E32\u0E21","\u0E2A\u0E2D\u0E1A\u0E1C\u0E48\u0E32\u0E19","\u0E2A\u0E30\u0E14\u0E27\u0E01","\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E25\u0E2D\u0E22","\u0E2A\u0E30\u0E2A\u0E21","\u0E2A\u0E31\u0E01\u0E01\u0E32\u0E23\u0E30","\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48","\u0E2A\u0E31\u0E07\u0E04\u0E21","\u0E2A\u0E31\u0E07\u0E04\u0E2B\u0E27\u0E31\u0E15\u0E16\u0E38","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15","\u0E2A\u0E31\u0E07\u0E40\u0E01\u0E15\u0E27\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E0A\u0E32\u0E15\u0E34","\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E44\u0E1F","\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E40\u0E0A\u0E48\u0E32","\u0E2A\u0E31\u0E0D\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E19\u0E15\u0E34","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E20\u0E32\u0E1E","\u0E2A\u0E31\u0E19\u0E15\u0E34\u0E2A\u0E38\u0E02","\u0E2A\u0E31\u0E1A\u0E2A\u0E19","\u0E2A\u0E31\u0E1B","\u0E2A\u0E31\u0E1B\u0E14\u0E32\u0E2B\u0E4C","\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C","\u0E2A\u0E31\u0E21\u0E20\u0E32\u0E29\u0E13\u0E4C","\u0E2A\u0E31\u0E21\u0E24\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E31\u0E48\u0E07","\u0E2A\u0E31\u0E48\u0E07\u0E01\u0E32\u0E23","\u0E2A\u0E31\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D","\u0E2A\u0E31\u0E48\u0E07\u0E2A\u0E21","\u0E2A\u0E31\u0E48\u0E07\u0E2B\u0E49\u0E32\u0E21","\u0E2A\u0E31\u0E49\u0E19","\u0E2A\u0E32\u0E01\u0E25","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E2A\u0E38\u0E02","\u0E2A\u0E32\u0E18\u0E32\u0E23\u0E13\u0E30","\u0E2A\u0E32\u0E21","\u0E2A\u0E32\u0E21\u0E31\u0E04\u0E04\u0E35","\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16","\u0E2A\u0E32\u0E21\u0E35","\u0E2A\u0E32\u0E21\u0E35\u0E20\u0E23\u0E23\u0E22\u0E32","\u0E2A\u0E32\u0E22","\u0E2A\u0E32\u0E22\u0E14\u0E48\u0E27\u0E19","\u0E2A\u0E32\u0E23\u0E17","\u0E2A\u0E32\u0E23\u0E1A\u0E31\u0E0D","\u0E2A\u0E32\u0E23\u0E30","\u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38","\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2A\u0E33\u0E19\u0E27\u0E19","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E33\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19","\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E2A\u0E33\u0E23\u0E2D\u0E07","\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A","\u0E2A\u0E33\u0E40\u0E19\u0E32","\u0E2A\u0E33\u0E40\u0E19\u0E35\u0E22\u0E07","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08","\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E23\u0E39\u0E1B","\u0E2A\u0E34\u0E07\u0E04\u0E42\u0E1B\u0E23\u0E4C","\u0E2A\u0E34\u0E17\u0E18\u0E34","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E21\u0E19\u0E38\u0E29\u0E22\u0E0A\u0E19","\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32","\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E2A\u0E34\u0E19\u0E2A\u0E21\u0E23\u0E2A","\u0E2A\u0E34\u0E19\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E34\u0E1A","\u0E2A\u0E34\u0E23\u0E34\u0E01\u0E34\u0E15\u0E34\u0E4C","\u0E2A\u0E34\u0E48\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E02\u0E2D\u0E07","\u0E2A\u0E34\u0E48\u0E07\u0E14\u0E35\u0E07\u0E32\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E2A\u0E34\u0E49\u0E19","\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14","\u0E2A\u0E35","\u0E2A\u0E35\u0E1C\u0E34\u0E27","\u0E2A\u0E35\u0E2A\u0E14","\u0E2A\u0E35\u0E48","\u0E2A\u0E35\u0E48\u0E41\u0E22\u0E01","\u0E2A\u0E37\u0E1A","\u0E2A\u0E37\u0E1A\u0E04\u0E49\u0E19","\u0E2A\u0E37\u0E1A\u0E15\u0E48\u0E2D","\u0E2A\u0E37\u0E1A\u0E17\u0E2D\u0E14","\u0E2A\u0E37\u0E1A\u0E21\u0E32","\u0E2A\u0E37\u0E48\u0E2D","\u0E2A\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E32\u0E07","\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E27\u0E25\u0E0A\u0E19","\u0E2A\u0E37\u0E48\u0E2D\u0E2A\u0E32\u0E23","\u0E2A\u0E38\u0E02","\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22","\u0E2A\u0E38\u0E20\u0E32\u0E1E","\u0E2A\u0E38\u0E23","\u0E2A\u0E38\u0E23\u0E0A\u0E31\u0E22","\u0E2A\u0E38\u0E23\u0E32","\u0E2A\u0E38\u0E23\u0E32\u0E29\u0E0E\u0E23\u0E4C\u0E18\u0E32\u0E19\u0E35","\u0E2A\u0E38\u0E23\u0E34\u0E19\u0E17\u0E23\u0E4C","\u0E2A\u0E38\u0E42\u0E02\u0E17\u0E31\u0E22","\u0E2A\u0E39","\u0E2A\u0E39\u0E07","\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14","\u0E2A\u0E39\u0E0D\u0E2B\u0E32\u0E22","\u0E2A\u0E39\u0E1A","\u0E2A\u0E39\u0E1A\u0E1A\u0E38\u0E2B\u0E23\u0E35\u0E48","\u0E2A\u0E39\u0E48","\u0E2A\u0E39\u0E49\u0E23\u0E1A","\u0E2A\u0E40\u0E1B\u0E23\u0E22\u0E4C","\u0E2A\u0E40\u0E27\u0E25\u0E15\u0E4C","\u0E2A\u0E42\u0E25\u0E41\u0E01\u0E19","\u0E2A\u0E44\u0E25\u0E14\u0E4C","\u0E2A\u0E48\u0E07","\u0E2A\u0E48\u0E07\u0E02\u0E48\u0E32\u0E27","\u0E2A\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E07\u0E15\u0E48\u0E2D","\u0E2A\u0E48\u0E07\u0E1C\u0E25","\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A","\u0E2A\u0E48\u0E07\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E2A\u0E48\u0E27\u0E19","\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27","\u0E2A\u0E48\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E22","\u0E2A\u0E48\u0E27\u0E19\u0E23\u0E27\u0E21","\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2A\u0E48\u0E27\u0E19\u0E43\u0E2B\u0E0D\u0E48","\u0E2A\u0E48\u0E2D\u0E07","\u0E2B\u0E0D\u0E34\u0E07","\u0E2B\u0E19\u0E27\u0E14","\u0E2B\u0E19\u0E31\u0E01","\u0E2B\u0E19\u0E31\u0E07\u0E15\u0E30\u0E25\u0E38\u0E07","\u0E2B\u0E19\u0E31\u0E07\u0E2A\u0E37\u0E2D","\u0E2B\u0E19\u0E32\u0E21","\u0E2B\u0E19\u0E35","\u0E2B\u0E19\u0E35\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49","\u0E2B\u0E19\u0E35\u0E49\u0E2A\u0E34\u0E19","\u0E2B\u0E19\u0E36\u0E48\u0E07","\u0E2B\u0E19\u0E39","\u0E2B\u0E19\u0E48\u0E27\u0E22","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E07\u0E32\u0E19","\u0E2B\u0E19\u0E48\u0E2D\u0E22","\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D","\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E2B\u0E19\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01","\u0E2B\u0E19\u0E49\u0E32\u0E1D\u0E19","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32","\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E25\u0E49\u0E07","\u0E2B\u0E21\u0E14","\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38","\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32","\u0E2B\u0E21\u0E27\u0E01\u0E19\u0E34\u0E23\u0E20\u0E31\u0E22","\u0E2B\u0E21\u0E27\u0E14","\u0E2B\u0E21\u0E2D\u0E01","\u0E2B\u0E21\u0E31\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22","\u0E2B\u0E21\u0E32\u0E22\u0E04\u0E49\u0E19","\u0E2B\u0E21\u0E32\u0E22\u0E16\u0E36\u0E07","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38","\u0E2B\u0E21\u0E34\u0E48\u0E19\u0E1B\u0E23\u0E30\u0E21\u0E32\u0E17","\u0E2B\u0E21\u0E37\u0E48\u0E19","\u0E2B\u0E21\u0E39\u0E48","\u0E2B\u0E21\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E2B\u0E21\u0E49\u0E2D\u0E44\u0E1F","\u0E2B\u0E22\u0E32\u0E1A","\u0E2B\u0E22\u0E32\u0E1A\u0E04\u0E32\u0E22","\u0E2B\u0E22\u0E34\u0E1A","\u0E2B\u0E22\u0E34\u0E1A\u0E22\u0E37\u0E21","\u0E2B\u0E22\u0E38\u0E14","\u0E2B\u0E22\u0E38\u0E14\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E2B\u0E22\u0E48\u0E32","\u0E2B\u0E22\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E2B\u0E23\u0E2D\u0E01","\u0E2B\u0E23\u0E37\u0E2D","\u0E2B\u0E23\u0E37\u0E2D\u0E22\u0E31\u0E07","\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48","\u0E2B\u0E25\u0E2D\u0E01","\u0E2B\u0E25\u0E2D\u0E01\u0E25\u0E27\u0E07","\u0E2B\u0E25\u0E31\u0E01","\u0E2B\u0E25\u0E31\u0E01\u0E01\u0E32\u0E23","\u0E2B\u0E25\u0E31\u0E01\u0E10\u0E32\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E2B\u0E25\u0E31\u0E01\u0E2A\u0E33\u0E04\u0E31\u0E0D","\u0E2B\u0E25\u0E31\u0E07","\u0E2B\u0E25\u0E31\u0E07\u0E04\u0E32","\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E19","\u0E2B\u0E25\u0E32\u0E19\u0E0A\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E1A","\u0E2B\u0E25\u0E32\u0E22","\u0E2B\u0E25\u0E32\u0E22\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2B\u0E25\u0E32\u0E22\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E17\u0E32\u0E07","\u0E2B\u0E25\u0E35\u0E01\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E2B\u0E25\u0E48\u0E2D\u0E2B\u0E25\u0E2D\u0E21","\u0E2B\u0E27\u0E31\u0E07","\u0E2B\u0E2D","\u0E2B\u0E2D\u0E1E\u0E31\u0E01","\u0E2B\u0E31\u0E01","\u0E2B\u0E31\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E2B\u0E31\u0E19\u0E21\u0E32","\u0E2B\u0E31\u0E27","\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D","\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E2B\u0E31\u0E27\u0E40\u0E23\u0E32\u0E30","\u0E2B\u0E31\u0E27\u0E43\u0E08","\u0E2B\u0E32","\u0E2B\u0E32\u0E01","\u0E2B\u0E32\u0E07","\u0E2B\u0E32\u0E17\u0E32\u0E07","\u0E2B\u0E32\u0E1B\u0E23\u0E30\u0E42\u0E22\u0E0A\u0E19\u0E4C","\u0E2B\u0E32\u0E22","\u0E2B\u0E32\u0E22\u0E15\u0E31\u0E27","\u0E2B\u0E32\u0E23\u0E37\u0E2D","\u0E2B\u0E32\u0E27\u0E48\u0E32","\u0E2B\u0E32\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2B\u0E32\u0E44\u0E21\u0E48","\u0E2B\u0E38\u0E48\u0E19","\u0E2B\u0E39","\u0E2B\u0E39\u0E1F\u0E31\u0E07","\u0E2B\u0E48\u0E27\u0E07","\u0E2B\u0E49\u0E2D\u0E07","\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E49\u0E33","\u0E2B\u0E49\u0E2D\u0E07\u0E1E\u0E31\u0E01","\u0E2B\u0E49\u0E2D\u0E07\u0E2A\u0E21\u0E38\u0E14","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E0A\u0E48\u0E32","\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E2B\u0E49\u0E32\u0E21","\u0E2B\u0E49\u0E32\u0E21\u0E1B\u0E23\u0E32\u0E21","\u0E2D\u0E04\u0E15\u0E34","\u0E2D\u0E07","\u0E2D\u0E07\u0E04\u0E21\u0E19\u0E15\u0E23\u0E35","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E32\u0E23","\u0E2D\u0E07\u0E04\u0E4C\u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A","\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22","\u0E2D\u0E18\u0E34\u0E1B\u0E44\u0E15\u0E22","\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E19\u0E38\u0E23\u0E31\u0E01\u0E29\u0E4C","\u0E2D\u0E19\u0E38\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E2D\u0E1A","\u0E2D\u0E1A\u0E23\u0E21","\u0E2D\u0E1A\u0E32\u0E22\u0E21\u0E38\u0E02","\u0E2D\u0E1B\u0E23\u0E34\u0E2B\u0E32\u0E19\u0E34\u0E22\u0E18\u0E23\u0E23\u0E21","\u0E2D\u0E20\u0E34\u0E0A\u0E31\u0E22","\u0E2D\u0E20\u0E34\u0E1B\u0E23\u0E32\u0E22","\u0E2D\u0E20\u0E34\u0E23\u0E14\u0E35","\u0E2D\u0E20\u0E34\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C","\u0E2D\u0E22\u0E32\u0E01","\u0E2D\u0E22\u0E32\u0E01\u0E23\u0E39\u0E49","\u0E2D\u0E22\u0E32\u0E01\u0E44\u0E14\u0E49","\u0E2D\u0E22\u0E39\u0E48","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E2D\u0E14","\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E48\u0E27\u0E21","\u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E22\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23","\u0E2D\u0E23","\u0E2D\u0E2D","\u0E2D\u0E2D\u0E01","\u0E2D\u0E2D\u0E01\u0E01\u0E0E\u0E2B\u0E21\u0E32\u0E22","\u0E2D\u0E2D\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07","\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01","\u0E2D\u0E2D\u0E01\u0E21\u0E32","\u0E2D\u0E2D\u0E01\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E2D\u0E2D\u0E01\u0E41\u0E1A\u0E1A","\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C","\u0E2D\u0E2D\u0E21","\u0E2D\u0E2D\u0E23\u0E4C\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E2D\u0E2D\u0E2A\u0E40\u0E15\u0E23\u0E40\u0E25\u0E35\u0E22","\u0E2D\u0E30\u0E44\u0E23","\u0E2D\u0E31\u0E01\u0E29\u0E23","\u0E2D\u0E31\u0E04\u0E23","\u0E2D\u0E31\u0E07\u0E04\u0E32\u0E23","\u0E2D\u0E31\u0E14","\u0E2D\u0E31\u0E15\u0E23\u0E32","\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34","\u0E2D\u0E31\u0E19","\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","\u0E2D\u0E31\u0E19\u0E15\u0E23\u0E32\u0E22","\u0E2D\u0E31\u0E1A\u0E2D\u0E32\u0E22","\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15","\u0E2D\u0E31\u0E22\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E23","\u0E2D\u0E32\u0E01\u0E32\u0E28","\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E32\u0E19","\u0E2D\u0E32\u0E04\u0E32\u0E23","\u0E2D\u0E32\u0E08","\u0E2D\u0E32\u0E0A\u0E0D\u0E32\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E32\u0E0A\u0E35\u0E1E","\u0E2D\u0E32\u0E0D\u0E32","\u0E2D\u0E32\u0E13\u0E32\u0E40\u0E02\u0E15","\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C","\u0E2D\u0E32\u0E22","\u0E2D\u0E32\u0E22\u0E38","\u0E2D\u0E32\u0E27\u0E38\u0E18","\u0E2D\u0E32\u0E27\u0E38\u0E42\u0E2A","\u0E2D\u0E32\u0E28\u0E31\u0E22","\u0E2D\u0E32\u0E2A\u0E19\u0E4C","\u0E2D\u0E32\u0E2A\u0E32","\u0E2D\u0E32\u0E2A\u0E32\u0E2A\u0E21\u0E31\u0E04\u0E23","\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E2D\u0E32\u0E40\u0E0B\u0E35\u0E22\u0E19","\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E2D\u0E33\u0E40\u0E20\u0E2D","\u0E2D\u0E34\u0E07","\u0E2D\u0E34\u0E17\u0E18\u0E34\u0E1E\u0E25","\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15","\u0E2D\u0E34\u0E19\u0E42\u0E14\u0E19\u0E35\u0E40\u0E0B\u0E35\u0E22","\u0E2D\u0E34\u0E2A","\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E2D\u0E34\u0E40\u0E25\u0E47\u0E01\u0E17\u0E23\u0E2D\u0E19\u0E34\u0E01\u0E2A\u0E4C","\u0E2D\u0E34\u0E48\u0E21","\u0E2D\u0E35","\u0E2D\u0E35\u0E01","\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u0E2D\u0E35\u0E01\u0E41\u0E25\u0E49\u0E27","\u0E2D\u0E35\u0E2A\u0E32\u0E19","\u0E2D\u0E37\u0E48\u0E19","\u0E2D\u0E38","\u0E2D\u0E38\u0E14\u0E21\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E15\u0E23\u0E14\u0E34\u0E15\u0E16\u0E4C","\u0E2D\u0E38\u0E15\u0E2A\u0E32\u0E2B\u0E01\u0E23\u0E23\u0E21","\u0E2D\u0E38\u0E17\u0E18\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1A\u0E31\u0E15\u0E34\u0E40\u0E2B\u0E15\u0E38","\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","\u0E2D\u0E38\u0E1B\u0E01\u0E32\u0E23\u0E30","\u0E2D\u0E38\u0E1B\u0E16\u0E31\u0E21\u0E20\u0E4C","\u0E2D\u0E38\u0E1B\u0E2A\u0E23\u0E23\u0E04","\u0E2D\u0E38\u0E42\u0E1A\u0E2A\u0E16","\u0E2D\u0E38\u0E48\u0E19","\u0E2D\u0E38\u0E4B\u0E22","\u0E2D\u0E48\u0E2D\u0E19","\u0E2D\u0E48\u0E2D\u0E19\u0E19\u0E49\u0E2D\u0E21","\u0E2D\u0E48\u0E2D\u0E19\u0E41\u0E2D","\u0E2D\u0E48\u0E32\u0E19","\u0E2D\u0E49\u0E32\u0E07","\u0E2D\u0E49\u0E32\u0E07\u0E27\u0E48\u0E32","\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07","\u0E2E\u0E32\u0E42\u0E25\u0E27\u0E35\u0E19","\u0E2F\u0E25\u0E2F","\u0E40\u0E01\u0E13\u0E11\u0E4C","\u0E40\u0E01\u0E21","\u0E40\u0E01\u0E25\u0E49\u0E32","\u0E40\u0E01\u0E29\u0E15\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23","\u0E40\u0E01\u0E29\u0E15\u0E23\u0E01\u0E23\u0E23\u0E21","\u0E40\u0E01\u0E32\u0E2B\u0E25\u0E35\u0E43\u0E15\u0E49","\u0E40\u0E01\u0E34\u0E14","\u0E40\u0E01\u0E34\u0E14\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E01\u0E34\u0E14\u0E1C\u0E25","\u0E40\u0E01\u0E34\u0E14\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E01\u0E34\u0E19","\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E01\u0E31\u0E1A","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E2D\u0E07","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E32\u0E27","\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E01\u0E37\u0E2D\u0E1A","\u0E40\u0E01\u0E37\u0E49\u0E2D\u0E2B\u0E19\u0E38\u0E19","\u0E40\u0E01\u0E47\u0E1A","\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E31\u0E01\u0E29\u0E32","\u0E40\u0E01\u0E48\u0E32","\u0E40\u0E01\u0E49\u0E32\u0E2D\u0E35\u0E49","\u0E40\u0E02\u0E15","\u0E40\u0E02\u0E15\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E02\u0E32","\u0E40\u0E02\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E02\u0E49\u0E21\u0E07\u0E27\u0E14","\u0E40\u0E02\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E01\u0E31\u0E1A","\u0E40\u0E02\u0E49\u0E32\u0E04\u0E34\u0E27","\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E02\u0E49\u0E32\u0E16\u0E36\u0E07","\u0E40\u0E02\u0E49\u0E32\u0E21\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E2B\u0E31\u0E2A","\u0E40\u0E02\u0E49\u0E32\u0E23\u0E48\u0E27\u0E21","\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48","\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E02\u0E49\u0E32\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E02\u0E49\u0E32\u0E41\u0E16\u0E27","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08","\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08\u0E1C\u0E34\u0E14","\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1B","\u0E40\u0E04","\u0E40\u0E04\u0E22","\u0E40\u0E04\u0E22\u0E0A\u0E34\u0E19","\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23","\u0E40\u0E04\u0E23\u0E48\u0E07\u0E04\u0E23\u0E31\u0E14","\u0E40\u0E04\u0E2B\u0E2A\u0E16\u0E32\u0E19","\u0E40\u0E04\u0E32\u0E23\u0E1E","\u0E40\u0E04\u0E35\u0E22\u0E07\u0E04\u0E39\u0E48","\u0E40\u0E07\u0E32","\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E01\u0E39\u0E49","\u0E40\u0E07\u0E34\u0E19\u0E1B\u0E23\u0E30\u0E01\u0E31\u0E19","\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14","\u0E40\u0E07\u0E34\u0E19\u0E2D\u0E2D\u0E21","\u0E40\u0E07\u0E34\u0E19\u0E44\u0E14\u0E49","\u0E40\u0E07\u0E35\u0E22\u0E1A","\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02","\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E40\u0E08\u0E19\u0E35\u0E27\u0E32","\u0E40\u0E08\u0E23\u0E34\u0E0D\u0E01\u0E49\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E08\u0E2D","\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07","\u0E40\u0E08\u0E49\u0E32\u0E15\u0E31\u0E27","\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E35\u0E49","\u0E40\u0E08\u0E49\u0E32\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E04\u0E19","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E15\u0E31\u0E27","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E17\u0E35\u0E48","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E40\u0E08\u0E32\u0E30\u0E08\u0E07","\u0E40\u0E09\u0E22","\u0E40\u0E09\u0E25\u0E22","\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22","\u0E40\u0E09\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E0A\u0E25\u0E22\u0E28\u0E36\u0E01","\u0E40\u0E0A\u0E34\u0E07","\u0E40\u0E0A\u0E34\u0E0D","\u0E40\u0E0A\u0E34\u0E0D\u0E0A\u0E27\u0E19","\u0E40\u0E0A\u0E35\u0E22\u0E07","\u0E40\u0E0A\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E21\u0E48","\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E4C","\u0E40\u0E0A\u0E37\u0E48\u0E2D","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E1F\u0E31\u0E07","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E48\u0E19","\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E22\u0E07","\u0E40\u0E0A\u0E37\u0E49\u0E2D\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E0A\u0E47\u0E01","\u0E40\u0E0A\u0E48\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E0A\u0E48\u0E19\u0E19\u0E35\u0E49","\u0E40\u0E0A\u0E48\u0E32","\u0E40\u0E0A\u0E48\u0E32\u0E0B\u0E37\u0E49\u0E2D","\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E0A\u0E49\u0E32\u0E19\u0E35\u0E49","\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E0B\u0E47\u0E19","\u0E40\u0E0B\u0E47\u0E19\u0E2A\u0E31\u0E0D\u0E0D\u0E32","\u0E40\u0E0B\u0E48\u0E32","\u0E40\u0E14\u0E0A","\u0E40\u0E14\u0E19\u0E21\u0E32\u0E23\u0E4C\u0E01","\u0E40\u0E14\u0E34\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E14\u0E34\u0E19\u0E1C\u0E48\u0E32\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2A\u0E27\u0E19","\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32","\u0E40\u0E14\u0E34\u0E21","\u0E40\u0E14\u0E35\u0E22\u0E27","\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E14\u0E23\u0E49\u0E2D\u0E19","\u0E40\u0E14\u0E37\u0E2D\u0E19","\u0E40\u0E14\u0E47\u0E01","\u0E40\u0E14\u0E47\u0E01\u0E0A\u0E32\u0E22","\u0E40\u0E14\u0E47\u0E01\u0E1E\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E14\u0E47\u0E01\u0E2B\u0E0D\u0E34\u0E07","\u0E40\u0E14\u0E47\u0E14\u0E02\u0E32\u0E14","\u0E40\u0E14\u0E48\u0E19","\u0E40\u0E14\u0E48\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E15\u0E22","\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21","\u0E40\u0E15\u0E30","\u0E40\u0E15\u0E32\u0E41\u0E01\u0E4A\u0E2A","\u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15","\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E15\u0E37\u0E2D\u0E19","\u0E40\u0E15\u0E47\u0E21","\u0E40\u0E15\u0E47\u0E21\u0E17\u0E35\u0E48","\u0E40\u0E15\u0E47\u0E21\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E15\u0E47\u0E21\u0E44\u0E1B\u0E2B\u0E21\u0E14","\u0E40\u0E15\u0E49\u0E19","\u0E40\u0E16\u0E2D\u0E30","\u0E40\u0E16\u0E35\u0E22\u0E07","\u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35","\u0E40\u0E17\u0E23\u0E19\u0E14\u0E4C","\u0E40\u0E17\u0E27","\u0E40\u0E17\u0E28\u0E19\u0E4C","\u0E40\u0E17\u0E28\u0E1A\u0E32\u0E25","\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E15\u0E23\u0E07","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27","\u0E40\u0E17\u0E47\u0E08","\u0E40\u0E17\u0E48","\u0E40\u0E17\u0E48\u0E32","\u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19","\u0E40\u0E17\u0E48\u0E32\u0E40\u0E17\u0E35\u0E22\u0E21","\u0E40\u0E17\u0E48\u0E32\u0E43\u0E14","\u0E40\u0E17\u0E48\u0E32\u0E44\u0E23","\u0E40\u0E18\u0E2D","\u0E40\u0E19\u0E15\u0E34","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49","\u0E40\u0E19\u0E2A\u0E15\u0E35\u0E49\u0E2F","\u0E40\u0E19\u0E34\u0E19","\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E32\u0E01","\u0E40\u0E19\u0E37\u0E49\u0E2D","\u0E40\u0E19\u0E37\u0E49\u0E2D\u0E2B\u0E32","\u0E40\u0E19\u0E49\u0E19","\u0E40\u0E1A\u0E23\u0E01","\u0E40\u0E1A\u0E25\u0E2D","\u0E40\u0E1A\u0E2D\u0E23\u0E4C","\u0E40\u0E1A\u0E32","\u0E40\u0E1A\u0E32\u0E27\u0E4C","\u0E40\u0E1A\u0E32\u0E30","\u0E40\u0E1A\u0E32\u0E30\u0E41\u0E2A","\u0E40\u0E1A\u0E34\u0E01","\u0E40\u0E1A\u0E47\u0E14\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E17\u0E35\u0E22\u0E1A","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E31\u0E1A","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E17\u0E2D\u0E21","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E1C\u0E22","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E40\u0E1B\u0E34\u0E14\u0E44\u0E1F","\u0E40\u0E1B\u0E35\u0E22","\u0E40\u0E1B\u0E47\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E25\u0E32\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23","\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E48\u0E32\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E14\u0E35","\u0E40\u0E1B\u0E47\u0E19\u0E07\u0E32\u0E19","\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E23\u0E34\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48","\u0E40\u0E1B\u0E47\u0E19\u0E18\u0E23\u0E23\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E19\u0E34\u0E2A\u0E31\u0E22","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E25","\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29","\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E1A\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E33\u0E14\u0E31\u0E1A","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E48\u0E27\u0E07","\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E34\u0E2A\u0E23\u0E30","\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E15\u0E32\u0E21","\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E44\u0E14\u0E49","\u0E40\u0E1B\u0E49","\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u0E40\u0E1C\u0E0A\u0E34\u0E0D","\u0E40\u0E1C\u0E14\u0E47\u0E08","\u0E40\u0E1C\u0E14\u0E47\u0E08\u0E01\u0E32\u0E23","\u0E40\u0E1C\u0E22","\u0E40\u0E1C\u0E22\u0E41\u0E1E\u0E23\u0E48","\u0E40\u0E1C\u0E32","\u0E40\u0E1C\u0E48\u0E32\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","\u0E40\u0E1D\u0E49\u0E32","\u0E40\u0E1E\u0E08","\u0E40\u0E1E\u0E0A\u0E23\u0E40\u0E01\u0E29\u0E21","\u0E40\u0E1E\u0E23\u0E32\u0E30","\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23","\u0E40\u0E1E\u0E25\u0E07","\u0E40\u0E1E\u0E25\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E40\u0E1E\u0E25\u0E34\u0E19","\u0E40\u0E1E\u0E28","\u0E40\u0E1E\u0E32\u0E30\u0E1B\u0E25\u0E39\u0E01","\u0E40\u0E1E\u0E34\u0E01","\u0E40\u0E1E\u0E34\u0E01\u0E16\u0E2D\u0E19","\u0E40\u0E1E\u0E34\u0E01\u0E40\u0E09\u0E22","\u0E40\u0E1E\u0E34\u0E48\u0E07","\u0E40\u0E1E\u0E34\u0E48\u0E21","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21","\u0E40\u0E1E\u0E35\u0E22\u0E07","\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E1E\u0E2D","\u0E40\u0E1E\u0E35\u0E49\u0E22\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E2B\u0E49","\u0E40\u0E21","\u0E40\u0E21\u0E06","\u0E40\u0E21\u0E19\u0E39","\u0E40\u0E21\u0E23\u0E38","\u0E40\u0E21\u0E34\u0E19","\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E40\u0E1B\u0E34\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E04\u0E37\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E27\u0E32\u0E19","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E0A\u0E49\u0E32","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E43\u0E14","\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E44\u0E23","\u0E40\u0E22\u0E2D\u0E30","\u0E40\u0E22\u0E32\u0E27\u0E0A\u0E19","\u0E40\u0E22\u0E35\u0E22\u0E27\u0E22\u0E32","\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21","\u0E40\u0E22\u0E47\u0E19","\u0E40\u0E23\u0E32","\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E01","\u0E40\u0E23\u0E35\u0E22\u0E01\u0E23\u0E49\u0E2D\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E15\u0E48\u0E2D","\u0E40\u0E23\u0E35\u0E22\u0E19\u0E23\u0E39\u0E49","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22","\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E40\u0E23\u0E35\u0E22\u0E07","\u0E40\u0E23\u0E37\u0E2D","\u0E40\u0E23\u0E37\u0E2D\u0E19","\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1E","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E22","\u0E40\u0E23\u0E47\u0E27","\u0E40\u0E23\u0E48\u0E07","\u0E40\u0E25","\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48","\u0E40\u0E25\u0E22","\u0E40\u0E25\u0E2A\u0E40\u0E15","\u0E40\u0E25\u0E34\u0E01","\u0E40\u0E25\u0E34\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E40\u0E25\u0E35\u0E22\u0E19\u0E41\u0E1A\u0E1A","\u0E40\u0E25\u0E35\u0E22\u0E1A","\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07","\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E14\u0E39","\u0E40\u0E25\u0E37\u0E2D\u0E01","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E15\u0E31\u0E49\u0E07","\u0E40\u0E25\u0E37\u0E2D\u0E19\u0E2B\u0E32\u0E22","\u0E40\u0E25\u0E47\u0E01","\u0E40\u0E25\u0E47\u0E01\u0E19\u0E49\u0E2D\u0E22","\u0E40\u0E25\u0E48\u0E19","\u0E40\u0E25\u0E48\u0E32","\u0E40\u0E25\u0E48\u0E32\u0E19\u0E34\u0E17\u0E32\u0E19","\u0E40\u0E27\u0E17\u0E35","\u0E40\u0E27\u0E23","\u0E40\u0E27\u0E25","\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E27\u0E25\u0E32\u0E27\u0E48\u0E32\u0E07","\u0E40\u0E27\u0E2A\u0E15\u0E4C","\u0E40\u0E27\u0E2D\u0E23\u0E4C","\u0E40\u0E27\u0E47\u0E1A","\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C","\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08","\u0E40\u0E28\u0E29","\u0E40\u0E2A\u0E16\u0E35\u0E22\u0E23\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E19\u0E2D","\u0E40\u0E2A\u0E19\u0E2D\u0E41\u0E19\u0E30","\u0E40\u0E2A\u0E21\u0E2D","\u0E40\u0E2A\u0E21\u0E2D\u0E01\u0E31\u0E19","\u0E40\u0E2A\u0E21\u0E2D\u0E20\u0E32\u0E04","\u0E40\u0E2A\u0E21\u0E2D\u0E44\u0E1B","\u0E40\u0E2A\u0E23\u0E34\u0E21","\u0E40\u0E2A\u0E23\u0E35","\u0E40\u0E2A\u0E23\u0E35\u0E20\u0E32\u0E1E","\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E40\u0E2A\u0E32","\u0E40\u0E2A\u0E32\u0E23\u0E4C","\u0E40\u0E2A\u0E35\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E14\u0E31\u0E07","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E23\u0E1A\u0E01\u0E27\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E32\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E40\u0E2A\u0E35\u0E22\u0E17\u0E35\u0E48","\u0E40\u0E2A\u0E35\u0E22\u0E20\u0E32\u0E29\u0E35","\u0E40\u0E2A\u0E35\u0E22\u0E2A\u0E25\u0E30","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E25\u0E31\u0E01","\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E1B\u0E25\u0E48\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E40\u0E27\u0E25\u0E32","\u0E40\u0E2A\u0E35\u0E22\u0E44\u0E14\u0E49","\u0E40\u0E2A\u0E35\u0E48\u0E22\u0E07","\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E42\u0E17\u0E23\u0E21","\u0E40\u0E2A\u0E37\u0E49\u0E2D","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1C\u0E49\u0E32","\u0E40\u0E2A\u0E49\u0E19","\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u0E40\u0E2B\u0E15\u0E38","\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C","\u0E40\u0E2B\u0E15\u0E38\u0E19\u0E35\u0E49","\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E40\u0E2B\u0E15\u0E38\u0E43\u0E14","\u0E40\u0E2B\u0E19\u0E37\u0E2D","\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E27\u0E48\u0E32","\u0E40\u0E2B\u0E21\u0E32","\u0E40\u0E2B\u0E21\u0E32\u0E30","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E01\u0E31\u0E1A","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E2A\u0E21","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19","\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E01\u0E31\u0E19","\u0E40\u0E2B\u0E22\u0E37\u0E48\u0E2D","\u0E40\u0E2B\u0E23\u0E31\u0E0D\u0E0D\u0E34\u0E01","\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","\u0E40\u0E2B\u0E25\u0E37\u0E2D","\u0E40\u0E2B\u0E47\u0E19","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E2D\u0E1A","\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E31\u0E14","\u0E40\u0E2B\u0E47\u0E19\u0E14\u0E49\u0E27\u0E22","\u0E40\u0E2B\u0E47\u0E19\u0E2A\u0E21\u0E04\u0E27\u0E23","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E01\u0E48","\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E22\u0E49\u0E07","\u0E40\u0E2B\u0E47\u0E19\u0E43\u0E08","\u0E40\u0E2D","\u0E40\u0E2D\u0E01","\u0E40\u0E2D\u0E01\u0E0A\u0E19","\u0E40\u0E2D\u0E01\u0E20\u0E32\u0E1E","\u0E40\u0E2D\u0E01\u0E23\u0E31\u0E10","\u0E40\u0E2D\u0E01\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C","\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23","\u0E40\u0E2D\u0E07","\u0E40\u0E2D\u0E21","\u0E40\u0E2D\u0E32","\u0E40\u0E2D\u0E32\u0E40\u0E1B\u0E23\u0E35\u0E22\u0E1A","\u0E40\u0E2D\u0E37\u0E49\u0E2D","\u0E40\u0E2D\u0E40\u0E0A\u0E35\u0E22","\u0E40\u0E2D\u0E40\u0E1B\u0E01","\u0E41\u0E01\u0E30","\u0E41\u0E01\u0E48","\u0E41\u0E01\u0E49","\u0E41\u0E01\u0E49\u0E1B\u0E31\u0E0D\u0E2B\u0E32","\u0E41\u0E01\u0E49\u0E41\u0E04\u0E49\u0E19","\u0E41\u0E01\u0E49\u0E44\u0E02","\u0E41\u0E02\u0E19","\u0E41\u0E02\u0E48\u0E07","\u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19","\u0E41\u0E04\u0E1A","\u0E41\u0E04\u0E1B","\u0E41\u0E04\u0E1B\u0E34\u0E15\u0E2D\u0E25","\u0E41\u0E04\u0E21\u0E40\u0E1B\u0E0D","\u0E41\u0E04\u0E48","\u0E41\u0E08\u0E01","\u0E41\u0E08\u0E01\u0E08\u0E48\u0E32\u0E22","\u0E41\u0E08\u0E01\u0E31\u0E19","\u0E41\u0E08\u0E49\u0E07","\u0E41\u0E08\u0E49\u0E07\u0E04\u0E27\u0E32\u0E21","\u0E41\u0E08\u0E49\u0E07\u0E40\u0E2B\u0E15\u0E38","\u0E41\u0E0A\u0E15","\u0E41\u0E0A\u0E23\u0E4C","\u0E41\u0E0B\u0E07","\u0E41\u0E0B\u0E07\u0E04\u0E34\u0E27","\u0E41\u0E14\u0E19","\u0E41\u0E14\u0E48","\u0E41\u0E15\u0E01","\u0E41\u0E15\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E15\u0E01\u0E15\u0E48\u0E32\u0E07","\u0E41\u0E15\u0E01\u0E43\u0E1A","\u0E41\u0E15\u0E30","\u0E41\u0E15\u0E48","\u0E41\u0E15\u0E48\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E41\u0E15\u0E48\u0E01\u0E48\u0E2D\u0E19","\u0E41\u0E15\u0E48\u0E07","\u0E41\u0E15\u0E48\u0E07\u0E01\u0E32\u0E22","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E49\u0E07","\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E41\u0E15\u0E48\u0E25\u0E30","\u0E41\u0E15\u0E48\u0E25\u0E30\u0E04\u0E19","\u0E41\u0E16\u0E27","\u0E41\u0E17\u0E07","\u0E41\u0E17\u0E19","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48\u0E08\u0E30","\u0E41\u0E17\u0E1A","\u0E41\u0E17\u0E23\u0E01\u0E41\u0E0B\u0E07","\u0E41\u0E17\u0E47\u0E1A","\u0E41\u0E17\u0E48\u0E19","\u0E41\u0E17\u0E49","\u0E41\u0E19\u0E1A","\u0E41\u0E19\u0E27","\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14","\u0E41\u0E19\u0E27\u0E17\u0E32\u0E07","\u0E41\u0E19\u0E30\u0E19\u0E33","\u0E41\u0E19\u0E48\u0E0A\u0E31\u0E14","\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19","\u0E41\u0E1A\u0E07\u0E01\u0E4C","\u0E41\u0E1A\u0E1A","\u0E41\u0E1A\u0E1A\u0E19\u0E35\u0E49","\u0E41\u0E1A\u0E1A\u0E2A\u0E32\u0E01\u0E25","\u0E41\u0E1A\u0E1A\u0E41\u0E1C\u0E19","\u0E41\u0E1A\u0E48\u0E07","\u0E41\u0E1A\u0E48\u0E07\u0E01\u0E25\u0E38\u0E48\u0E21","\u0E41\u0E1A\u0E48\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E1A\u0E48\u0E07\u0E41\u0E22\u0E01","\u0E41\u0E1B\u0E0B\u0E34\u0E1F\u0E34\u0E01","\u0E41\u0E1B\u0E25","\u0E41\u0E1B\u0E25\u0E07","\u0E41\u0E1C\u0E07","\u0E41\u0E1C\u0E07\u0E25\u0E2D\u0E22","\u0E41\u0E1C\u0E19","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07","\u0E41\u0E1C\u0E48\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19","\u0E41\u0E1C\u0E48\u0E19\u0E1E\u0E31\u0E1A","\u0E41\u0E1E\u0E07","\u0E41\u0E1E\u0E23\u0E27","\u0E41\u0E1E\u0E23\u0E48\u0E20\u0E32\u0E1E","\u0E41\u0E1E\u0E23\u0E48\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E41\u0E1E\u0E48\u0E07","\u0E41\u0E1E\u0E49","\u0E41\u0E1F\u0E0A\u0E31\u0E48\u0E19","\u0E41\u0E1F\u0E19\u0E04\u0E25\u0E31\u0E1A","\u0E41\u0E21\u0E25\u0E07","\u0E41\u0E21\u0E48","\u0E41\u0E21\u0E48\u0E04\u0E49\u0E32","\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33","\u0E41\u0E21\u0E48\u0E1A\u0E49\u0E32\u0E19","\u0E41\u0E21\u0E49","\u0E41\u0E22\u0E01","\u0E41\u0E22\u0E01\u0E01\u0E31\u0E19","\u0E41\u0E22\u0E48","\u0E41\u0E22\u0E48\u0E07","\u0E41\u0E22\u0E49\u0E07","\u0E41\u0E23\u0E01","\u0E41\u0E23\u0E01\u0E40\u0E01\u0E34\u0E14","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E25\u0E01","\u0E41\u0E25\u0E30","\u0E41\u0E25\u0E49","\u0E41\u0E25\u0E49\u0E27","\u0E41\u0E25\u0E49\u0E27\u0E01\u0E47","\u0E41\u0E25\u0E49\u0E27\u0E08\u0E36\u0E07","\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E48","\u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B","\u0E41\u0E2A\u0E14\u0E07","\u0E41\u0E2A\u0E14\u0E07\u0E15\u0E19","\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25","\u0E41\u0E2A\u0E14\u0E07\u0E27\u0E48\u0E32","\u0E41\u0E2A\u0E14\u0E07\u0E2D\u0E2D\u0E01","\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E41\u0E2A\u0E27\u0E07","\u0E41\u0E2B\u0E25\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07","\u0E41\u0E2B\u0E48\u0E07\u0E0A\u0E32\u0E15\u0E34","\u0E41\u0E2D","\u0E41\u0E2D\u0E14\u0E21\u0E34\u0E19","\u0E41\u0E2D\u0E1A","\u0E41\u0E2D\u0E21","\u0E41\u0E2D\u0E25\u0E01\u0E2D\u0E2E\u0E2D\u0E25\u0E4C","\u0E42\u0E01\u0E07","\u0E42\u0E01\u0E23\u0E18","\u0E42\u0E02\u0E19","\u0E42\u0E04\u0E23\u0E07","\u0E42\u0E04\u0E23\u0E07\u0E01\u0E32\u0E23","\u0E42\u0E04\u0E23\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07","\u0E42\u0E04\u0E27\u0E15\u0E32","\u0E42\u0E04\u0E49\u0E0A","\u0E42\u0E06\u0E29\u0E13\u0E32","\u0E42\u0E08\u0E17\u0E22\u0E4C","\u0E42\u0E08\u0E21\u0E15\u0E35","\u0E42\u0E08\u0E23","\u0E42\u0E0A\u0E15\u0E34","\u0E42\u0E0B\u0E40\u0E0A\u0E35\u0E22\u0E25","\u0E42\u0E0B\u0E48","\u0E42\u0E14\u0E14\u0E40\u0E14\u0E48\u0E19","\u0E42\u0E14\u0E19","\u0E42\u0E14\u0E22","\u0E42\u0E14\u0E22\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E42\u0E14\u0E22\u0E08\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E15\u0E23\u0E07","\u0E42\u0E14\u0E22\u0E15\u0E31\u0E49\u0E07\u0E43\u0E08","\u0E42\u0E14\u0E22\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B","\u0E42\u0E14\u0E22\u0E1A\u0E31\u0E07\u0E40\u0E2D\u0E34\u0E0D","\u0E42\u0E14\u0E22\u0E1B\u0E01\u0E15\u0E34","\u0E42\u0E14\u0E22\u0E23\u0E27\u0E21","\u0E42\u0E14\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u0E42\u0E14\u0E22\u0E40\u0E08\u0E15\u0E19\u0E32","\u0E42\u0E14\u0E22\u0E40\u0E09\u0E1E\u0E32\u0E30","\u0E42\u0E15\u0E49\u0E41\u0E22\u0E49\u0E07","\u0E42\u0E15\u0E4A\u0E30","\u0E42\u0E15\u0E4A\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E17\u0E23","\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C","\u0E42\u0E17\u0E23\u0E42\u0E02\u0E48\u0E07","\u0E42\u0E17\u0E29","\u0E42\u0E17\u0E29\u0E1B\u0E23\u0E31\u0E1A","\u0E42\u0E19\u0E23\u0E32","\u0E42\u0E19\u0E49\u0E15","\u0E42\u0E1A\u0E19\u0E31\u0E2A","\u0E42\u0E1B\u0E23\u0E48\u0E07\u0E43\u0E2A","\u0E42\u0E1B\u0E2A\u0E40\u0E15\u0E2D\u0E23\u0E4C","\u0E42\u0E1E\u0E2A\u0E15\u0E4C","\u0E42\u0E1F\u0E19","\u0E42\u0E1F\u0E21","\u0E42\u0E1F\u0E25\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E42\u0E21\u0E06\u0E30","\u0E42\u0E21\u0E06\u0E35\u0E22\u0E30","\u0E42\u0E21\u0E07","\u0E42\u0E21\u0E14\u0E39\u0E25","\u0E42\u0E21\u0E40\u0E14\u0E25","\u0E42\u0E22\u0E07","\u0E42\u0E22\u0E19","\u0E42\u0E23\u0E04","\u0E42\u0E23\u0E04\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D","\u0E42\u0E23\u0E04\u0E23\u0E30\u0E1A\u0E32\u0E14","\u0E42\u0E23\u0E07","\u0E42\u0E23\u0E07\u0E07\u0E32\u0E19","\u0E42\u0E23\u0E07\u0E1E\u0E22\u0E32\u0E1A\u0E32\u0E25","\u0E42\u0E23\u0E07\u0E21\u0E2B\u0E23\u0E2A\u0E1E","\u0E42\u0E23\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E42\u0E25","\u0E42\u0E25\u0E01","\u0E42\u0E25\u0E2B\u0E34\u0E15","\u0E42\u0E2B\u0E21\u0E14","\u0E42\u0E2B\u0E25\u0E14","\u0E42\u0E2B\u0E27\u0E15","\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E42\u0E2D\u0E19","\u0E42\u0E2D\u0E23\u0E2A","\u0E43\u0E01\u0E25\u0E49","\u0E43\u0E01\u0E25\u0E49\u0E0A\u0E34\u0E14","\u0E43\u0E04\u0E23","\u0E43\u0E04\u0E23\u0E01\u0E47\u0E44\u0E14\u0E49","\u0E43\u0E08","\u0E43\u0E08\u0E01\u0E27\u0E49\u0E32\u0E07","\u0E43\u0E08\u0E14\u0E35","\u0E43\u0E08\u0E40\u0E23\u0E47\u0E27","\u0E43\u0E0A\u0E48","\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21","\u0E43\u0E0A\u0E49","\u0E43\u0E0A\u0E49\u0E01\u0E31\u0E1A","\u0E43\u0E0A\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E0A\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07","\u0E43\u0E0A\u0E49\u0E04\u0E37\u0E19","\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19","\u0E43\u0E0A\u0E49\u0E08\u0E48\u0E32\u0E22","\u0E43\u0E0A\u0E49\u0E0A\u0E35\u0E27\u0E34\u0E15","\u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E22","\u0E43\u0E0A\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D","\u0E43\u0E0A\u0E49\u0E41\u0E25\u0E49\u0E27","\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49","\u0E43\u0E0A\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E43\u0E14","\u0E43\u0E15\u0E49","\u0E43\u0E15\u0E49\u0E16\u0E38\u0E19","\u0E43\u0E15\u0E49\u0E42\u0E15\u0E4A\u0E30","\u0E43\u0E19","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E17\u0E35\u0E48","\u0E43\u0E19\u0E01\u0E23\u0E13\u0E35\u0E19\u0E35\u0E49","\u0E43\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28","\u0E43\u0E19\u0E40\u0E27\u0E25\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19","\u0E43\u0E1A","\u0E43\u0E1A\u0E15\u0E2D\u0E07","\u0E43\u0E1A\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15","\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08","\u0E43\u0E1A\u0E44\u0E21\u0E49","\u0E43\u0E2A\u0E48","\u0E43\u0E2B\u0E0D\u0E48","\u0E43\u0E2B\u0E21\u0E48","\u0E43\u0E2B\u0E49","\u0E43\u0E2B\u0E49\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E25\u0E31\u0E07\u0E43\u0E08","\u0E43\u0E2B\u0E49\u0E01\u0E33\u0E40\u0E19\u0E34\u0E14","\u0E43\u0E2B\u0E49\u0E04\u0E30\u0E41\u0E19\u0E19","\u0E43\u0E2B\u0E49\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23","\u0E43\u0E2B\u0E49\u0E2A\u0E34\u0E19\u0E1A\u0E19","\u0E43\u0E2B\u0E49\u0E2B\u0E19\u0E49\u0E32","\u0E43\u0E2B\u0E49\u0E2D\u0E33\u0E19\u0E32\u0E08","\u0E43\u0E2B\u0E49\u0E40\u0E07\u0E34\u0E19","\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25","\u0E43\u0E2B\u0E49\u0E42\u0E2D\u0E01\u0E32\u0E2A","\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49","\u0E44\u0E01\u0E25","\u0E44\u0E01\u0E25\u0E48\u0E40\u0E01\u0E25\u0E35\u0E48\u0E22","\u0E44\u0E01\u0E48","\u0E44\u0E02\u0E48","\u0E44\u0E0B\u0E15\u0E4C","\u0E44\u0E0B\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E1A\u0E39\u0E25\u0E25\u0E35\u0E48","\u0E44\u0E0B\u0E48\u0E07\u0E48\u0E2D\u0E19","\u0E44\u0E14\u0E49","\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48","\u0E44\u0E14\u0E49\u0E21\u0E32","\u0E44\u0E14\u0E49\u0E22\u0E34\u0E19","\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A","\u0E44\u0E14\u0E49\u0E2A\u0E48\u0E27\u0E19","\u0E44\u0E14\u0E49\u0E41\u0E01\u0E48","\u0E44\u0E15\u0E48\u0E2A\u0E27\u0E19","\u0E44\u0E16\u0E01\u0E25\u0E1A","\u0E44\u0E17\u0E21\u0E4C","\u0E44\u0E17\u0E22","\u0E44\u0E1B","\u0E44\u0E1B\u0E2B\u0E32","\u0E44\u0E1F","\u0E44\u0E1F\u0E16\u0E19\u0E19","\u0E44\u0E1F\u0E17\u0E49\u0E32\u0E22","\u0E44\u0E1F\u0E1F\u0E49\u0E32","\u0E44\u0E1F\u0E25\u0E4C","\u0E44\u0E1F\u0E41\u0E14\u0E07","\u0E44\u0E21\u0E48","\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07","\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E23","\u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E44\u0E23\u0E48","\u0E44\u0E23\u0E49","\u0E44\u0E23\u0E49\u0E2A\u0E32\u0E22","\u0E44\u0E25\u0E01\u0E4C","\u0E44\u0E25\u0E19\u0E4C","\u0E44\u0E25\u0E1F\u0E4C","\u0E44\u0E25\u0E48","\u0E44\u0E27\u0E49","\u0E44\u0E27\u0E49\u0E27\u0E32\u0E07\u0E43\u0E08","\u0E44\u0E27\u0E49\u0E43\u0E08","\u0E44\u0E2B\u0E19","\u0E44\u0E2B\u0E21","\u0E44\u0E2B\u0E27","\u0E44\u0E2B\u0E27\u0E49","\u0E44\u0E2B\u0E27\u0E49\u0E04\u0E23\u0E39","\u0E44\u0E2D"];var Y0=new Set(nu),Z0=16,su=/[\u0E00-\u0E7F]+/g,J0=/[\u0E30-\u0E3A\u0E45\u0E47-\u0E4E\u0E46\u0E2F]/,$0=/[\u0E40-\u0E44]$/,K0=/^(ไม่|การ|ความ|ผู้|นัก|ข้อ|ที่|มี|เป็น|ใน|ของ|และ|หรือ|ให้|จะ|ได้|เพราะ)$/,j0=/^(ว่า|ได้|แล้ว|ๆ|ฯ|ๆๆ)$/;function Q0(i){let t=i.length,e=Array(t+1).fill(1e9),n=Array(t+1).fill(0);e[0]=0;let s=a=>a===t||!J0.test(i[a])&&!$0.test(i[a-1]);for(let a=0;a<t;a++)if(!(e[a]>=1e9)){for(let l=a+1;l<=Math.min(t,a+Z0);l++){if(!s(l))continue;let c=Y0.has(i.slice(a,l)),h=e[a]+(c?1:2.5*(l-a));(h<e[l]||h===e[l]&&c&&l-a>l-n[l])&&(e[l]=h,n[l]=a)}if(e[t]>=1e9&&a===t-1)return[i]}let r=[];for(let a=t;a>0;a=n[a])r.unshift(i.slice(n[a],a));let o=[];for(let a of r){let l=o[o.length-1];l&&(K0.test(l)||j0.test(a))&&l.length+a.length<=11?o[o.length-1]=l+a:o.push(a)}return o}var tv=i=>{let t=document.createElement("span");t.className="th";let e=0,n=i.data,s=[];for(let o of n.matchAll(su))o.index>e&&s.push([n.slice(e,o.index)]),Q0(o[0]).forEach(a=>s.push([a,1])),e=o.index+o[0].length;e<n.length&&s.push([n.slice(e)]);let r="";s.forEach(([o,a],l)=>{if(!a){t.append(o);return}l&&s[l-1][1]&&t.append(document.createElement("wbr"));let c=document.createElement("span");c.textContent=o,t.append(c)}),i.replaceWith(t)};function iu(i){let t=[],e=document.createTreeWalker(i,4);for(;e.nextNode();){let n=e.currentNode,s=n.parentElement;!s||s.closest(".th,textarea,select,option,script,style")||(n.data.match(su)||[]).join("").length<9||t.push(n)}t.forEach(tv)}var ru=i=>new MutationObserver(t=>{for(let e of t)for(let n of e.addedNodes)n.nodeType===1?iu(n):n.nodeType===3&&n.parentElement&&!n.parentElement.closest(".th")&&iu(n.parentElement)}).observe(i,{childList:!0,subtree:!0});var Mn={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{t==null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}};var Gn=!window.API,ks=null,$i=i=>{ks=i,Gn||Mn.set("civic-tok",i)};Gn||(ks=Mn.get("civic-tok"));var Ta=i=>new Promise(t=>setTimeout(t,i));async function Ki(i,...t){if(Gn){await Ta(window.NOR?0:180);let n=JSON.parse(JSON.stringify(window.DEMO_SRV(JSON.stringify({fn:i,a:t}))));if(n.e)throw new Error(n.e);return n.r}let e;for(let n=0;n<3;n++)try{let s=new AbortController,r=setTimeout(()=>s.abort(),35e3),o=await fetch(window.API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:i,a:t}),signal:s.signal});clearTimeout(r);let a=await o.json();if(a.e)throw e=new Error(a.e),e.srv=1,e;return a.r}catch(s){if(s.srv)throw s;if(e=s,ev[i])break;await Ta(900*(n+1))}throw new Error("\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E23\u0E30\u0E1A\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}var ev={wsSubmit:1,bonusAnswer:1},Ee=(i,...t)=>Ki(i,ks,...t),Ji=[],wa=!1,Ea=()=>{},au=i=>Ea=i,Aa=(...i)=>{Ji.push(i),nv()};async function nv(){if(!wa){for(wa=!0;Ji.length;)try{await Ee(...Ji[0]),Ji.shift(),Ea(!0)}catch(i){if(i.srv||Gn){Ji=[],Ea(!1,i.message);break}Ea(!1,"\u0E40\u0E19\u0E47\u0E15\u0E2B\u0E25\u0E38\u0E14 \u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E43\u0E2B\u0E21\u0E48"),await Ta(2500)}wa=!1}}var Zl=async()=>{for(;Ji.length||wa;)await Ta(120)},ou=()=>{Ji=[]};var Dn=window.PUB,Ra="\u0E01\u0E02\u0E04\u0E07\u0E08",Fe=6,li=3,Jl=200,it=i=>document.getElementById(i),ci=matchMedia("(prefers-reduced-motion:reduce)").matches,wt=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bn=i=>new Promise(t=>setTimeout(t,i)),Ri=i=>wt(i).replace(/\n/g,"<br>"),ji=["\u0E22\u0E48\u0E32\u0E19\u0E15\u0E25\u0E32\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E27\u0E31\u0E14","\u0E22\u0E48\u0E32\u0E19\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33","\u0E25\u0E32\u0E19\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07"],iv={b:[["b1","\u0E2B\u0E19\u0E49\u0E32\u0E21\u0E49\u0E32\u0E2A\u0E31\u0E49\u0E19"],["b2","\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E01"],["b3","\u0E23\u0E2D\u0E07\u0E17\u0E23\u0E07\u0E2A\u0E31\u0E49\u0E19"]],g:[["g1","\u0E1A\u0E4A\u0E2D\u0E1A"],["g2","\u0E2B\u0E32\u0E07\u0E21\u0E49\u0E32"],["g3","\u0E40\u0E1B\u0E35\u0E22\u0E04\u0E39\u0E48"]]},lu=["#f1d2b6","#dcb08a","#b8835c","#7d5236"],cu=["#2f6fd0","#ee6a9c","#f0b429","#3f9e63","#7f5cc8"],sv={mind:"\u0E21\u0E32\u0E22\u0E14\u0E4C",phum:"\u0E20\u0E39\u0E21\u0E34",nam:"\u0E19\u0E49\u0E33",praew:"\u0E41\u0E1E\u0E23\u0E27",ton:"\u0E15\u0E49\u0E19\u0E02\u0E49\u0E32\u0E27"},rv=["\u0E2A\u0E34\u0E48\u0E07\u0E40\u0E2A\u0E1E\u0E15\u0E34\u0E14","\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21","\u0E01\u0E32\u0E23\u0E17\u0E38\u0E08\u0E23\u0E34\u0E15","\u0E04\u0E27\u0E32\u0E21\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07"],Le={h:"b1",s:1,b:0},hu=i=>{i&&(/^[bg][123]$/.test(i.h)&&(Le.h=i.h),lu[i.s]&&(Le.s=i.s),cu[i.b]&&(Le.b=i.b))};try{hu(JSON.parse(Mn.get("civic-look")||"{}"))}catch{}function uu(i){let t=null,e="1",n={},s=0,r=0,o=!1,a=!1,l,c,h=it("sheet");[h,it("dlg"),it("say"),it("wait")].forEach(ru);let f=()=>i.sheet(h.classList.contains("on")?h.offsetHeight+d:0),d=0;if(new ResizeObserver(f).observe(h),window.visualViewport){let T=visualViewport,C=()=>{d=Math.max(0,Math.round(innerHeight-T.height-T.offsetTop)),h.style.bottom=d+"px",document.documentElement.style.setProperty("--vh",T.height+"px"),f()};T.addEventListener("resize",C),T.addEventListener("scroll",C),C()}let p=(T,C="")=>{h.className="on "+C,h.innerHTML=T,f();let P=it("sc");P&&(P.scrollTop=0)},v=()=>{clearInterval(r),i.kind===2?p('<div id="sc"><h1>\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32</h1></div>',"walk"):(h.className="",f())},M=(T,C=2e3)=>{it("say").textContent=T,it("say").classList.add("on"),clearTimeout(l),C&&(l=setTimeout(()=>it("say").classList.remove("on"),C))},m=()=>it("say").classList.remove("on"),u=(T,C,P,O=Fe)=>{it("prog").textContent=T,it("zn").textContent=C||"",it("dots").innerHTML=P===void 0?"":Array.from({length:O},(X,$)=>'<i class="'+($<P?"on":"")+'"></i>').join("")},A=(T,C,P)=>new Promise(O=>{let X=it("dlg");X.innerHTML="<div><p>"+wt(T)+'</p><div class="two"><button class="go alt">'+wt(P)+'</button><button class="go">'+wt(C)+"</button></div></div>",X.classList.add("on");let[$,dt]=X.querySelectorAll("button");dt.focus();let lt=Wt=>{X.classList.remove("on"),O(Wt)};dt.onclick=()=>lt(!0),$.onclick=()=>lt(!1)}),E,b=T=>{let C=it("wait");clearTimeout(E),C.classList.toggle("on",!!T),T&&(C.children[0].textContent=T.replace(/…$/,""),C.children[2].textContent="\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48",E=setTimeout(()=>C.children[2].textContent="\u0E19\u0E32\u0E19\u0E01\u0E27\u0E48\u0E32\u0E1B\u0E01\u0E15\u0E34\u0E19\u0E34\u0E14\u0E2B\u0E19\u0E48\u0E2D\u0E22 \u0E2D\u0E22\u0E48\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E07\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49",6e3))},L=async(T,C,P)=>{let O=0,X=!1,$=setInterval(()=>{if(P!==s){clearInterval($),X&&b(),X=!1;return}O=i.walking()?0:O+1,O>4&&!X&&(X=!0,b(C))},200);try{await T}finally{clearInterval($),X&&b()}},R=async(T,C)=>{if(!o){o=!0,b(T);try{let P=await C();if(P&&P.ok===!1)throw new Error(P.error||"\u0E17\u0E33\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");return P}catch(P){return/เข้าระบบใหม่/.test(P.message)&&($i(null),k()),M(P.message,4200),null}finally{o=!1,b()}}},I=T=>T===s,B=(T,C)=>{let P=it("view");P.textContent=T,P.hidden=!T,P.onclick=C},g=()=>i.low?B(i.low()?"\u0E20\u0E32\u0E1E: \u0E40\u0E1A\u0E32":"\u0E20\u0E32\u0E1E: \u0E2A\u0E27\u0E22",()=>{i.low(!i.low()),g()}):B(""),y=T=>{let C=Dn.C[T]||["",""],P=it("big"),O=P.querySelector("img");O.src="img/"+T+".jpg",O.alt=C[0],P.querySelector("div").textContent=C[0]+" \u0E20\u0E32\u0E1E: "+C[1],P.classList.add("on")};it("big").querySelector("button").onclick=()=>it("big").classList.remove("on");let S=(T,C="ph")=>'<button class="'+C+'" data-ph="'+T+'" aria-label="\u0E14\u0E39\u0E20\u0E32\u0E1E '+wt((Dn.C[T]||[""])[0])+'" style="background-image:url(img/'+T+'.jpg)"><span>\u0E41\u0E15\u0E30\u0E02\u0E22\u0E32\u0E22</span></button>';h.addEventListener("click",T=>{let C=T.target.closest("[data-ph]");C&&y(C.dataset.ph)}),addEventListener("pointerdown",T=>{i.walking()&&!T.target.closest("button")&&i.fast()}),au((T,C)=>{it("net").textContent=T?"":C,it("net").classList.toggle("on",!T)}),document.addEventListener("visibilitychange",()=>{document.hidden&&a&&(Aa("examFlag",+e,"leave"),setTimeout(()=>M("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E23\u0E30\u0E1A\u0E1A\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E39\u0E40\u0E2B\u0E47\u0E19\u0E41\u0E25\u0E49\u0E27",4e3),400))}),h.addEventListener("paste",T=>{T.target.matches("textarea,input[type=text]")&&(T.preventDefault(),M("\u0E27\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E14\u0E49\u0E27\u0E22\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E19\u0E30",2600),a&&Aa("examFlag",+e,"paste"))});let H=T=>{n.at=Date.now(),n.look={...Le},t&&!Gn&&Mn.set("civic-d:"+t.id,JSON.stringify(n)),clearTimeout(c),t&&!t.trial&&(c=setTimeout(()=>Ee("save",{...n,created:!0,house:n.house||{},exp:t.exp}).catch(()=>{}),T?50:15e3))};async function k(){s++,a=!1,t=null,ou(),i.home(),u("\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E2A31101 \u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07"),g();let T='<div class="two"><button class="go alt" id="bt">\u0E04\u0E23\u0E39\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</button><button class="go" id="b1" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</button></div>';b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07");let C;try{C=await Ki("rooms"),b()}catch(X){b(),p('<div id="sc"><h1>\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</h1><p class="sm">'+wt(X.message)+'</p></div><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button>'),it("b1").onclick=k;return}p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E25\u0E40\u0E21\u0E37\u0E2D\u0E07</h1><label class="f">\u0E2B\u0E49\u0E2D\u0E07<select id="rm"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07</option>'+C.map(X=>"<option>"+wt(X.room)+"</option>").join("")+'</select></label><label class="f">\u0E0A\u0E37\u0E48\u0E2D<select id="nm" disabled><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19</option></select></label><label class="f">PIN 4 \u0E2B\u0E25\u0E31\u0E01<input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" disabled></label><p class="sm" id="hint">'+(C.length?"":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E2A\u0E48\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E43\u0E19\u0E0A\u0E35\u0E15")+"</p></div>"+T);let P=[],O=()=>{let X=P.find(dt=>dt.no==it("nm").value);it("pin").disabled=!X,it("hint").textContent=X?X.hasPin?"\u0E43\u0E0A\u0E49 PIN \u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E44\u0E27\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E16\u0E49\u0E32\u0E25\u0E37\u0E21\u0E43\u0E2B\u0E49\u0E1A\u0E2D\u0E01\u0E04\u0E23\u0E39":"\u0E40\u0E02\u0E49\u0E32\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01 \u0E15\u0E31\u0E49\u0E07 PIN \u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 4 \u0E2B\u0E25\u0E31\u0E01\u0E17\u0E35\u0E48\u0E08\u0E33\u0E44\u0E14\u0E49":"";let $=X&&/^\d{4}$/.test(it("pin").value);it("b1").disabled=!$,it("b1").textContent=it("rm").value?X?$?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E2A\u0E48 PIN 4 \u0E2B\u0E25\u0E31\u0E01":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E01\u0E48\u0E2D\u0E19":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19"};it("rm").onchange=async()=>{P=[];let X=it("rm").value;if(X){let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E0A\u0E37\u0E48\u0E2D\u2026",()=>Ki("roster",X));if(!$)return;P=$}it("nm").innerHTML='<option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D</option>'+P.map($=>'<option value="'+$.no+'">'+$.no+". "+wt($.name)+"</option>").join(""),it("nm").disabled=!P.length,O()},it("nm").onchange=O,it("pin").oninput=O,it("b1").onclick=async()=>{let X=P.find(dt=>dt.no==it("nm").value);if(!X||!X.hasPin&&!await A("\u0E15\u0E31\u0E49\u0E07 PIN "+it("pin").value+" \u0E43\u0E2B\u0E49 "+X.name+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E08\u0E33\u0E44\u0E27\u0E49\u0E43\u0E0A\u0E49\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21","\u0E43\u0E0A\u0E48 \u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E41\u0E01\u0E49\u0E01\u0E48\u0E2D\u0E19"))return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>Ki("login",it("rm").value,X.no,it("pin").value));$&&($i($.token),tt())},it("bt").onclick=()=>Gn?nt(window.DEMO_PIN):Z()}function Z(){p('<div id="sc"><h1>\u0E04\u0E23\u0E39\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</h1><p class="sm">\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E38\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22 \u0E1C\u0E25\u0E44\u0E21\u0E48\u0E25\u0E07\u0E15\u0E32\u0E23\u0E32\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19</p><label class="f">PIN \u0E04\u0E23\u0E39<input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></label></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E42\u0E2B\u0E21\u0E14\u0E04\u0E23\u0E39</button></div>'),it("bx").onclick=k,it("b1").onclick=()=>nt(it("pin").value)}async function nt(T){let C=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E42\u0E2B\u0E21\u0E14\u0E04\u0E23\u0E39\u2026",async()=>{let P=await Ki("tLogin",T);return P.ok?Ki("trialLogin",P.tt):P});C&&($i(C.token),tt())}let Y=T=>T.split(" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08: "),at=T=>T?T.done?T.fate==="remed"&&!T.remedDone?"\u0E44\u0E14\u0E49 "+T.mc+"/"+T.of+" \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23":T.fate==="bonus"&&!T.bonusTried?"\u0E44\u0E14\u0E49 "+T.mc+"/"+T.of+" \u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E23\u0E2D\u0E2D\u0E22\u0E39\u0E48":"\u0E44\u0E14\u0E49 "+T.mc+"/"+T.of+(T.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+T.bonus:""):T.i>=30?"\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19":"\u0E17\u0E33\u0E16\u0E36\u0E07\u0E02\u0E49\u0E2D "+T.i:"";function q(){let T=t.u[e],C=[],P=n.wsd||{};for(let $ of T.order){let dt=T.ws[$],[lt,Wt]=Y(dt.title),ee=P[e+":"+$];C.push({b:lt,t:lt+" "+Wt,s:dt.status==="ok"?"\u0E44\u0E14\u0E49 "+dt.score+" \u0E40\u0E15\u0E47\u0E21 10":dt.status==="redo"?"\u0E04\u0E23\u0E39\u0E43\u0E2B\u0E49\u0E41\u0E01\u0E49\u0E41\u0E25\u0E49\u0E27\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48":dt.tries?"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":dt.open?ee&&Object.keys(ee.ans||{}).length?"\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49":"\u0E17\u0E33\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:dt.open||dt.tries>0,done:dt.tries>0&&dt.status!=="redo",go:()=>xe($)})}let O=T.ex,X=O&&O.done&&!(O.fate==="remed"&&!O.remedDone)&&!(O.fate==="bonus"&&!O.bonusTried);return C.push({t:"\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22 30 \u0E02\u0E49\u0E2D",s:O?at(O):T.exam?"\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27":"\u0E04\u0E23\u0E39\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14",on:T.exam||!!O,done:!!X,go:()=>O&&O.done?te():Ut()}),C.push({t:"\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01",s:T.prac?"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+T.pr+"/30":"\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E2D\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08",on:T.prac,done:T.pr>=30,go:pe}),C.push({t:"\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level",s:"\u0E16\u0E39\u0E01\u0E41\u0E25\u0E49\u0E27 "+T.al.ok+"/"+T.al.n,on:T.open,done:T.al.ok>=T.al.n,go:J}),C}async function tt(T){s++,a=!1,clearInterval(r),m();let C=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07\u2026",()=>Ee("home"));if(!C){!t&&ks?(p('<div id="sc"><h1>\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</h1></div><div class="two"><button class="go alt" id="bx">\u0E40\u0E02\u0E49\u0E32\u0E43\u0E2B\u0E21\u0E48</button><button class="go" id="b1">\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button></div>'),it("bx").onclick=()=>{$i(null),k()},it("b1").onclick=()=>tt()):t&&ut();return}let P=!t||t.id!==C.id;if(t=C,P){let O=null;if(!Gn)try{O=JSON.parse(Mn.get("civic-d:"+C.id))}catch{}let X=C.state||{};n=O&&(O.at||0)>(X.at||0)?{...X,...O}:X,hu(n.look),await i.dress(Le);let $=Mn.get("civic-unit");if(e=t.u[$]&&t.u[$].open?$:Object.keys(t.u).find(dt=>t.u[dt].open)||"1",!C.trial&&!X.created)return H(!0),It(!0)}ut()}function ut(){s++,a=!1,clearInterval(r),i.home(),Mn.set("civic-unit",e);let T=t.u[e],C=q(),P=C.find($=>$.on&&!$.done),O=t.exp/Jl|0,X=Object.values(t.u).reduce(($,dt)=>$+dt.z.length,0);u("\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e,T.t),g(),p('<div class="me"><b>'+wt(t.name)+"</b><span>\u0E40\u0E25\u0E40\u0E27\u0E25 "+(O+1)+" \xB7 "+t.exp+' EXP</span><i><u style="width:'+t.exp%Jl/Jl*100+'%"></u></i></div>'+(t.ann?'<p class="ann">'+wt(t.ann)+"</p>":"")+'<div class="un" role="group" aria-label="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E19\u0E48\u0E27\u0E22">'+Object.keys(t.u).map($=>'<button data-u="'+$+'" class="'+(t.u[$].open?"":"off")+'" aria-label="\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+$+" "+wt(t.u[$].t)+'" aria-pressed="'+($===e)+'">'+$+"</button>").join("")+'</div><div id="sc" class="st">'+C.map(($,dt)=>'<button data-i="'+dt+'" class="'+($.done?"done":$===P?"nx":"")+'" '+($.on?"":"disabled")+"><b>"+wt($.t)+"</b><span>"+wt($.s)+"</span></button>").join("")+"</div>"+(P?'<button class="go" id="b1">'+(P.s==="\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49"||/ถึงข้อ|เหลือ/.test(P.s)?"\u0E17\u0E33\u0E15\u0E48\u0E2D: ":"\u0E40\u0E23\u0E34\u0E48\u0E21: ")+wt(P.b||P.t)+"</button>":"")+'<div class="tri"><button id="bd">\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27</button><button id="bc">\u0E01\u0E32\u0E23\u0E4C\u0E14 '+X+'/35</button><button id="bo">'+(t.trial?"\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07":"\u0E2D\u0E2D\u0E01")+"</button></div>","home"),h.querySelectorAll("[data-u]").forEach($=>$.onclick=()=>{e=$.dataset.u,ut()}),h.querySelectorAll("[data-i]").forEach($=>$.onclick=()=>C[$.dataset.i].go()),P&&(it("b1").onclick=P.go),it("bd").onclick=()=>It(),it("bc").onclick=()=>$t(),it("bo").onclick=async()=>{if(t.trial)if(await A("\u0E25\u0E49\u0E32\u0E07\u0E1C\u0E25\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19","\u0E25\u0E49\u0E32\u0E07","\u0E44\u0E21\u0E48\u0E25\u0E49\u0E32\u0E07")){for(let $ in n.wsd||{})$.startsWith(e+":")&&delete n.wsd[$];await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E25\u0E49\u0E32\u0E07\u2026",()=>Ee("trialReset",+e,!1)),tt(!0)}else await A("\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u0E02\u0E2D\u0E07\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E44\u0E2B\u0E21","\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&($i(null),k());else await A("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E01\u0E21\u0E1A\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E17\u0E33\u0E44\u0E27\u0E49\u0E44\u0E21\u0E48\u0E2B\u0E32\u0E22","\u0E2D\u0E2D\u0E01","\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D")&&(await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u2026",()=>Ee("save",{...n,created:!0,house:n.house||{},exp:t.exp})),$i(null),k())}}let Et;function It(T){i.room(),u("\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"),g();let C=Le.h[0],P=X=>'aria-pressed="'+X+'"';p('<div id="sc"><div class="row"><button data-g="b" '+P(C==="b")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E0A\u0E32\u0E22</button><button data-g="g" '+P(C==="g")+'>\u0E19\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E19\u0E2B\u0E0D\u0E34\u0E07</button></div><h2>\u0E17\u0E23\u0E07\u0E1C\u0E21</h2><div class="row">'+iv[C].map(X=>'<button class="hr" data-h="'+X[0]+'" aria-label="'+X[1]+'" '+P(Le.h===X[0])+' style="background-image:url(img/th_'+X[0]+'.webp)"></button>').join("")+'</div><div class="two"><div><h2>\u0E2A\u0E35\u0E1C\u0E34\u0E27</h2><div class="row">'+lu.map((X,$)=>'<button class="sw" data-s="'+$+'" aria-label="\u0E2A\u0E35\u0E1C\u0E34\u0E27\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+($+1)+'" '+P(Le.s===$)+' style="background-color:'+X+'"></button>').join("")+'</div></div><div><h2>\u0E2A\u0E35\u0E01\u0E23\u0E30\u0E40\u0E1B\u0E4B\u0E32\u0E40\u0E1B\u0E49</h2><div class="row">'+cu.map((X,$)=>'<button class="sw" data-b="'+$+'" aria-label="\u0E2A\u0E35\u0E40\u0E1B\u0E49\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 '+($+1)+'" '+P(Le.b===$)+' style="background-color:'+X+'"></button>').join("")+'</div></div></div></div><button class="go" id="b1">'+(T?"\u0E40\u0E02\u0E49\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E27\u0E19\u0E35\u0E49")+"</button>"),it("b1").onclick=()=>{Mn.set("civic-look",JSON.stringify(Le)),H(!0),i.face("calm"),ut()};let O=(X,$)=>h.querySelectorAll("["+X+"]").forEach(dt=>dt.onclick=async()=>{$(dt.getAttribute(X)),await i.dress({...Le}),It(T),i.face("happy"),i.jump(.5),clearTimeout(Et),Et=setTimeout(()=>it("prog").textContent==="\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23"&&i.face("calm"),1200)});O("data-g",X=>{Le.h[0]!==X&&(Le.h=X+Le.h[1])}),O("data-h",X=>Le.h=X),O("data-s",X=>Le.s=+X),O("data-b",X=>Le.b=+X)}function $t(){u("\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E30\u0E2A\u0E21","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let T=Dn.U[e].F,C=t.u[e].z;p('<div class="un">'+Object.keys(t.u).map(P=>'<button data-u="'+P+'" aria-pressed="'+(P===e)+'">'+P+"</button>").join("")+'</div><div id="sc"><p class="sm">'+(C.length<5?"\u0E1C\u0E48\u0E32\u0E19\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E43\u0E19\u0E2A\u0E2D\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01 \u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E43\u0E1A\u0E19\u0E31\u0E49\u0E19 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07":"\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E2A\u0E23\u0E38\u0E1B\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E25\u0E31\u0E07")+'</p><div class="cd">'+T.map((P,O)=>C.includes(O)?'<button data-c="'+O+'" style="--c:'+P.c[0]+'"><i style="background-image:url(img/'+P.k+'_idle.webp)"></i><b>'+wt(P.n)+"</b></button>":'<div class="no"><i style="background-image:url(img/'+P.k+'_idle.webp)"></i><b>'+ji[O]+"</b></div>").join("")+'</div></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall"),it("b1").onclick=ut,h.querySelectorAll("[data-u]").forEach(P=>P.onclick=()=>{e=P.dataset.u,$t()}),h.querySelectorAll("[data-c]").forEach(P=>P.onclick=()=>j(+P.dataset.c,$t))}function j(T,C){let P=Dn.U[e].F[T];p('<div id="sc" class="cb" style="--c:'+P.c[0]+'"><div class="cf"><i style="background-image:url(img/'+P.k+'_idle.webp)"></i><div><h1>'+wt(P.n)+'</h1><p class="sm">'+wt(P.d)+"</p></div></div>"+P.s.map(O=>Dn.K[O]).filter(Boolean).map(O=>'<div class="ex"><strong>'+wt(O[0])+"</strong><p>"+Ri(O[2])+'</p><p class="sm">'+wt(O[1])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A</button>',"tall"),it("b1").onclick=C}let rt=[],ct=0,ft="",yt=-1,Nt=[],Bt=[],ie=0,Vt=()=>ft==="exam",ce=()=>Dn.U[e].F,F=T=>T%Fe>=li,Xe=()=>u((Vt()?"\u0E2A\u0E2D\u0E1A ":"\u0E1D\u0E36\u0E01 ")+"\u0E02\u0E49\u0E2D "+(ct+1)+"/"+rt.length,ji[ct/Fe|0],ct%Fe),jt=()=>B("\u0E1E\u0E31\u0E01",async()=>{await A(Vt()?"\u0E1E\u0E31\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E2D\u0E1A\u0E44\u0E27\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E17\u0E33\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":"\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01\u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E04\u0E23\u0E1A\u0E22\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49","\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01","\u0E17\u0E33\u0E15\u0E48\u0E2D")&&(s++,clearInterval(r),Vt()&&(b("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026"),await Zl(),b()),tt())});function Qt(T,C,P){ft=T,rt=C,ct=P,Nt=[],Bt=[],ie=0,s++;let O=s;a=T==="exam",o=!1,i.set(Zi[e].map((X,$)=>({key:X,stop:$*Fe+2})),ce()),i.from((ct/li|0)*li+(ct?2:0)),jt(),v(),M(ji[ct/Fe|0],1800),Dt(O)}async function Ut(){let T=t.u[e],C="";if(!T.ex&&(p('<div id="sc"><h1>\u0E2A\u0E2D\u0E1A\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 '+e+'</h1><div class="ex"><p>30 \u0E02\u0E49\u0E2D \u0E41\u0E25\u0E49\u0E27\u0E15\u0E48\u0E2D\u0E14\u0E49\u0E27\u0E22\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 2 \u0E02\u0E49\u0E2D \u0E2A\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p><p>\u0E41\u0E15\u0E48\u0E25\u0E30\u0E02\u0E49\u0E2D\u0E08\u0E31\u0E1A\u0E40\u0E27\u0E25\u0E32 \u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E44\u0E21\u0E48\u0E1A\u0E2D\u0E01\u0E16\u0E39\u0E01\u0E1C\u0E34\u0E14\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32\u0E08\u0E30\u0E08\u0E1A</p><p>\u0E16\u0E49\u0E32\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E2A\u0E2D\u0E1A \u0E04\u0E23\u0E39\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07</p></div>'+(t.needCode&&!t.trial?'<label class="f">\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E2D\u0E1A\u0E08\u0E32\u0E01\u0E04\u0E23\u0E39<input id="cd" autocomplete="off"></label>':"")+'</div><div class="two"><button class="go alt" id="bx">\u0E22\u0E31\u0E07\u0E01\u0E48\u0E2D\u0E19</button><button class="go" id="b1">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2A\u0E2D\u0E1A</button></div>'),it("bx").onclick=ut,!await new Promise(X=>it("b1").onclick=()=>{C=it("cd")?it("cd").value:"",X(1)})))return;let P=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",()=>Ee("examStart",+e,C));if(!P)return T.ex||!t?0:Ut();if(Zt=P.w,ht=P.wset,P.i>=P.items.length)return ft="exam",a=!0,s++,i.set(),i.hall(!0),jt(),Ft(0);Qt("exam",P.items,P.i)}async function pe(){let T=ce();u("\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E22\u0E48\u0E32\u0E19\u0E44\u0E2B\u0E19\u0E01\u0E48\u0E2D\u0E19</h1><p class="sm">\u0E23\u0E39\u0E49\u0E1C\u0E25\u0E17\u0E31\u0E19\u0E17\u0E35\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22 \u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E16\u0E39\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E44\u0E14\u0E49\u0E02\u0E49\u0E2D\u0E25\u0E30 2 EXP</p><div class="go2">'+T.map((P,O)=>'<button data-f="'+O+'"><i style="background-image:url(img/'+P.k+'_idle.webp)"></i>'+ji[O].replace("\u0E22\u0E48\u0E32\u0E19","").replace("\u0E25\u0E32\u0E19","")+"</button>").join("")+'</div></div><div class="two"><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A</button><button class="go" id="b1">\u0E1D\u0E36\u0E01\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E19\u0E48\u0E27\u0E22</button></div>');let C=async P=>{let O=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01\u2026",()=>Ee("pracStart",+e));O&&Qt("prac",O.items,P*Fe)};it("bx").onclick=ut,it("b1").onclick=()=>C(0),h.querySelectorAll("[data-f]").forEach(P=>P.onclick=()=>C(+P.dataset.f))}async function Dt(T){let C=ct/Fe|0;if(Xe(),v(),F(ct)){if(await L(i.toFoe(C),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E1B\u0E31\u0E0D\u0E2B\u0E32",T),!I(T))return;let P=ce()[C];if(M(P.n+" \u0E02\u0E27\u0E32\u0E07\u0E17\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48",0),await bn(ci?200:900),!I(T))return;let O=Fe-ct%Fe;p('<div id="sc"><h1>'+wt(P.n)+'</h1><p class="sm">'+wt(P.d)+'</p></div><button class="go" id="b1">\u0E23\u0E31\u0E1A\u0E21\u0E37\u0E2D '+O+" \u0E02\u0E49\u0E2D</button>"),it("b1").onclick=()=>{m(),Ct(P.n)}}else{if(await L(i.toNpc(C),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",T),!I(T))return;i.talk(C,ct%li),await bn(ci?50:350),I(T)&&Ct(Hn[Zi[e][C]])}}let w=()=>{let T=ct/Fe|0;Xe(),F(ct)?(i.shake(T,1),Ct(ce()[T].n)):(i.talk(T,ct%li),Ct(Hn[Zi[e][T]]))},_=(T,C)=>'<div class="ops'+(C?" one":"")+'">'+T.map((P,O)=>'<button data-k="'+O+'" aria-pressed="false"><b>'+(C===2?O+1:Ra[O])+"</b><span>"+wt(P)+"</span></button>").join("")+"</div>",V=(T,C)=>{let P=[...h.querySelectorAll(".ops button")];return P.forEach(O=>O.onclick=()=>{yt=+O.dataset.k,P.forEach(X=>{X.classList.toggle("sel",X===O),X.setAttribute("aria-pressed",X===O)}),it("ok").disabled=!1,it("ok").textContent=T(yt),i.face("sure"),C&&C()}),P},et=(T,C,P)=>{T.forEach(O=>O.disabled=!0),T[C].classList.add("right"),P>=0&&P!==C&&T[P].classList.add("wrong")},st=T=>T.replace(/ ((?:[กขคง] (?:และ )?)+ผิด)/g," / $1").split(" / "),Q=(T,C,P)=>{let O=document.createElement("div");O.className="ex",O.innerHTML='<strong style="color:var(--'+(T?"ok":"no")+')">'+C+"</strong>"+st(P).map($=>"<p>"+wt($)+"</p>").join("");let X=it("sc");X.append(O),X.scrollTo({top:O.offsetTop-X.offsetTop-6,behavior:ci?"auto":"smooth"})};function Ct(T){let C=rt[ct],P=C.secs;yt=-1;let O=!1;i.face("calm"),p('<div class="who"><b>'+wt(T)+" <em>\u0E16\u0E32\u0E21\u0E02\u0E49\u0E2D "+(ct%li+1)+" \u0E08\u0E32\u0E01 "+li+'</em></b><span id="ts"></span></div><div id="tm"><i></i></div><div id="sc"><div>'+(C.img?S(C.img):"")+'<h1 class="qq">'+wt(C.q)+"</h1></div>"+_(C.o)+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>');let X=V(Me=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[Me]),$=s,dt=async()=>{if(O||!I($))return;O=!0,it("big").classList.remove("on"),clearInterval(r);let Me=ct/Fe|0;if(X.forEach(ge=>ge.disabled=!0),it("ok").disabled=!0,it("ok").textContent=yt<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27",u(it("prog").textContent,ji[Me],ct%Fe+1),Nt.push([ct,yt]),Vt())return Aa("examAnswer",+e,ct,yt<0?null:yt,yt<0),i.face("sure"),F(ct)&&i.shake(Me,.8),await bn(ci?120:600),_t($);let se=yt===C.a;Bt.push([C.qi,yt<0?-1:C.p[yt]]),et(X,C.a,yt),i.face(se?"happy":"sad"),se?F(ct)?i.cheer(Me):i.cheer():F(ct)&&i.shake(Me,.5),Q(se,se?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":(yt<0?"\u0E2B\u0E21\u0E14\u0E40\u0E27\u0E25\u0E32":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48")+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D "+Ra[C.a],C.e),it("ok").disabled=!1,it("ok").textContent="\u0E44\u0E1B\u0E15\u0E48\u0E2D",it("ok").onclick=()=>{it("ok").onclick=null,_t($)}};it("ok").onclick=dt;let lt=performance.now();clearInterval(r);let Wt=!1,ee=!1;r=setInterval(()=>{let Me=(performance.now()-lt)/1e3,se=Math.max(0,P-Me);it("tm").firstElementChild.style.width=se/P*100+"%",it("ts").textContent=(se/60|0)+":"+String(Math.floor(se%60)).padStart(2,"0"),Me>8&&!ee&&yt<0&&(ee=!0,i.face("think")),se<12&&!Wt&&(Wt=!0,i.face("shock")),se<=0&&dt()},200)}async function _t(T){if(!I(T))return;let C=ct%Fe,P=ct/Fe|0;if(ct++,ct%li)return w();if(v(),C<li)return i.hush(P),Dt(T);if(i.sad(P),i.face("happy"),i.jump(),await bn(900),!I(T))return;i.gone(P);let O=ce()[P],X=!t.u[e].z.includes(P);if(X&&t.u[e].z.push(P),M(O.w,2600),await bn(1900),!!I(T)){if(X&&(M("\u0E44\u0E14\u0E49\u0E01\u0E32\u0E23\u0E4C\u0E14 "+O.n,1900),await bn(900)),!Vt()){let $=Bt;Bt=[];let dt=Nt.slice(-Fe).filter(lt=>rt[lt[0]].a===lt[1]).length;if(Ee("pracSave",+e,$,P).then(lt=>{ie+=lt.add||0,lt.add&&M(ji[P]+" \u0E16\u0E39\u0E01 "+dt+" \u0E08\u0E32\u0E01 "+$.length+" \u0E44\u0E14\u0E49 "+lt.add+" EXP",2400)}).catch(lt=>M(lt.message,3e3)),await bn(300),!I(T))return}if(P<4)return Dt(T);u("\u0E16\u0E36\u0E07\u0E28\u0E32\u0E25\u0E32\u0E01\u0E25\u0E32\u0E07",ji[4],Fe),i.face("calm"),await i.hall(),I(T)&&(Vt()?Ft(0):At())}}async function At(){let T=Nt,C=T.filter(O=>rt[O[0]].a===O[1]).length;i.face(C>=T.length*.6?"happy":"calm"),i.jump(),await bn(200),u("\u0E08\u0E1A\u0E23\u0E2D\u0E1A\u0E1D\u0E36\u0E01","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e);let P=T.filter(O=>rt[O[0]].a!==O[1]);p('<div id="sc"><h1>\u0E1D\u0E36\u0E01\u0E16\u0E39\u0E01 '+C+" \u0E08\u0E32\u0E01 "+T.length+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(ie?"\u0E44\u0E14\u0E49\u0E40\u0E1E\u0E34\u0E48\u0E21 "+ie+" EXP ":"")+(P.length?"\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19":"\u0E16\u0E39\u0E01\u0E04\u0E23\u0E1A\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D")+"</p>"+P.map(([O])=>'<div class="ex"><p><b>'+wt(rt[O].q)+"</b></p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+wt(rt[O].o[rt[O].a])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>tt()}let Zt=[],ht="",St=()=>"civic-w:"+t.id+":"+e,Pt=null;function Ft(T){m();let C=Zt[T],P=s;(!Pt||Pt.k!==St())&&(Pt={k:St(),a:{},...JSON.parse(!Gn&&Mn.get(St())||"null")||{}}),u("\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19 "+(T+1)+"/"+Zt.length,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),i.face("think");let O=T+1===Zt.length;p('<div id="sc"><div class="ex"><p>'+Ri(C.scen)+"</p></div>"+C.subs.map((X,$)=>'<label class="fq">'+wt(X.q)+" <em>"+X.max+' \u0E04\u0E30\u0E41\u0E19\u0E19</em></label><textarea rows="4" data-w="'+T+"_"+$+'" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A">'+wt(Pt.a[T+"_"+$])+"</textarea>").join("")+'</div><div class="two">'+(T?'<button class="go alt" id="bx">\u0E02\u0E49\u0E2D\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32</button>':'<span class="sm mid">\u0E40\u0E01\u0E47\u0E1A\u0E23\u0E48\u0E32\u0E07\u0E43\u0E2B\u0E49\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</span>')+'<button class="go" id="b1">'+(O?"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A":"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall"),h.querySelectorAll("[data-w]").forEach(X=>X.oninput=()=>{Pt.a[X.dataset.w]=X.value,Gn||Mn.set(St(),JSON.stringify({a:Pt.a}))}),T&&(it("bx").onclick=()=>Ft(T-1)),it("b1").onclick=async()=>{if(!O)return Ft(T+1);let X=[];if(Zt.forEach((dt,lt)=>dt.subs.forEach((Wt,ee)=>{String(Pt.a[lt+"_"+ee]||"").trim()||X.push(lt+1+"."+(ee+1))})),!await A(X.length?"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E02\u0E49\u0E2D "+X.join(", ")+" \u0E2A\u0E48\u0E07\u0E40\u0E25\u0E22\u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E33\u0E15\u0E48\u0E2D":"\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 \u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A","\u0E17\u0E33\u0E15\u0E48\u0E2D"))return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u2026",async()=>(await Zl(),Ee("examFinish",+e,Pt.a)));!$||!I(P)||(a=!1,Mn.set(St(),null),Pt=null,t.u[e].ex=$.view.exam,t.u[e].prac=!0,te(!0))}}let Rt=T=>T.keys.map((C,P)=>'<div class="ln"><b style="color:var(--'+(C.ok?"ok":"no")+')">\u0E02\u0E49\u0E2D '+(P+1)+(C.ok?" \u0E16\u0E39\u0E01":" \u0E1C\u0E34\u0E14")+"</b> "+wt(C.q)+"<br>"+(C.ok?"":"\u0E15\u0E2D\u0E1A: "+wt(C.yours==null?"\u0E44\u0E21\u0E48\u0E17\u0E31\u0E19":C.yours)+"<br>")+"\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+wt(C.right)+"<br>"+st(C.why).map(wt).join("<br>")+"</div>").join("");function te(T){m();let C=t.u[e].ex,P=C.fate==="remed"&&!C.remedDone,O=C.fate==="bonus"&&!C.bonusTried;T||i.home(),B(""),i.face(P?"calm":"happy"),T&&!P&&i.cheer(),u("\u0E1C\u0E25\u0E2A\u0E2D\u0E1A","\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+e),p('<div id="sc"><h1>\u0E44\u0E14\u0E49 '+C.mc+" \u0E08\u0E32\u0E01 "+C.of+' \u0E02\u0E49\u0E2D</h1><p class="sm">'+(T?"\u0E44\u0E14\u0E49 "+C.mc*10+" EXP ":"")+(C.wscore==null?"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08":"\u0E02\u0E49\u0E2D\u0E40\u0E02\u0E35\u0E22\u0E19\u0E44\u0E14\u0E49 "+C.wscore+" \u0E40\u0E15\u0E47\u0E21 10")+(C.bonus?" \u0E42\u0E1A\u0E19\u0E31\u0E2A "+C.bonus+" \u0E04\u0E30\u0E41\u0E19\u0E19":"")+"</p>"+(C.wfb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+wt(C.wfb)+"</p></div>":"")+(P?'<div class="ex"><strong>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</strong><p>\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23 \u0E41\u0E01\u0E49\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E1E\u0E25\u0E32\u0E14\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 3 \u0E02\u0E49\u0E2D\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25 \u0E1C\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E1B\u0E23\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 60</p></div>':"")+(O?'<div class="ex"><strong>\u0E44\u0E14\u0E49\u0E23\u0E49\u0E2D\u0E22\u0E25\u0E30 80 \u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B</strong><p>\u0E21\u0E35\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A 3 \u0E02\u0E49\u0E2D \u0E02\u0E49\u0E2D\u0E25\u0E30 1 \u0E04\u0E30\u0E41\u0E19\u0E19 \u0E15\u0E2D\u0E1A\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27</p></div>':"")+((C.weak||[]).length?'<div class="ex"><strong>\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E17\u0E35\u0E48\u0E04\u0E27\u0E23\u0E17\u0E1A\u0E17\u0E27\u0E19</strong>'+C.weak.slice(0,4).map($=>'<div class="ln">'+wt($.name)+" \u0E1C\u0E34\u0E14 "+$.wrong+" \u0E02\u0E49\u0E2D</div>").join("")+"</div>":"")+(C.keys||t.u[e].key?'<details class="ex" id="ky"><summary>\u0E14\u0E39\u0E40\u0E09\u0E25\u0E22\u0E17\u0E38\u0E01\u0E02\u0E49\u0E2D</summary><div>'+(C.keys?Rt(C):"")+"</div></details>":"")+'</div><div class="'+(P||O?"two":"")+'"><button class="go'+(P||O?" alt":"")+'" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'+(P?'<button class="go" id="b1">\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23</button>':O?'<button class="go" id="b1">\u0E17\u0E33\u0E42\u0E1A\u0E19\u0E31\u0E2A</button>':"")+"</div>");let X=it("ky");X&&!C.keys&&(X.ontoggle=async()=>{if(!X.open||C.keys)return;let $=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E09\u0E25\u0E22\u2026",()=>Ee("status",+e));$&&$.exam&&$.exam.keys&&(C.keys=$.exam.keys,X.lastElementChild.innerHTML=Rt(C))}),it("bx").onclick=()=>tt(),P&&(it("b1").onclick=Ht),O&&(it("b1").onclick=xt)}async function Ht(){let T=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u2026",()=>Ee("remedStart",+e));if(!T)return;let C=T.items,P=Zi[e].slice(0,C.length),O=C.findIndex(lt=>!lt.ok);if(O<0)return tt();s++;let X=s;i.set(P.map((lt,Wt)=>({key:lt,stop:2+Wt*3}))),i.from(O?2+O*3:0),B("\u0E1E\u0E31\u0E01",()=>{s++,tt()});let $=async()=>{u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+"/"+C.length,O,C.length),v(),await L(i.toNpc(O),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",X),I(X)&&(i.talk(O,O),await bn(ci?50:350),I(X)&&dt())},dt=()=>{let lt=C[O],Wt=Dn.U[e].F.find(se=>se.s.includes(lt.card)),ee=(Wt?Wt.s:[lt.card]).map(se=>Dn.K[se]).filter(Boolean);yt=-1,i.face("calm"),p('<div class="who"><b>'+wt(Hn[P[O]])+" <em>\u0E16\u0E32\u0E21\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+" \u0E08\u0E32\u0E01 "+C.length+'</em></b></div><div id="sc"><p class="sm">'+wt(lt.topic)+"</p>"+(ee.length?'<details class="ex"><summary>\u0E17\u0E1A\u0E17\u0E27\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E15\u0E2D\u0E1A</summary>'+ee.map(se=>"<p><b>"+wt(se[0])+"</b> "+Ri(se[2])+"</p>").join("")+"</details>":"")+"<div>"+(lt.img?S(lt.img):"")+'<h1 class="qq">'+wt(lt.q)+"</h1></div>"+_(lt.o)+'<label class="fq">\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2D\u0E30\u0E44\u0E23\u0E08\u0E36\u0E07\u0E15\u0E2D\u0E1A\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49 <em>\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23</em></label><textarea id="rs" rows="3" placeholder="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07"></textarea></div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>',"tall");let Me=V(()=>"\u0E40\u0E2A\u0E19\u0E2D\u0E04\u0E33\u0E15\u0E2D\u0E1A");it("ok").onclick=async()=>{if(it("rs").value.replace(/\s/g,"").length<20){M("\u0E40\u0E02\u0E35\u0E22\u0E19\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 20 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23",2600),it("rs").focus();return}let se=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E15\u0E2D\u0E1A\u2026",()=>Ee("remedAnswer",+e,O,yt,it("rs").value));if(!(!se||!I(X))){if(!se.right){i.face("sad"),M("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E17\u0E1A\u0E17\u0E27\u0E19\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48",3e3);return}m(),C[O].ok=!0,Me.forEach(ge=>ge.disabled=!0),it("rs").disabled=!0,Me[yt].classList.add("right"),i.face("happy"),i.cheer(),u("\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23","\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48 "+(O+1)+"/"+C.length,O+1,C.length),Q(!0,"\u0E1C\u0E48\u0E32\u0E19\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27",se.why||""),it("ok").textContent=se.left?"\u0E44\u0E1B\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B":"\u0E1C\u0E48\u0E32\u0E19\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E23\u0E23\u0E21\u0E32\u0E18\u0E34\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27 \u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01",it("ok").onclick=()=>{if(!se.left||(i.hush(O),O=C.findIndex((ge,be)=>be>O&&!ge.ok),O<0))return tt();$()}}}};$()}function fe(T,C,P,O){let X=Zi[e].slice(0,T);s++;let $=s,dt=0;i.set(X.map((Wt,ee)=>({key:Wt,stop:2+ee*3}))),i.from(0),B("\u0E1E\u0E31\u0E01",()=>{s++,tt()});let lt=async()=>{u(C,"\u0E02\u0E49\u0E2D "+(dt+1)+"/"+T,dt,T),v(),await L(i.toNpc(dt),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",$),I($)&&(i.talk(dt,dt),await bn(ci?50:350),I($)&&(yt=-1,i.face("calm"),P(dt,Hn[X[dt]],()=>{I($)&&(i.hush(dt),dt++,dt<T?lt():O())})))};lt()}let U=(T,C)=>'<div class="who"><b>'+wt(T)+" <em>"+wt(C)+"</em></b></div>";async function xt(){let T=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E42\u0E1A\u0E19\u0E31\u0E2A\u2026",()=>Ee("bonusGet",+e));if(!T)return;let C=T.items.map(O=>({q:O.q.replace(/^โบนัส \d+: ?/,""),p:O.o.map((X,$)=>$).sort(()=>Math.random()-.5),o:O.o})),P=[];fe(C.length,"\u0E42\u0E1A\u0E19\u0E31\u0E2A",(O,X,$)=>{let dt=C[O];p(U(X,"\u0E16\u0E32\u0E21\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E02\u0E49\u0E2D "+(O+1)+" \u0E08\u0E32\u0E01 "+C.length)+'<div id="sc"><h1 class="qq">'+wt(dt.q)+"</h1>"+_(dt.p.map(lt=>dt.o[lt]))+'</div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>'),V(lt=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E15\u0E2D\u0E1A "+Ra[lt]),it("ok").onclick=()=>{it("ok").onclick=null,P[O]=dt.p[yt],$()}},async()=>{let O=async()=>{let X=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E42\u0E1A\u0E19\u0E31\u0E2A\u2026",()=>Ee("bonusAnswer",+e,P));if(!X){p('<div id="sc"><h1>\u0E22\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</h1></div><button class="go" id="b1">\u0E2A\u0E48\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button>'),it("b1").onclick=O;return}B(""),i.face("happy"),X.got&&i.cheer(),p('<div id="sc"><h1>\u0E44\u0E14\u0E49\u0E42\u0E1A\u0E19\u0E31\u0E2A '+X.got+" \u0E08\u0E32\u0E01 3 \u0E04\u0E30\u0E41\u0E19\u0E19</h1>"+C.map(($,dt)=>'<div class="ex"><strong style="color:var(--'+(P[dt]===X.right[dt]?"ok":"no")+')">'+(P[dt]===X.right[dt]?"\u0E16\u0E39\u0E01":"\u0E1C\u0E34\u0E14")+"</strong><p>"+wt($.q)+"</p><p>\u0E04\u0E33\u0E15\u0E2D\u0E1A: "+wt($.o[X.right[dt]])+"</p></div>").join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>tt()};O()})}async function J(){let T=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32\u2026",()=>Ee("alGet",+e));if(!T)return;let C=T.items,P=0;fe(C.length,"\u0E02\u0E49\u0E2D\u0E2A\u0E2D\u0E1A\u0E40\u0E01\u0E48\u0E32 A-Level",(O,X,$)=>{let dt=C[O];p(U(X,"\u0E16\u0E32\u0E21 A-Level \u0E1B\u0E35 "+dt.y+" \u0E02\u0E49\u0E2D "+dt.no+" \u0E44\u0E21\u0E48\u0E19\u0E31\u0E1A\u0E04\u0E30\u0E41\u0E19\u0E19")+'<div id="sc"><div>'+dt.s.map(Wt=>'<h1 class="qq">'+wt(Wt)+"</h1>").join("")+"</div>"+_(dt.o,2)+'<p class="sm">\u0E17\u0E35\u0E48\u0E21\u0E32: '+wt(dt.src)+'</p></div><button class="go" id="ok" disabled>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</button>');let lt=V(Wt=>"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E02\u0E49\u0E2D "+(Wt+1));it("ok").onclick=()=>{let Wt=yt===dt.k;et(lt,dt.k,yt),i.face(Wt?"happy":"sad"),Wt&&(P++,i.cheer()),Q(Wt,Wt?"\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48 \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E04\u0E37\u0E2D\u0E02\u0E49\u0E2D "+(dt.k+1),dt.w),Ee("alSave",+e,O,yt).then(ee=>{ee.add&&M("\u0E44\u0E14\u0E49 "+ee.add+" EXP")}).catch(ee=>M(ee.message,3e3)),it("ok").textContent=O+1<C.length?"\u0E02\u0E49\u0E2D\u0E16\u0E31\u0E14\u0E44\u0E1B":"\u0E16\u0E39\u0E01 "+P+" \u0E08\u0E32\u0E01 "+C.length+" \u0E08\u0E1A",it("ok").onclick=()=>{it("ok").onclick=null,$()}}},()=>tt())}let K=(T,C,P)=>"m"+T+"_"+C.id+(P==null?"":"_"+P);function Mt(T,C){let P=[];return T.parts.forEach(O=>{O.opt||((O.t==="text"||O.t==="line")&&P.push(K(C,O)),O.t==="table"&&O.rows.forEach((X,$)=>O.cols.forEach((dt,lt)=>P.push(K(C,O,$+"_"+lt)))),(O.t==="tree"||O.t==="letter")&&O.fields.forEach(X=>P.push(K(C,O,X[0]))),O.t==="chat"&&P.push(K(C,O,"type"),K(C,O,"reply")))}),P}function bt(T,C,P){let O=lt=>wt(P[lt]),X=(lt,Wt=3,ee="\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E04\u0E33\u0E15\u0E2D\u0E1A")=>'<textarea data-f="'+lt+'" rows="'+Wt+'" placeholder="'+wt(ee)+'">'+O(lt)+"</textarea>",$=(lt,Wt="")=>'<input type="text" data-f="'+lt+'" placeholder="'+wt(Wt)+'" value="'+O(lt)+'">',dt=(lt,Wt)=>'<select data-f="'+lt+'"><option value="">\u0E40\u0E25\u0E37\u0E2D\u0E01</option>'+Wt.map(ee=>"<option"+(P[lt]===ee?" selected":"")+">"+wt(ee)+"</option>").join("")+"</select>";return C.t==="text"?'<label class="fq">'+wt(C.q)+"</label>"+X(K(T,C)):C.t==="line"?'<label class="fq">'+wt(C.q)+"</label>"+$(K(T,C),C.ph):C.t==="table"?C.rows.map((lt,Wt)=>'<div class="tr"><b>'+wt(isNaN(+lt)?lt:"\u0E02\u0E49\u0E2D "+lt)+"</b>"+C.cols.map((ee,Me)=>'<label class="f">'+wt(ee[0])+(ee[1]==="sel"?dt(K(T,C,Wt+"_"+Me),ee[2]):X(K(T,C,Wt+"_"+Me),1,""))+"</label>").join("")+"</div>").join(""):C.t==="tree"?'<div class="tr">'+C.fields.map(lt=>'<label class="f">'+wt(lt[1])+X(K(T,C,lt[0]),1,"")+"</label>").join("")+"</div>":C.t==="letter"?'<div class="tr"><b>\u0E40\u0E23\u0E35\u0E22\u0E19 \u0E1C\u0E39\u0E49\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E01\u0E32\u0E23\u0E42\u0E23\u0E07\u0E40\u0E23\u0E35\u0E22\u0E19</b>'+C.fields.map(lt=>'<label class="f">'+wt(lt[1])+X(K(T,C,lt[0]),2,"")+"</label>").join("")+"</div>":C.t==="chat"?'<div class="tr"><div class="bub"><b>'+wt(sv[C.from]||"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")+"</b>"+(C.img?S(C.img):"")+"<p>"+wt(C.msg)+'</p></div><label class="f">\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E2A\u0E31\u0E07\u0E04\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E43\u0E14'+dt(K(T,C,"type"),rv)+'</label><label class="f">\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E04\u0E27\u0E23\u0E17\u0E33\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E44\u0E23 \u0E43\u0E04\u0E23\u0E04\u0E27\u0E23\u0E23\u0E48\u0E27\u0E21\u0E41\u0E01\u0E49'+X(K(T,C,"reply"),3,"")+"</label></div>":""}let zt=(T,C,P)=>(T.lead?'<p class="ld">'+Ri(T.lead)+"</p>":"")+(T.ex?'<p class="sm">'+Ri(T.ex)+"</p>":"")+([T.img,...T.imgs||[]].some(Boolean)?'<div class="pics">'+[T.img,...T.imgs||[]].filter(Boolean).map(O=>"<figure>"+S(O,"pw")+"<figcaption>"+wt((Dn.C[O]||[""])[0])+"</figcaption></figure>").join("")+"</div>":"")+(T.say?'<div class="bub"><b>'+wt(T.who||"")+"</b><p>"+Ri(T.say)+"</p></div>":"")+T.parts.map(O=>bt(C,O,P)).join("");async function xe(T){let C=e,P=await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",()=>Ee("wsGet",+C,T));if(!P)return;let O=C+":"+T,X=n.wsd=n.wsd||{},[$,dt]=Y(P.title);if(P.w&&!P.w.can)return Re(P,$,dt);let lt=X[O];(!lt||!lt.set)&&(lt=X[O]=P.w?{set:P.w.set,ans:{...P.w.ans},mi:0}:{set:null,ans:{},mi:0});let Wt=Object.keys(P.sets),ee=Wt.length<2?[]:P.sets[Wt[0]].map((ge,be)=>Wt.some(Ce=>JSON.stringify(P.sets[Ce][be])!==JSON.stringify(ge))?be:-1).filter(ge=>ge>=0),Me=()=>{u($,"\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E17\u0E35\u0E48 "+C);let ge=be=>ee.map(Ce=>{let qe=P.sets[be][Ce];return qe.hint||(qe.who?"\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07"+qe.who:qe.img?Dn.C[qe.img][0]:qe.imgs?qe.imgs.map(nn=>Dn.C[nn][0]).slice(0,2).join(" "):qe.parts[0].msg?"\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E0A\u0E15\u0E08\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E04\u0E19\u0E25\u0E30\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07":qe.h.replace(/^ภารกิจที่ \d+ /,""))}).filter(Boolean).slice(0,3).join(" / ");p('<div id="sc"><h1>'+wt(dt)+'</h1><div class="bub"><b>'+wt(P.who)+"</b><p>"+Ri(P.pick||P.intro)+"</p></div>"+(P.w&&P.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49\u0E08\u0E32\u0E01\u0E23\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19</strong><p>'+wt(P.w.fb)+"</p></div>":"")+'<h2>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E38\u0E14\u0E42\u0E08\u0E17\u0E22\u0E4C \u0E04\u0E30\u0E41\u0E19\u0E19\u0E40\u0E15\u0E47\u0E21 10 \u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19\u0E17\u0E38\u0E01\u0E0A\u0E38\u0E14</h2><div class="ops one">'+Wt.map((be,Ce)=>'<button data-k="'+Ce+'" class="'+(lt.set===be?"sel":"")+'"><b>'+be+"</b><span>"+wt(ge(be)||"\u0E0A\u0E38\u0E14 "+be)+(lt.set===be?" (\u0E17\u0E33\u0E04\u0E49\u0E32\u0E07\u0E44\u0E27\u0E49)":"")+"</span></button>").join("")+'</div></div><button class="go alt" id="bx">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("bx").onclick=()=>tt(),h.querySelectorAll("[data-k]").forEach(be=>be.onclick=async()=>{let Ce=Wt[be.dataset.k];if(lt.set&&lt.set!==Ce){if(Object.keys(lt.ans).some(nn=>ee.includes(+nn.slice(1).split("_")[0]))&&!await A("\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E38\u0E14 "+Ce+" \u0E04\u0E33\u0E15\u0E2D\u0E1A\u0E02\u0E2D\u0E07\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48\u0E42\u0E08\u0E17\u0E22\u0E4C\u0E15\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19\u0E08\u0E30\u0E2B\u0E32\u0E22","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14","\u0E43\u0E0A\u0E49\u0E0A\u0E38\u0E14\u0E40\u0E14\u0E34\u0E21"))return;for(let nn in lt.ans)ee.includes(+nn.slice(1).split("_")[0])&&delete lt.ans[nn];lt.mi=0}lt.set=Ce,H(),se()})},se=()=>{let ge=P.sets[lt.set],be=Object.keys(Hn),Ce=[],qe=[be.find(D=>Hn[D]===P.who),...Zi[C]].filter(Boolean);ge.forEach((D,ot)=>{let mt=D.who&&be.find(pt=>Hn[pt]===D.who&&!Ce.includes(pt));mt=mt||qe.find(pt=>!Ce.includes(pt)&&!ge.some((Tt,Ot)=>Ot>ot&&Hn[pt]===Tt.who))||qe[0],Ce.push(mt)}),s++;let nn=s,x=Math.min(lt.mi||0,ge.length-1);i.set(Ce.map((D,ot)=>({key:D,stop:2+ot*3}))),i.from(x?2+x*3:0),B("\u0E1E\u0E31\u0E01",async()=>{H(!0),s++,tt()});let N=async()=>{v(),lt.mi=x,H(!0),u($+" \u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 "+(x+1)+"/"+ge.length,"",x,ge.length),await L(i.toNpc(x),"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07",nn),I(nn)&&(i.talk(x,x),await bn(ci?50:350),I(nn)&&G())},G=()=>{let D=ge[x],ot=x+1===ge.length,mt=P.intros&&P.intros[lt.set]||P.intro;p('<div class="who"><b>'+wt(Hn[Ce[x]])+" <em>\u0E40\u0E25\u0E48\u0E32\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(x+1)+"</em></b><span>"+D.pts+' \u0E04\u0E30\u0E41\u0E19\u0E19</span></div><div id="sc"><h1>'+wt(D.h.replace(/^ภารกิจที่ \d+ /,""))+"</h1>"+(mt?'<details class="ex"'+(P.intros&&!x?" open":"")+"><summary>\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u0E19\u0E35\u0E49</summary><p>"+Ri(mt)+"</p></details>":"")+zt(D,x,lt.ans)+'</div><div class="two"><button class="go alt" id="bx">'+(x?"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32":"\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14")+'</button><button class="go" id="b1">'+(ot?"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19":"\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E16\u0E31\u0E14\u0E44\u0E1B")+"</button></div>","tall ws"),h.querySelectorAll("[data-f]").forEach(pt=>{let Tt=()=>{pt.tagName==="TEXTAREA"&&(pt.style.height="auto",pt.style.height=pt.scrollHeight+4+"px")};Tt(),pt.addEventListener(pt.tagName==="SELECT"?"change":"input",()=>{lt.ans[pt.dataset.f]=pt.value,pt.classList.remove("bad"),Tt(),H()})}),it("bx").onclick=()=>{if(!x)return Me();x--,W()},it("b1").onclick=async()=>{let pt=Mt(D,x).filter(gt=>!String(lt.ans[gt]||"").trim());if(h.querySelectorAll("[data-f]").forEach(gt=>gt.classList.toggle("bad",pt.includes(gt.dataset.f))),pt.length){M("\u0E22\u0E31\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E2D\u0E35\u0E01 "+pt.length+" \u0E0A\u0E48\u0E2D\u0E07",2200);let gt=h.querySelector(".bad");gt&&(gt.scrollIntoView({block:"center",behavior:ci?"auto":"smooth"}),gt.focus({preventScroll:!0}));return}if(!ot){i.cheer(),i.face("happy"),i.hush(x),x++,v(),await bn(ci?50:500),I(nn)&&N();return}let Tt=ge.findIndex((gt,Jt)=>Mt(gt,Jt).some(re=>!String(lt.ans[re]||"").trim()));if(Tt>=0)return M("\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E17\u0E35\u0E48 "+(Tt+1)+" \u0E22\u0E31\u0E07\u0E15\u0E2D\u0E1A\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A",3e3),x=Tt,W();if(!await A("\u0E2A\u0E48\u0E07"+$+" \u0E0A\u0E38\u0E14 "+lt.set+" \u0E43\u0E0A\u0E48\u0E44\u0E2B\u0E21 "+(P.w?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E31\u0E49\u0E07\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22":"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E01\u0E49\u0E44\u0E02\u0E41\u0E25\u0E30\u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 1 \u0E04\u0E23\u0E31\u0E49\u0E07"),"\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19","\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E35\u0E01\u0E23\u0E2D\u0E1A"))return;let Ot={};ge.forEach((gt,Jt)=>Mt(gt,Jt).forEach(re=>Ot[re]=lt.ans[re])),await R("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E48\u0E07\u0E43\u0E1A\u0E07\u0E32\u0E19\u2026",async()=>{try{return await Ee("wsSubmit",+C,T,lt.set,Ot)}catch(gt){if(gt.srv)throw gt;let Jt=await Ee("wsGet",+C,T);if(Jt.w&&Jt.w.tries>(P.w?P.w.tries:0))return{ok:!0};throw gt}})&&(delete X[O],H(!0),i.cheer(),i.face("happy"),B(""),u($,"\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",ge.length,ge.length),p('<div id="sc"><h1>\u0E2A\u0E48\u0E07'+$+'\u0E41\u0E25\u0E49\u0E27</h1><p class="sm">'+(P.w?"":"\u0E44\u0E14\u0E49 50 EXP ")+'\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08\u0E41\u0E25\u0E49\u0E27\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E30\u0E02\u0E36\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</p></div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>'),it("b1").onclick=()=>tt())}},W=()=>{i.set(Ce.map((D,ot)=>({key:D,stop:2+ot*3}))),i.from(2+x*3),N()};N()};lt.set&&!P.w&&(lt.mi||Object.keys(lt.ans).length)?se():Me()}function Re(T,C,P){let O=T.sets[T.w.set];u(C,"\u0E0A\u0E38\u0E14 "+T.w.set),p('<div id="sc"><h1>'+wt(P)+'</h1><p class="sm">'+(T.w.status==="ok"?"\u0E44\u0E14\u0E49 "+T.w.score+" \u0E40\u0E15\u0E47\u0E21 10":"\u0E2A\u0E48\u0E07\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E2D\u0E04\u0E23\u0E39\u0E15\u0E23\u0E27\u0E08")+"</p>"+(T.w.fb?'<div class="ex"><strong>\u0E04\u0E23\u0E39\u0E1D\u0E32\u0E01\u0E44\u0E27\u0E49</strong><p>'+wt(T.w.fb)+"</p></div>":"")+O.map((X,$)=>"<h2>"+wt(X.h)+"</h2>"+zt(X,$,T.w.ans||{})).join("")+'</div><button class="go" id="b1">\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01</button>',"tall ws"),h.querySelectorAll("[data-f]").forEach(X=>{X.disabled=!0,X.tagName==="TEXTAREA"&&(X.style.height=X.scrollHeight+4+"px")}),it("b1").onclick=()=>tt()}(async()=>{await i.load(T=>{it("pc").textContent=T,it("lb").style.width=T+"%"}),await i.dress({...Le}),it("load").remove(),ks?await tt():await k(),window.READY=1})().catch(T=>{console.error(T),it("load")&&(it("lt").textContent="\u0E42\u0E2B\u0E25\u0E14\u0E09\u0E32\u0E01\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E25\u0E2D\u0E07\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49")}),window.UI={get H(){return t},get ST(){return n},get Q(){return rt},get i(){return ct}}}var av=i=>document.getElementById(i),fi=z,pr=matchMedia("(prefers-reduced-motion:reduce)").matches,bu=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}},Hs={h:"b1",s:1,b:0},Ii=[],Ws=[];var ui=bu("civic-view")==="low",ov=av("cv"),Un=new sa({canvas:ov,antialias:!ui,powerPreference:"high-performance"});Un.toneMapping=Pl;Un.toneMappingExposure=1.08;Un.shadowMap.enabled=!ui;Un.shadowMap.type=Il;var Ia=1,Oe=new Is;Oe.fog=new ra("#e6eef0",26,62);Oe.environment=new Cs(Un).fromScene(new xa,.04).texture;Oe.environmentIntensity=.52;var mn=new ke(54,1,.1,320),lv=new da("#dcecff","#d8c6a4",1.25),qn=new cr("#fff0d2",2.35),Pa=new cr("#ffd9a8",.9);Oe.add(lv,qn,qn.target,Pa,Pa.target);qn.castShadow=!0;qn.shadow.mapSize.set(1536,1536);Object.assign(qn.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:40});qn.shadow.normalBias=.035;qn.shadow.bias=-4e-4;var Gs=1,Pi=1,ic=0,$l=0,Ua=()=>{Gs=innerWidth,Pi=innerHeight,Un.setPixelRatio(Math.min(ui?1:1.75,devicePixelRatio||1)*Ia),Un.setSize(Gs,Pi,!1),mn.aspect=Gs/Pi,mn.fov=Gs<Pi?54:40,mn.updateProjectionMatrix()};addEventListener("resize",Ua);Ua();var sc,me,Sn=0,ts=0,La=null,Da=1,fu=0,Su="calm",mr=0,Ge="title",pn=null,Wn=0,cv={},du=Bs(),De=new fi,pu=new fi(0,1.4,4),mu=new fi(0,1,0),hi=new fi,Ci=new fi,en=new Map,We={},hv={},uv={},rc=!0,oc=(i,t,e)=>i[t]||(i[t]=ya(e)),gu=0;async function fv(){let i=++gu,t=Hs.h[0],e=await oc(cv,t,"m/player_"+t+".bin");if(i===gu){if(!me||me.sx!==t){let n=me?me.root.rotation.y:0;me&&Oe.remove(me.root),me=new dr(e,Object.keys(e.g),du),me.sx=t,me.root.rotation.y=n,Oe.add(me.root)}for(let n in me.meshes)n.startsWith("hair_")&&(me.meshes[n].visible=n==="hair_"+Hs.h);Yl(du,Hs.s,Hs.b),Vs(Su)}}function Vs(i){if(Su=i,!!me){for(let t in me.meshes)t.startsWith("face_")&&(me.meshes[t].visible=t==="face_"+i);Object.assign(me.T,Vn[i])}}var dv=[Vn.ask,{...Vn.ask,aL:.8,eL:1.15,aR:.05,eR:.5,hz:-.07},{...Vn.ask,aL:.62,eL:1.35,aR:.62,eR:1.35,bL:.42,bR:.42,hz:.02,ln:.05}],vu=i=>yn(i*6+5)+1.9;function pv(){for(let i of en.values())i.key&&(Oe.remove(i.root),i.sk.dispose());en.clear();for(let i in We){let t=We[i];t.g&&Oe.remove(t.g,t.after),delete We[i]}}var _u=async i=>{if(!Ii[i]||en.has(i))return;let t=Ii,e=Ii[i].key,n={root:new on};en.set(i,n);let s=await oc(hv,e,"m/n_"+e+".bin");if(Ii!==t||en.get(i)!==n)return;let r=Bs();Yl(r,eu[e],(i*2+1)%5);let o=new dr(s,["all"],r),a=dn(yn(Ii[i].stop)+.72,-.5);o.key=e,o.root.position.copy(a.p),o.yaw0=Ai(a.d)+Math.PI,o.root.rotation.y=o.yaw0,Object.assign(o.T,Vn.calm),o.ease(1),o.ph=i*1.7,en.set(i,o),Oe.add(o.root)},Kl=async i=>{if(!Ws[i]||We[i])return;let t=We[i]={},e=await oc(uv,Ws[i].k,"m/f_"+Ws[i].k+".bin");if(We[i]!==t)return;let n=Bs({side:Qe}),s=new on;for(let a of["idle","sad"])t[a]=new Kt(e.g[a],n),s.add(t[a]);t.sad.visible=!1;let r=dn(vu(i),0);s.position.copy(r.p),s.rotation.y=Ai(r.d)+Math.PI,s.scale.setScalar(1.2);let o=dn(vu(i)+.2,-3.1);t.after=new Kt(e.g.after,n),t.after.position.copy(o.p),t.after.rotation.y=Ai(o.r),t.after.visible=!1,s.traverse(a=>a.castShadow=a.receiveShadow=!0),t.after.castShadow=t.after.receiveShadow=!0,Object.assign(t,{g:s,sh:0,gone:0,dead:!1,b0:r}),Oe.add(s,t.after)},mv=i=>{for(let[t,e]of en)t<i&&e.key&&(Oe.remove(e.root),e.sk.dispose(),en.delete(t))},Xn=new Ps(new Cn(1,1,1),new He({roughness:.6}),90);Xn.frustumCulled=!1;Xn.count=0;Oe.add(Xn);var Qi=[],jl=(i,t,e=26)=>{if(pr)return;let n=new kt;for(let s=0;s<e&&Qi.length<90;s++)Qi.push({p:i.clone().add(new fi((Math.random()-.5)*.8,Math.random()*.7,(Math.random()-.5)*.8)),v:new fi((Math.random()-.5)*3.4,2+Math.random()*2.6,(Math.random()-.5)*3.4),r:Math.random()*6,s:.04+Math.random()*.06,l:1+Math.random()*.5,c:n.set(t[s%t.length]).clone()})},ac=0,Ql=0,tc=0,ec=(i,t,e)=>{let n=(t-i.rotation.y+Math.PI)%(2*Math.PI);n<0&&(n+=2*Math.PI),i.rotation.y+=(n-Math.PI)*e},xu=new Yt,yu=new Ze;function wu(i){let t=(i-ac)/1e3;if(ac=i,!document.hidden&&t<.5&&(tc+=t,++Ql>=60)){let e=Ql/tc;Ql=tc=0,e<26&&Ia>.6&&(Ia*=.85,Ua())}Eu(Math.min(.05,t)),window.NOR||Un.render(Oe,mn),requestAnimationFrame(wu)}function Eu(i){Wn+=i;let t=1-Math.exp(-i*9),e=0;if(ts>Sn&&(e=Math.min(ts-Sn,2.75*Da*i),Sn+=e,fu+=e,Sn>=ts-1e-6)){Sn=ts;let a=La;La=null,Da=1,a&&a()}let n=dn(Sn,0);De.copy(n.p),me&&(me.root.position.copy(De),e>0?(me.walk(fu/1.25*2*Math.PI,1),ec(me.root,Ai(n.d),t)):(me.ease(t),pn&&ec(me.root,Ai(hi.copy(pn).sub(De))+(Ge==="talk"||Ge==="foe"?-.55:0),t*.8)),mr=Math.max(0,mr-i*1.8),me.root.position.y=pr?0:Math.abs(Math.sin(mr*Math.PI*2))*.16,!e&&!pr&&me.B[1].scale.setScalar(1+Math.sin(Wn*2.2)*.004));for(let a of en.values()){if(!a.key)continue;let l=a.root.position.distanceTo(De);a.root.visible=l<34,l<34&&(a.T.hy=Math.sin(Wn*.6+a.ph)*.12*(l>2?1:.3),a.T.ln=(a.talk?a.A.ln:0)+Math.sin(Wn*1.8+a.ph)*.012,a.talk&&(a.T.aR=a.A.aR+Math.sin(Wn*2.4)*.12,a.T.eR=a.A.eR+Math.sin(Wn*2.4+1)*.14,a.T.aL=a.A.aL+Math.sin(Wn*2.1+2)*.1),a.hop=Math.max(0,(a.hop||0)-i*1.8),a.root.position.y=pr?0:Math.abs(Math.sin(a.hop*Math.PI*2))*.14,a.ease(t*.7),ec(a.root,l<5?Ai(hi.copy(De).sub(a.root.position))+(a.talk?.45:0):a.yaw0,t*.5))}for(let a in We){let l=We[a];if(!l.g)continue;l.sh*=Math.pow(.03,i),l.gone+=((l.dead?1:0)-l.gone)*Math.min(1,i*4.5);let c=1-l.gone,h=pr?0:Math.sin(Wn*2.5+ +a);l.g.visible=c>.02,l.g.scale.set(1.2*(1+h*.01)*(.4+.6*c),1.2*(1-h*.016)*Math.max(.02,c),1.2*(.4+.6*c)),l.g.position.copy(l.b0.p).addScaledVector(l.b0.r,Math.sin(Wn*55)*l.sh*.09),l.after.visible=l.gone>.03;let f=l.gone<.99?l.gone*(1+Math.sin(l.gone*Math.PI)*.25):1;l.after.scale.setScalar(1.15*Math.max(.01,f))}(Qi.length||Xn.count)&&(Qi=Qi.filter(a=>(a.l-=i)>0),Qi.forEach((a,l)=>{a.v.y-=7*i,a.p.addScaledVector(a.v,i),a.p.y<.04&&(a.p.y=.04,a.v.set(a.v.x*.6,Math.abs(a.v.y)*.3,a.v.z*.6)),a.r+=i*5,yu.setFromAxisAngle(Ci.set(.5,.7,.5),a.r),xu.compose(a.p,yu,hi.setScalar(a.s*Math.min(1,a.l*2))),Xn.setMatrixAt(l,xu),Xn.setColorAt(l,a.c)}),Xn.count=Qi.length,Xn.instanceMatrix.needsUpdate=!0,Xn.instanceColor&&(Xn.instanceColor.needsUpdate=!0));let s=Math.max(.2,(Pi-ic)/Pi),r=2*Math.tan(mn.fov*Math.PI/360);if($l+=(ic*.5-$l)*t*.8,Ge==="walk"){let a=dn(Sn-3.5,.35),l=dn(Sn+3.6,0);hi.set(a.x,2.35,a.z),Ci.set(l.x,.75,l.z)}else if(Ge==="title"||Ge==="room"){let a=Ge==="room"?Math.max(1.9/(r*s),1.15/(r*mn.aspect)):Math.min(6.4,Math.max(2.3/(r*s),1.5/(r*mn.aspect)));hi.copy(De).addScaledVector(n.d,a*.93).addScaledVector(n.r,a*.36),hi.y=1.15,Ci.copy(De),Ci.y=.86}else if(pn){let a=Ge==="foe",l=new fi().copy(pn).sub(De).setY(0),c=l.length();l.normalize();let h=new fi(-l.z,0,l.x),f=a?3.9:2.1,d=Math.min(a?7:8.5,Math.max(f/(r*mn.aspect),(a?2.7:2.3)/(r*s))),p=a?.72:.16;Ci.copy(De).addScaledVector(l,c*(a?.56:.5)),hi.copy(Ci).addScaledVector(h,d*Math.cos(p)).addScaledVector(l,-d*Math.sin(p)),hi.y=a?1.75:1.3,Ci.y=a?.92:.84}let o=rc?1:1-Math.exp(-i*(Ge==="walk"?3.6:4.2));rc=!1,pu.lerp(hi,o),mu.lerp(Ci,o),mn.position.copy(pu),mn.lookAt(mu),mn.setViewOffset(Gs,Pi,0,$l,Gs,Pi),qn.position.set(De.x+5,13,De.z+6.5),qn.target.position.set(De.x,0,De.z-1.5),Pa.position.set(De.x-6,6,De.z-9),Pa.target.position.copy(De),sc&&sc.tick(Wn,De,i)}var Ca=i=>{Sn=ts=i,La=null,Da=1,rc=!0,me&&(me.root.rotation.y=Ai(dn(i).d))},nc=i=>new Promise(t=>{if(i<=Sn+.01)return t();Ge="walk",pn=null,ts=i,La=t}),Mu=["#ff8fb9","#ffffff","#ffd24a","#7fc0ff"],Tu={kind:3,load(i){let t=0,e=()=>i(Math.min(99,Math.round(++t/24*100)));return Promise.all([tu(Oe,ui,e).then(n=>sc=n),this.dress(Hs).then(e)]).then(()=>{Ca(1.2),requestAnimationFrame(n=>{ac=n,wu(n)})})},dress(i){return Hs=i,fv()},face:Vs,jump(i=1){mr=i},walking:()=>ts>Sn,fast(){Da=2.1},sheet(i){ic=i},low(i){if(i===void 0)return ui;ui=i,bu("civic-view",ui?"low":"hi"),Un.shadowMap.enabled=!ui,qn.castShadow=!ui,Oe.traverse(t=>{t.material&&[].concat(t.material).forEach(e=>e.needsUpdate=!0)}),Ia=1,Ua()},set(i,t){pv(),Ii=i||[],Ws=t||[],Ge="title",pn=null},home(){this.set(),Ca(1.2),Vs("calm"),Ge="title"},room(){Ge="room",pn=null},title(){Ge="title",pn=null,me&&(pn=null)},from(i){Ca(i?yn(i)-3.4:1.2)},async toNpc(i){Vs("calm");let t=_u(i);_u(i+1),mv(i-1),Ws.length&&Kl(Ii[i].stop/6|0),await Promise.all([t,nc(yn(Ii[i].stop)-.55)]);let e=en.get(i);!e||!e.key||(pn=e.root.position.clone(),Ge="talk")},talk(i,t=0){let e=en.get(i);!e||!e.key||(e.A=dv[t%3],e.talk=!0,Object.assign(e.T,e.A))},hush(i){let t=en.get(i);!t||!t.key||(t.talk=!1,Object.assign(t.T,Vn.calm))},async toFoe(i){Vs("calm"),await Promise.all([Kl(i),nc(yn(i*6+5)-.45)]);let t=We[i];!t||!t.g||(pn=t.b0.p.clone(),Ge="foe",Vs("shock"),t.sh=1,Kl(i+1))},shake(i,t){We[i]&&(We[i].sh=t)},sad(i){let t=We[i];t.idle.visible=!1,t.sad.visible=!0},gone(i){let t=We[i];t.dead=!0,jl(t.b0.p.clone().setY(.8),Mu,40)},cheer(i){if(mr=1,i!==void 0&&We[i])We[i].sh=1.8,jl(pn.clone().setY(1),Ws[i].c);else{for(let t of en.values())t.talk&&(t.hop=1);jl(De.clone().setY(1.7),Mu,14)}},async hall(i){let t=yn(ba-1)+Ti+1.5;i?Ca(t):await nc(t),Ge="title",pn=null}};uu(Tu);window.DBG={ff:i=>{for(let t=0;t<i*30;t++)Eu(1/30)},R:Un,S:Oe,C:mn,people:en,foes:We,sc:Tu,draw:()=>Un.render(Oe,mn),get s(){return Sn}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
