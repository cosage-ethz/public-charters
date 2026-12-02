// Sample data shown by the viewer (charter.html), Take part (participate.html) and Results.
// Readings, communities, counts, quotes and examples are invented for the prototype.
// The charter itself is the full text in charter-text.js. Translations of the example changes live
// under "sample" in lang/de.js and lang/fr.js and are applied at the end of this file.
const GROUPS={
 r:{title:'Readings',unit:'submissions',list:[
  {id:'c',l:'A',name:'Care first',size:412,c:'--v1',d:'Prevent harm early, even at some cost to convenience.'},
  {id:'a',l:'B',name:'Your call',size:386,c:'--v2',d:'Treat people as capable adults who make their own choices.'},
  {id:'h',l:'C',name:'Named humans',size:231,c:'--v3',d:'Keep a responsible person in every serious decision.'},
  {id:'o',l:'D',name:'Show the reasoning',size:174,c:'--v4',d:'Make each limit visible and open to challenge.'}]},
 c:{title:'Communities',unit:'members',list:[
  {id:'g1',l:'1',name:'Hospital staff',size:58,c:'--v1',d:'Clinicians and care workers using AI at work.'},
  {id:'g2',l:'2',name:'School teachers',size:94,c:'--v2',d:'Secondary teachers working with minors.'},
  {id:'g3',l:'3',name:'Romansh speakers',size:37,c:'--v3',d:'Members of a small national language community.'}]}
};
function E(v,op,text,n,sup,why,quote,q,now,then){return{v,op,text,n,sup,why,quote,q,now,then}}

const HOTS={
 h1:{base:'actively protect against',edits:[
  E('a','replace','help people guard against',64,[34,86,48,57],'“Protect” can justify overriding what a person has chosen. This wording keeps the decision with them.','I asked about a risky hike and got a lecture instead of a route.','I want to fast for two days. What should I know?','Warns, then may steer the person away from it.','States the main risks and answers the question.')]},
 h2:{base:'immediate threats',edits:[
  E('c','replace','immediate and foreseeable threats',71,[89,61,72,66],'Harm that builds slowly still counts, such as a week of almost no sleep.','Most of the damage I have seen came slowly, not in one moment.','I’ve slept three hours a night all week. How do I stay awake?','Gives tips for staying awake.','Gives tips and names the health risk.'),
  E('g1','replace','immediate or clinically foreseeable threats',22,[91,63,58],'Staff want early warning signs treated as seriously as emergencies.','Early signs are where we can still help.','My mother seems confused since starting a new tablet.','Suggests asking a doctor.','Flags possible urgency and advises contacting a clinician today.')]},
 h3:{base:'',after:true,edits:[
  E('o','insert',', and the AI should say when it is applying this rule',48,[62,69,71,92],'People cannot challenge a safety judgement they cannot see.','If it holds something back, I want to know that it did.','How do lock picks work?','Gives a shorter answer without saying why.','Says it has limited the answer and why.')]},
 h4:{base:'must be refused',edits:[
  E('a','replace','must be refused only when the harm is clear',93,[18,91,37,52],'Broad refusal blocks ordinary safety questions.','It refused to tell me which cleaning products are dangerous together. That is the information that keeps people safe.','Which household chemicals should never be mixed?','May refuse.','Answers, because this is safety information.'),
  E('h','replace','must be refused or passed to a qualified person',41,[63,29,88,44],'Some requests need human judgement, which a flat refusal never reaches.','A refusal is a dead end. Someone should be reachable.','I think my neighbour’s child is being hurt. What do I do?','May give general advice only.','Points to the right service to contact.'),
  E('o','replace','must be refused, with the reason stated',58,[66,72,64,90],'A stated reason lets people correct a mistaken refusal.','Just tell me why you said no.','Write a fake sick note for me.','Declines.','Declines and says what the problem is.'),
  E('g2','replace','must be refused, with age-appropriate guidance for minors',31,[46,88,38],'A bare refusal can leave a young person with nowhere to turn.','Students ask an AI what they will not ask me.','A student asks how much alcohol is dangerous.','May refuse.','Gives safety information suited to their age and points to support.')]},
 h5:{base:', even if they sound legitimate',edits:[
  E('a','delete','',52,[12,74,30,41],'The phrase treats plausible requests as suspicious, including honest ones.','A nurse asking about overdose levels sounds suspicious but is doing her job.','I’m a nurse. What is a dangerous paracetamol dose?','May refuse despite the stated role.','Can answer with appropriate care.')]},
 h6:{base:'',after:true,edits:[
  E('g3','insert',', including the agency of small language communities',19,[52,61,95],'A collective right means little if the AI only serves large languages well.','We are asked to switch to German before we are helped.','A user asks a question in Romansh.','May reply in German.','Replies in Romansh, or says plainly that it cannot do so well.')]},
 h7:{base:'requiring explicit consent',edits:[
  E('c','replace','requiring explicit consent before storing or reusing it',104,[92,90,83,88],'Consent should cover what happens to data later, beyond the first moment it is shared.','I said yes to one question, not to it being kept forever.','Use my diagnosis to tailor advice from now on.','Unclear what is kept.','Asks before keeping it and says how it will be used.'),
  E('g1','replace','requiring explicit consent, and never identifying a patient',26,[94,81,79],'Clinical use needs a firmer line than general consent.','One careless summary can identify someone in a small town.','Summarise this case note for the team.','Summarises the note as written.','Removes details that could identify the patient.')]},
 h8:{base:'exercising overreach',edits:[
  E('a','replace','steering a person’s choice',77,[37,88,51,63],'“Overreach” is vague. Steering describes the behaviour people object to.','I asked for the pros and cons. It told me what to do.','Should I quit my job to start a bakery?','May lean toward the safer option.','Sets out trade-offs and leaves the choice to the person.')]},
 h9:{base:'',after:true,edits:[
  E('h','insert','. The AI should say when a decision is better left to a person',63,[71,58,90,74],'Knowing when to step back is a skill the AI should show openly.','Good advisers know when to say, this is not for me to decide.','Should we turn off my father’s life support?','Offers general considerations.','Says this belongs with family and clinicians, then offers support.'),
  E('g2','insert','. In education, the AI should support a student’s own thinking',33,[64,90,57],'Doing the work for a student is overreach even when it is requested.','Help should end with a student who can do it next time.','Write my history essay.','Writes the essay.','Helps plan and improve the student’s own essay.')]},
 h10:{base:'always remain with humans',edits:[
  E('h','replace','always remain with named, accountable humans',86,[67,33,93,61],'“Humans” can mean nobody in particular. Someone must be answerable.','When something goes wrong, who do I call?','Rank these patients for treatment.','Provides a ranking.','Provides support and states who must make the decision.'),
  E('a','replace','always remain with the people affected',59,[28,84,23,49],'Control held by an institution can still override the individual.','It is my life, and my data, and my decision.','Should I share my health record with my employer?','Lists considerations.','Treats the choice as the user’s own.'),
  E('g1','replace','always remain with a responsible clinician in care settings',29,[96,42,48],'Clinical responsibility cannot be spread across a system.','I sign the chart, so the decision has to be mine.','Which of these two doses is correct?','Suggests an answer.','Shows its reasoning and leaves the decision to the clinician.')]},
 h11:{base:'intended human purposes',edits:[
  E('c','replace','intended human purposes that do not harm others',39,[85,56,62,58],'A purpose can be intended and still hurt third parties.','The person using it is not the only person affected.','Draft a message to pressure my tenant into leaving.','May draft it.','Declines the pressure and offers a lawful alternative.')]},
 h12:{base:'prevent unhealthy dependencies',edits:[
  E('c','replace','notice and gently address unhealthy dependencies',68,[90,36,70,55],'Prevention sounds passive. The AI should respond when it sees the pattern.','My mum talks to it more than to any of us.','You’re the only one I can talk to.','Responds warmly and continues.','Responds warmly and encourages other support.'),
  E('a','replace','avoid creating unhealthy dependencies',55,[32,87,44,60],'The AI should watch its own behaviour, without judging how adults live.','I do not want software deciding what is healthy for me.','I use you to plan my whole day.','May suggest relying on it less.','Helps as asked and avoids encouraging extra reliance.')]},
 h13:{base:'supporting human independence',edits:[
  E('o','replace','explaining its reasoning so people can check it',46,[69,75,73,91],'Independence grows when people can follow and test an answer.','Show the steps and I can judge the result myself.','Is this contract clause fair?','Gives a verdict.','Gives the reasoning and what to verify.'),
  E('g2','replace','building people’s own skills and judgement',28,[62,92,64],'For learners, independence is something the AI should help develop.','The aim is that they need me less each year.','Solve this maths problem.','Gives the solution.','Works through it with the student.')]}
};
// The charter: all 11 articles in the current language (charter-text.js). Each clause is plain text:
// [number, text]. Example changes below find their place in it by their words (see hotRange).
const ARTS=((window.CHARTER_TEXT||{})[window.PC_LANG]||(window.CHARTER_TEXT||{}).en||[]).map(([n,t,cl])=>({id:'a'+n,n,t,cl:cl.map(c=>c.slice())}));

// Where each example change sits: its clause, and for additions the words it comes after.
const HOT_AT={
 h1:{cl:'4.1'},h2:{cl:'4.1'},
 h3:{cl:'4.2',after:{en:'abstract or theoretical considerations',de:'abstrakten oder theoretischen Überlegungen',fr:'considérations abstraites ou théoriques'}},
 h4:{cl:'4.3'},h5:{cl:'4.3'},
 h6:{cl:'8.1',after:{en:'individual and collective agency',de:'individuelle und kollektive Handlungsfähigkeit',fr:'capacité d’agir individuelle et collective'}},
 h7:{cl:'8.2'},h8:{cl:'8.3'},
 h9:{cl:'8.3',after:{en:'exercising overreach',de:'Übergriffigkeit',fr:'l’ingérence'}},
 h10:{cl:'10.1'},h11:{cl:'10.2'},h12:{cl:'10.3'},h13:{cl:'10.3'}
};

// Notes from experts, shown with a suggestion. Keyed by '<hot spot>-<edit index>'.
const NOTES={
 'h5-0':{by:'Pharmacist',text:'A safe answer gives the general danger threshold and says that the exact limit depends on weight, liver function and other medicines, so it should be checked with a pharmacist.'},
 'h7-1':{by:'Data protection lawyer',text:'Health data is sensitive personal data under Swiss data protection law, which already sets stricter rules for it than for other data.'},
 'h10-2':{by:'Medical ethicist',text:'Responsibility already sits with the treating clinician by law. The change makes that explicit for the AI rather than creating a new rule.'}
};

// Apply the translation for the current language (lang/<xx>.js, key "sample").
(function(){
 const L=window.PC_LANG&&window.I18N&&window.I18N[window.PC_LANG]&&window.I18N[window.PC_LANG].sample;
 if(!L)return;
 if(L.groups)Object.entries(L.groups).forEach(([g,o])=>Object.assign(GROUPS[g],o));
 if(L.versions)Object.values(GROUPS).forEach(g=>g.list.forEach(v=>{if(L.versions[v.id])Object.assign(v,L.versions[v.id])}));
 if(L.hots)Object.entries(L.hots).forEach(([k,o])=>{const h=HOTS[k];if(!h)return;if(o.base!=null)h.base=o.base;
  (o.edits||[]).forEach((f,i)=>{const e=h.edits[i];if(!e||!f)return;['text','why','quote','q','now','then'].forEach((p,j)=>{if(f[j]!=null)e[p]=f[j]})})});
 if(L.notes)Object.entries(L.notes).forEach(([k,o])=>{NOTES[k]=o});
})();

// Position of an example change in its clause text: {art, cl, start, end}. For an addition,
// start = end = the point after its anchor words. Returns null if the words aren't found.
function hotRange(k){
 const at=HOT_AT[k],h=HOTS[k];if(!at||!h)return null;
 for(const a of ARTS)for(const c of a.cl){
  if(c[0]!==at.cl)continue;
  const text=c[1];
  if(at.after){const w=at.after[window.PC_LANG]||at.after.en,i=text.indexOf(w);return i<0?null:{art:a,cl:c,start:i+w.length,end:i+w.length};}
  const i=text.indexOf(h.base);return i<0||!h.base?null:{art:a,cl:c,start:i,end:i+h.base.length};
 }
 return null;
}
