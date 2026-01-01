(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const h={_id:{$oid:"63b64dc9e3b230ebb60a495d"},_key:"topic:2085",category:"Course",cid:{$numberDouble:"NaN"},commitment:"4 hours",commitment_type:"custom",deadline:"",description:`<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p>
<p>Let's prepare Sandwiches, we will use Pareto&rsquo;s Law. That&rsquo;s an 80-20 approach.<br>80% of the time in researching, and planning and 20% of the time in
implementation.</p>
<p>So for preparing sandwiches, we need vegetables, bread, cheese, butter and much more. So initially we collect all the stuff and then chop the vegetables, grate the cheese, and make a mash of potato. So this all comes in 80% and then comes 20% where we will roast the bread, spread the sauce, place
the mash put some cheese, and heat it for a while and our sandwich is ready.</p>
<p>Similarly while creating any functionality 80% of the time is spent on consequences that might appear, some parameters we have to take care of, the scope of the variable, and some dependent functions, and then 20% comes from
implementation.</p>
<p>Let's start thinking together, and search for how you can get the essence of project management.</p>`,faqs:[],globalTags:[],isActive:!0,lastposttime:0,learning_outcomes:["Bare minimum knowledge of project management","4SA Concept","Would be able to handle any project efficiently"],mainPid:0,postcount:0,pre_requisites:["An open mind to learn any concept","Thought of Unlearning and Relearning"],project_image:"https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1114276/0413_What_is_a_Technical_Project_Manager_Luke_Social-21e35c2d76465934c0f844c396db762a.png",short_description:"You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your deliverables? Let's figure it out together",slug:"2085/technical-project-management",status:"published",tasks:[{task_id:18882,task_title:"Explore the world of management",task_description:"As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",status:"notworkyet",assets:[{asset_id:18883,asset_title:"Technical Project Management",asset_description:`Story of Alignment\r
Scope of Agility\r
Specific Accountable \r
Staggering Approach`,asset_content:"https://www.youtube.com/embed/TiMRwri1xJ8",asset_type:"display_asset",asset_content_type:"video"},{asset_id:18884,asset_title:"Threadbuild",asset_description:"Watch the video and thread build, and jot out key threads while watching that video.",asset_content:"",asset_type:"input_asset",asset_content_type:"threadbuilder"},{asset_id:18885,asset_title:"Structure you pointers",asset_description:"Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",asset_content:"",asset_type:"input_asset",asset_content_type:"article"},{asset_id:18886,asset_title:"4SA Method",asset_description:"To explore more read more",asset_content:"https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",asset_type:"display_asset",asset_content_type:"article"}]}],tid:2085,timestamp:1672891849700,title:"Technical Project Management",type:"project",uid:100,viewcount:0,publishedAt:1672893847792};function g(e){const t=document.createElement("div");t.className="asset-card";const a=e.asset_content;t.innerHTML=`
    <div class="asset-header">
      <span class="asset-type-badge">Video</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${o(e.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${o(e.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <div class="video-container">
          <iframe src="${a}" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  `;const n=t.querySelector(".asset-description-toggle"),s=t.querySelector(".asset-description");return n.addEventListener("click",function(){n.classList.toggle("expanded"),s.classList.toggle("expanded")}),t}function d(e){const t=document.createElement("div");t.className="asset-card",t.innerHTML=`
    <div class="asset-header">
      <span class="asset-type-badge">Article</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${o(e.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${o(e.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <a href="${e.asset_content}" target="_blank" class="article-link-button">Read Article</a>
      </div>
    </div>
  `;const a=t.querySelector(".asset-description-toggle"),n=t.querySelector(".asset-description");return a.addEventListener("click",function(){a.classList.toggle("expanded"),n.classList.toggle("expanded")}),t}function m(e){const t=document.createElement("div");t.className="asset-card",t.innerHTML=`
    <div class="asset-header">
      <span class="asset-type-badge">Threadbuilder</span>
      <button class="asset-close-btn" onclick="this.closest('.asset-card').style.display='none'">×</button>
    </div>
    <div class="asset-body">
      <h4 class="asset-title">${o(e.asset_title)}</h4>
      <div class="asset-description-section">
        <button class="asset-description-toggle">
          <span class="description-toggle-icon">▶</span>
          Description
        </button>
        <div class="asset-description">
          <p>${o(e.asset_description)}</p>
        </div>
      </div>
      <div class="asset-content">
        <div class="threadbuilder-placeholder">
          Create your thread here
        </div>
      </div>
    </div>
  `;const a=t.querySelector(".asset-description-toggle"),n=t.querySelector(".asset-description");return a.addEventListener("click",function(){a.classList.toggle("expanded"),n.classList.toggle("expanded")}),t}function v(e){switch(e.asset_content_type){case"video":return g(e);case"article":return d(e);case"threadbuilder":return m(e);default:return d(e)}}function f(e,t){const a=document.createElement("div");a.className="task-card";const n=t+1,s=o(e.task_title),i=o(e.task_description);a.innerHTML=`
    <div class="task-header">
      <div class="task-title-section">
        <span class="task-number">${n}</span>
        <div class="task-info">
          <h3>${s}</h3>
          <p>${i}</p>
        </div>
      </div>
      <div class="task-toggle-icon">▼</div>
    </div>
    <div class="task-content">
      <div class="assets-grid" id="task-assets-${e.task_id}"></div>
    </div>
  `;const c=a.querySelector(".task-header"),l=a.querySelector(".task-content"),r=a.querySelector(`#task-assets-${e.task_id}`);return e.assets&&e.assets.length>0?e.assets.forEach(p=>{const u=v(p);r.appendChild(u)}):r.innerHTML='<div class="no-assets-message">No assets available for this task</div>',c.addEventListener("click",function(){c.classList.toggle("expanded"),l.classList.toggle("expanded")}),a}function y(e){const t=document.createElement("div");return t.innerHTML=`
    <div class="project-header">
      ${e.title}
    </div>
    <div class="project-title-section">
      <div class="project-title-icon">D</div>
      <div class="project-title-content">
        <h1>DEEP THOUGHT</h1>
        <p>${o(e.short_description)}</p>
      </div>
    </div>
  `,t}function b(e){const t=document.createElement("div");return t.className="tasks-container",e.tasks&&e.tasks.length>0?e.tasks.forEach((a,n)=>{const s=f(a,n);t.appendChild(s)}):t.innerHTML='<div class="no-assets-message">No tasks available for this project</div>',t}function o(e){if(!e)return"";const t=document.createElement("div");return t.textContent=e,t.innerHTML}function _(e){const t=document.getElementById("projectContainer"),a=y(e);t.appendChild(a);const n=b(e);t.appendChild(n)}document.addEventListener("DOMContentLoaded",function(){_(h)});
