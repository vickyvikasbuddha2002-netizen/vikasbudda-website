import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {gunzipSync,strFromU8} from 'fflate'
const el=id=>document.getElementById(id),{sin,cos,PI,abs,min,max,exp}=Math,R=PI/180
const L=document.createElement('canvas');L.width=320;L.height=240;const c=L.getContext('2d');
