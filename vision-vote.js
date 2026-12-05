/* Local proposal; browser global + CommonJS export for network-free tests. */
(function(root){
  function createVisionVote({request,render,schedule=setTimeout,cancel=clearTimeout,now=Date.now}) {
    let generation=0,revision=0,direct=null,vote=null,timer=null,sending=false,uncertain=false,until=0,message='';
    const show=(error=message)=>{message=error;render({vote,sending:sending||uncertain,expired:!!vote&&(vote.ferme||now()>=until),error});};
    const valid=v=>v===null||(v&&typeof v.id==='string'&&v.direct===direct&&Array.isArray(v.options)&&v.options.length>=2&&v.options.length<=3&&v.options.every(x=>typeof x==='string'&&x.length<=160)&&Array.isArray(v.pourcents)&&v.pourcents.length===v.options.length&&v.pourcents.every(n=>Number.isFinite(n)&&n>=0&&n<=100)&&Number.isFinite(v.reste_ms)&&v.reste_ms>=0&&v.reste_ms<=10000&&typeof v.ferme==='boolean'&&(v.mon_choix===null||(Number.isInteger(v.mon_choix)&&v.mon_choix>=0&&v.mon_choix<v.options.length)));
    const accept=v=>{if(!valid(v))throw Error('Réponse de vote invalide');const closed=vote?.id===v?.id&&vote?.ferme;vote=v&&{...v,ferme:v.ferme||closed};until=now()+(v?.reste_ms||0);};
    async function poll(g){
      if(g!==generation||!direct)return;
      try {if(!sending){const revisionAtStart=revision;const b=await request('vote.etat',direct);if(g!==generation||revisionAtStart!==revision)return;if(b.ok!==true)throw Error('Vote indisponible');accept(b.vote);uncertain=false;show('');}}
      catch {if(g===generation)show('Vote indisponible. Nouvelle tentative…');}
      finally {if(g===generation)timer=schedule(()=>poll(g),1500);}
    }
    function stop(){generation++;revision++;cancel(timer);timer=null;direct=vote=null;sending=uncertain=false;until=0;show('');}
    return {
      start(id){stop();direct=id;void poll(generation);},stop,
      async choose(choice){
        if(!direct||!vote||sending||uncertain||vote.ferme||now()>=until||vote.mon_choix!==null||!Number.isInteger(choice)||choice<0||choice>=vote.options.length)return;
        const g=generation,id=vote.id;
        revision++;sending=true;show('');
        try {const b=await request('vote.voter',direct,{vote:id,choix:choice});if(g!==generation)return;if(b.ok!==true)throw Error('Vote non confirmé');if(b.vote?.id!==id)throw Error('Vote remplacé');accept(b.vote);}
        catch {if(g===generation){uncertain=true;show('Vote non confirmé. Attendez la prochaine lecture.');}}
        finally {if(g===generation){sending=false;show();}}
      }
    };
  }
  function renderVisionVote(document,container,state,onChoice){
    container.replaceChildren();container.hidden=!state.vote;
    if(!state.vote)return;
    const title=document.createElement('h3');title.textContent=state.expired?'Vote terminé':'À vous de choisir';container.append(title);
    state.vote.options.forEach((text,i)=>{
      const button=document.createElement('button');button.type='button';button.textContent=text+' — '+state.vote.pourcents[i]+' %';
      button.disabled=state.sending||state.expired||state.vote.mon_choix!==null;
      button.setAttribute('aria-pressed',String(state.vote.mon_choix===i));button.onclick=()=>onChoice(i);container.append(button);
    });
    const status=document.createElement('p');status.setAttribute('role','status');status.textContent=state.error||(state.sending?'Envoi du vote…':state.vote.mon_choix!==null?'Votre vote est enregistré.':'');container.append(status);
  }
  if(typeof module!=='undefined')module.exports={createVisionVote,renderVisionVote};
  else Object.assign(root,{createVisionVote,renderVisionVote});
})(globalThis);
