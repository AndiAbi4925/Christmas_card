const cues = (() => {
  const {buffer,tone,rustle}=chip;
  const seal=buffer(.21);
  tone(seal,'pulse',0,410,.076,.21,{end:850,attack:.003,release:.015,decay:1.3});
  tone(seal,'chime',.065,1090,.14,.15,{end:1140,attack:.004});
  const fold=buffer(.44);
  rustle(fold,0,.21,.067,6);
  rustle(fold,.085,.32,.044,3);
  tone(fold,'bass',.29,175,.125,.13,{end:108,decay:2});
  const slide=buffer(.62);
  rustle(slide,.01,.37,.047,4);
  rustle(slide,.24,.23,.039,3);
  tone(slide,'key',.32,710,.26,.042,{end:1400,attack:.065,decay:1});
  const sparkle=buffer(1.39);
  // Fast pitch sweeps like a string of arcade lights switching on.
  for(const [i,frequency] of [900,1250,1020,1580,1900,2270].entries()) {
    tone(sparkle,'chime',i*.144,frequency,.26,.094,
      {end:frequency*1.09,attack:.004,decay:3.6});
    tone(sparkle,'key',i*.144+.11,frequency*1.09,.32,.031);
  }
  const rewind=buffer(.18);
  tone(rewind,'reed',0,665,.17,.12,{end:285,attack:.006,release:.05});
  return {seal,fold,slide,sparkle,rewind};
})();
