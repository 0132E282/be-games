/* Phaser owns the flight tween; DOM stays accessible and usable without it. */
(()=>{
 let scene=null,active=null;
 window.BeeFlight={move(element,x,y,done){if(!scene)return false;try{if(active)active.stop();const position={x:parseFloat(getComputedStyle(element).left)||0,y:parseFloat(getComputedStyle(element).top)||0};active=scene.tweens.add({targets:position,x,y,duration:750,ease:'Sine.easeInOut',onUpdate(){element.style.left=position.x+'px';element.style.top=position.y+'px'},onComplete(){active=null;done()}});return true}catch(_error){return false}},cancel(){if(active){active.stop();active=null}}};
 if(!window.Phaser)return;
 try{new Phaser.Game({type:Phaser.HEADLESS,width:1,height:1,banner:false,audio:{noAudio:true},scene:{create(){scene=this}}})}catch(_error){scene=null}
})();
