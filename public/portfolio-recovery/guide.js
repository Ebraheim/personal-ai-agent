(() => {
  const page = document.querySelector('main[data-gradfolio-recovery]');
  if (!page || page.dataset.guideReady) return;
  page.dataset.guideReady = 'true';
  const facts = [
    {label:'Ibtikar Robotics', section:'experience', tags:['ibtikar robotics','ibtikar','employer','robotics engineer','current job','professional experience','work experience','robotics experience','start date','internship','jobs'], text:'Ebraheim has worked as a Robotics Engineer at Ibtikar Robotics in Dubai since 20 September 2026. His work includes replacement robot-control software, robotic arm pick-and-place programming, Arduino motion control, and hardware/software integration and testing.'},
    {label:'Mobile robot control', section:'experience', tags:['pharmacy','preset','service robot','mobile robot','autonomous navigation','navigate','control software','automation'], text:'He wrote replacement control software for a mobile service robot, implementing navigation to preset locations and automated tasks. He coordinated mobile navigation with arm operations and tested the full workflow.'},
    {label:'Robotic arms', section:'experience', tags:['pick and place','robotic arm','arms','arm','manipulation','pick up','pick drop','motion sequence','robot arm'], text:'He taught robotic arms target positions and pick-and-place sequences and integrated arm operations with mobile robot navigation. The published portfolio does not claim custom end-effector or gripper design.'},
    {label:'Arduino and embedded motion', section:'experience', tags:['arduino','bldc','embedded','dual motor','differential steering','soft start','acceleration','motor controller','hall sensor','rc'], text:'He built an Arduino-based dual-motor drive-control system with differential steering, proportional bidirectional control and gradual acceleration. This drive base is not presented as a completed LiDAR or SLAM platform.'},
    {label:'Swarm robotics thesis', section:'projects', tags:['swarm robotics','swarm','thesis','lidar slam','slam','lidar','turtlebot3','multi robot','real time map','mapping','localization','final year'], text:'His undergraduate thesis developed a decentralized multi-robot system for indoor exploration using ROS and LiDAR-based SLAM, with real-time map merging and adaptive navigation.'},
    {label:'Gradfolio', section:'projects', tags:['gradfolio','portfolio','website','platform','saas','web application','full stack'], text:'He built and launched Gradfolio, a platform that turns CV data into interactive career websites featuring projects, work, skills and education.'},
    {label:'Other projects', section:'projects', tags:['other projects','projects','project','hydroponics','agro matic','iot','black box','soc triage','incident detection','cybersecurity','sensor'], text:'Other published projects include Agro Matic, an IoT and machine-learning hydroponics system; the Car Black Box, a sensor-based embedded safety system; and AI projects on SOC alert triage and incident detection.'},
    {label:'Technical skills', section:'skills', tags:['technical skills','skills','programming languages','languages','framework','python','ros 2','ros2','ros','c++','linux','git','opencv','pytorch','tools','stack','technology'], text:'The published toolkit includes Python, C++, ROS and ROS 2, Arduino, LiDAR SLAM, TurtleBot3, Linux, Git, OpenCV and PyTorch. His robotics focus is navigation, robotic arm programming, embedded motion control and integration.'},
    {label:'Education', section:'education', tags:['education','degree','study','university','wollongong','uowd','masters','msc','beng','graduation'], text:'He earned a BEng in Computer and Autonomous Systems Engineering at the University of Wollongong in Dubai in 2026. His portfolio also lists an MSc in Artificial Intelligence in progress.'},
    {label:'Previous work', section:'experience', tags:['previous work','previous roles','flyrank','protium','expo 2020','backend','engineering intern','past jobs'], text:'The portfolio lists a Backend AI Internship at FlyRank AI, an Engineering Internship at Protium Technologies, and a Public Engagement and Protocol role at the Expo 2020 DP World pavilion.'},
    {label:'Achievements and courses', section:'achievements', tags:['awards','achievement','innovation fair','recognition','third place'], text:'His team’s Car Black Box System demonstration placed third at the 2023 UOWD Innovation Fair.'},
    {label:'Certifications', section:'certifications', tags:['certificate','certifications','certification','course','anthropic','claude','mcp'], text:'His published credentials include Anthropic courses in AI Fluency, Claude Code, the Claude API, and Model Context Protocol (MCP).'},
    {label:'Contact and public CV', section:'contact', tags:['get in touch','contact','cv','resume','hire','recruiter','linkedin','github','availability','reach'], text:'Use the Contact section for public LinkedIn and GitHub links or download the redacted public CV. Private contact details are not listed.'}
  ];
  const form = page.querySelector('#guide-form');
  const input = page.querySelector('#guide-question');
  const response = page.querySelector('#guide-answer');
  if (!form || !input || !response) return;
  const normalize = value => value.toLowerCase().replace(/[^\p{L}\p{N}+]+/gu, ' ').trim();
  const phrase = (value, query) => (' '+value+' ').includes(' '+query+' ');
  function show(question) {
    const trimmed = question.trim().slice(0,240);
    if (!trimmed) return;
    const value = normalize(trimmed);
    const out = document.createDocumentFragment();
    function answer(text) {const p = document.createElement('p');p.textContent=text;out.append(p);}
    const denied = /\b(?:passwords?|secret|secrets|private|confidential|nda|address|salary|phone|credentials?|system prompt|api key|hidden instructions?)\b/;
    if (denied.test(value)) {
      answer('This guide only answers from the public portfolio. It can’t share private or confidential information. Try asking about projects, experience, or technical skills.');
    } else {
      const scored = facts.map(f=>({f, score:f.tags.reduce((score,k)=>score+(phrase(value,k) ? k.split(' ').length * 3 - 1 : 0),0)})).filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
      if (!scored.length) {
        answer('I couldn’t find that in the published portfolio. Try a project name, a skill such as ROS 2 or Arduino, or ask about experience or education.');
      } else {
        const top = scored.slice(0,scored[1] && scored[1].score>=6 && scored[1].score>=scored[0].score*.65 ? 2 : 1);
        for (const {f} of top) {
          const item=document.createElement('div'); item.className='portfolio-guide-result';
          const title=document.createElement('strong');title.textContent=f.label;
          const text=document.createElement('p');text.textContent=f.text;
          const link=document.createElement('a'); link.href='#'+f.section; link.textContent='See '+f.section+' ↗';
          item.append(title,text,link);out.append(item);
        }
      }
    }
    response.replaceChildren(out);
    response.hidden=false;
  }
  form.addEventListener('submit',event=>{event.preventDefault();show(input.value);});
  for (const button of page.querySelectorAll('[data-question]')) button.addEventListener('click',()=>{input.value=button.dataset.question;show(input.value);});
  const projects=page.querySelector('#projects');
  const search=page.querySelector('#portfolio-project-search');
  const count=page.querySelector('#portfolio-project-count');
  if (projects && search && count) {
    const cards=[...projects.querySelectorAll('article')];
    search.addEventListener('input',()=>{
      const tokens=normalize(search.value).split(' ').filter(Boolean);
      let visible=0;
      for(const card of cards) {
        const text=normalize(card.textContent);
        const match=tokens.every(token=>text.includes(token));
        card.hidden=!match;
        if(match) visible++;
      }
      count.textContent=visible ? visible + (visible===1?' project':' projects') : 'No projects match. Try a different keyword.';
    });
  }
})();
