// 全局状态 S 一处收口：玩家、属性、进度与世界实体数组都在这一个对象里。
"use strict";
const S={mode:"start",t:0,shake:0,muted:false,endless:false,wave:0,
 p:{x:CX,y:CY+1500,hp:100,maxhp:100,face:-Math.PI/2,vx:0,vy:0,roll:0,rollCd:0,atk:0,combo:0,comboT:0,ult:40,iframe:0},
 stats:{dmg:1,speed:1,rollcd:1,ult:1,sense:1,armor:0,combo:1,cores:1},
 cores:0,purified:0,beastsDown:[],ups:[],kills:0,coresEarned:0,distance:0,flawless:0,upgradesTaken:0,endlessWave:0,
 mobs:[],beasts:[],parts:[],ripples:[],floats:[],route:[],questIdx:0,questBase:0,spawnT:0,roarT:0,beastHurt:false,
 hazards:[],walls:[],guide:0,rolled:false,nearLandmark:null,slowT:0,castCycle:0};
