document.querySelectorAll('[data-art]').forEach(el=>{el.innerHTML=window.LUMI_TRIAL_ART(el.dataset.art,{fox:true,feeling:'happy',hour:7});});
document.querySelectorAll('[data-more-art]').forEach(el=>{el.innerHTML=window.LUMI_MORE_ART(el.dataset.moreArt,{decorations:{bell:2,star:1,bauble:3}});});
