function renderWinterMusic(ready) {
  const eighth=60/70/3;
  const output=chip.buffer(winterScore.length*6*eighth);
  const hz=midi=>440*2**((midi-69)/12);
  function bar(n) {
    const [root,chord,phrase]=winterScore[n];
    const at=6*n*eighth;
    function note(voice,slot,pitch,length,level,options) {
      chip.tone(output,voice,at+slot*eighth,hz(pitch),length*eighth,level,options);
    }
    const ending=n===winterScore.length-1;
    note('bass',0,root,ending?5:2.85,.155,{decay:1.4,attack:.023});
    if(!ending) note('bass',3,root+7,2.4,.094,{decay:1.45});
    chord.forEach((pitch,i)=>{
      note('key',i*.072,pitch,ending?5.6:3.35,.058,{attack:.028});
      if(!ending) note('key',3+i*.12,pitch,2.72,.043,{attack:.033});
    });
    if(!ending) {
      note('chime',2,chord[1]+12,.95,.045);
      note('chime',5,chord[2]+12,.95,.042);
      chip.rustle(output,at+3*eighth,.116,.021,3);
      chip.rustle(output,at+5*eighth,.061,.013,2);
    }
    const slots=phrase.trim().split(/\s+/);
    slots.forEach((s,i)=>{
      if(s==='.' || s==='-') return;
      let span=1;
      while(slots[i+span]==='-') span++;
      const pitch=Number(s);
      note(n>=8&&n<16?'reed':'chime',i,pitch,span+.18,.148,
        {attack:.015,decay:1.84,release:.115});
      note('chime',i,pitch+12,.73,.031,{attack:.005,decay:4});
      if (n>=16) note('key',i,pitch-12,span,.043);
    });
    // Yield between bars to keep the first tap responsive on small devices.
    if(n+1<winterScore.length) setTimeout(()=>bar(n+1),0);
    else ready(output);
  }
  bar(0);
}
