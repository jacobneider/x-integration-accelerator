// One-line script any site can load
window.XCardano = {
  tip: (handle, ada) => console.log(`Tipping ${ada} ₳ to @${handle}`),
  privateTip: (handle, dust) => console.log(`Private tip to @${handle}`)
};
