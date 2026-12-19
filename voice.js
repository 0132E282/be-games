/* Giọng nói chỉ bật sau thao tác; chỉ dùng giọng tiếng Việt cục bộ. */
(()=>{
 const toggles=[document.querySelector('#voice-toggle'),document.querySelector('#intro-voice-toggle')],status=document.querySelector('#voice-status');let enabled=true,activated=false,voice=null,recording=null;
 let audioContext=null, cueTimer=null;
 const activeNotes=new Set();
 const themes={
   correct:[[659.25,0,.16],[783.99,.08,.19]],
   retry:[[392,0,.11],[440,.08,.17]],
   finish:[[523.25,0,.17],[659.25,.11,.19],[783.99,.23,.2],[1046.5,.36,.27]]
 };
 function unlockTones(){
   if(!enabled)return;
   try{
     const Context=window.AudioContext||window.webkitAudioContext;
     if(!audioContext&&Context)audioContext=new Context();
     if(audioContext&&audioContext.state==='suspended')audioContext.resume().catch(()=>{});
   }catch(_error){audioContext=null}
 }
 function playCue(kind, after){
   stop();
   if(!enabled||!activated)return;
   unlockTones();
   if(audioContext?.state!=='running'){after?.();return}
   const start=audioContext.currentTime+.015;
   for(const [pitch,offset,duration] of themes[kind]){
     const osc=audioContext.createOscillator(), volume=audioContext.createGain();
     const at=start+offset;
     osc.type='sine';osc.frequency.setValueAtTime(pitch,at);
     volume.gain.setValueAtTime(0,at);
     volume.gain.linearRampToValueAtTime(.065,at+.016);
     volume.gain.exponentialRampToValueAtTime(.001,at+duration);
     osc.connect(volume);volume.connect(audioContext.destination);
     const entry={osc,volume};activeNotes.add(entry);
     osc.onended=()=>{activeNotes.delete(entry);osc.disconnect();volume.disconnect()};
     osc.start(at);osc.stop(at+duration+.014);
   }
   if(after) cueTimer=setTimeout(()=>{cueTimer=null;after()},300);
 }
 const supported=()=>typeof window.speechSynthesis!=='undefined'&&typeof window.SpeechSynthesisUtterance!=='undefined';
 function stop(){if(cueTimer!==null){clearTimeout(cueTimer);cueTimer=null}for(const {osc,volume} of activeNotes){try{volume.gain.value=0;osc.stop()}catch(_error){}}activeNotes.clear();if(recording){recording.pause();recording.currentTime=0;recording=null}if(supported())window.speechSynthesis.cancel()}
 function say(text){if(!enabled||!activated||!voice||!text)return;stop();const message=new SpeechSynthesisUtterance(text);message.lang=voice.lang;message.voice=voice;message.rate=1;message.pitch=1;message.onerror=()=>{if(enabled)status.textContent='Không thể phát giọng đọc. Bé vẫn có thể tiếp tục chơi.'};window.speechSynthesis.speak(message)}
 function updateVoices(){if(!supported())return;const voices=window.speechSynthesis.getVoices().filter(v=>/^vi(?:-|$)/i.test(v.lang)&&v.localService===true).sort((a,b)=>Number(/^vi-vn$/i.test(b.lang))-Number(/^vi-vn$/i.test(a.lang))||a.name.localeCompare(b.name));voice=voices[0]||null;if(enabled&&activated&&!voice)status.textContent='Chưa có giọng tiếng Việt cục bộ cho câu chưa có tệp ghi âm.'}
 function syncToggles(){toggles.forEach(toggle=>{toggle.setAttribute('aria-pressed',String(enabled));toggle.textContent=enabled?'🔊 Tắt âm thanh':'🔇 Bật âm thanh'})}
 toggles.forEach(toggle=>toggle.addEventListener('click',()=>{enabled=!enabled;syncToggles();if(!enabled){stop();status.textContent='Âm thanh đã tắt';return}unlockTones();if(supported())updateVoices();status.textContent=voice?'Âm thanh đã bật':'Đã bật giọng. Một câu chưa có tệp và cần giọng tiếng Việt cục bộ.';const q=document.querySelector('#question');if(activated&&!q.hidden)sayQuestion(Number(q.dataset.voiceIndex),q.textContent)}));
 if(supported()){updateVoices();window.speechSynthesis.addEventListener('voiceschanged',updateVoices)}
 function playClip(path,text){if(!enabled||!activated)return;stop();const clip=new Audio(path.normalize('NFC'));recording=clip;clip.addEventListener('ended',()=>{if(recording===clip)recording=null},{once:true});clip.play().catch(()=>{if(recording===clip){recording=null;if(voice)say(text);else status.textContent='Không thể phát âm thanh và thiết bị chưa có giọng tiếng Việt cục bộ.'}})}
 const flowerClips=["Cảm ơn bé! Chún-1dbfaaf43d_aaf43d.mp3", "Tuyệt quá! Bé g-4f357f10d4_7f10d4.mp3", "Giỏi lắm! Chúng-2eb577ed20_77ed20.mp3", "Cảm ơn bé thật -4c5e810b76_810b76.mp3", "Hoan hô! Bé và -86809f4e47_9f4e47.mp3", "Bé giỏi quá! Ch-e0eb9364cf_9364cf.mp3", "Yay! Nhờ có bé,-332d068ce6_068ce6.mp3", "Tuyệt vời! Chún-646bf19a98_f19a98.mp3", "Cảm ơn bé! Chún-6b1a0aa2c7_0aa2c7.mp3", "Cảm ơn bé thật -6bda6eaafc_6eaafc.mp3"];
 const questionClips=["Bạn ong nhỏ có -81ddf83d94_f83d94.mp3", "Bạn ong có nhữn-ecf5c89a70_c89a70.mp3", "Trên đầu bạn on-d71a607847_607847.mp3", "Khi muốn đến th-11dfbb8fa4_bb8fa4.mp3", "Mỗi ngày, bạn o-d6fd554d4f_554d4f.mp3", null, "Khi một chú ong-2bd4132ccd_132ccd.mp3", "Khi ghé thăm nh-b6494e5abf_4e5abf.mp3", "Nếu đang chơi t-6b5a404c1b_404c1b.mp3", "Bạn ong cần nhữ-6f81ed47b5_ed47b5.mp3"];
 function sayQuestion(index,text){const name=questionClips[index];if(name)playClip('assets/voice/'+name,text);else{if(enabled&&activated&&!voice)status.textContent='Chưa có tệp câu hỏi này và thiết bị chưa có giọng tiếng Việt cục bộ.';say(text)}}
 function sayRecorded(number,text){const name=flowerClips[number-1];playCue('correct',()=>{if(name)playClip('assets/voice/'+name,text);else say(text)})}
 function sayComfort(text){playCue('retry',()=>playClip('assets/voice/'+"Không sao đâu b-87c41890cf_1890cf.mp3",text))}
 window.BeeVoice={say,sayQuestion,sayRecorded,sayComfort,playFinish(){playCue('finish')},stop,activate(){activated=true;unlockTones();if(supported())updateVoices()}};
})();
