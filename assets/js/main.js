(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var ar=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n){return String(n).split('').map(function(d){return ar[+d]}).join('')}

  /* visit checklist: ticks count down and fill the meter */
  var boxes=$$('[data-prep]'), label=$('#prep-n'), meter=$('#meter'), bar=$('#meter-bar'), done=$('#prep-done'), reset=$('#prep-reset');
  var total=boxes.length;
  function render(){
    var ticked=boxes.filter(function(b){return b.checked}).length;
    var left=total-ticked;
    label.textContent = left===0 ? 'خلصت كل الخطوات' : 'باقي '+num(left)+' من '+num(total);
    bar.style.width = (ticked/total*100)+'%';
    meter.setAttribute('aria-valuenow',String(ticked));
    done.hidden = left!==0;
  }
  boxes.forEach(function(b){ b.addEventListener('change',render); });
  reset.addEventListener('click',function(){ boxes.forEach(function(b){b.checked=false}); render(); boxes[0].focus(); });
  render();

  /* soft reveals */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.svc__i,.cred__l li,.rev__c,.head,.strip__in,.hours-card,.chk').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
