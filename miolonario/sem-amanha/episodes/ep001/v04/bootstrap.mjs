try{
  await import("./world.mjs");
  window.__v04ReadyResolve();
}catch(error){
  window.__v04ReadyReject(error);
  throw error;
}
