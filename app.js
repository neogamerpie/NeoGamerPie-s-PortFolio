(()=> {
  const selector = ".section .heading, .card, .services article, .plan-category, .plan-category-heading, .plan-card, .about > *, .contact .section > .kicker, .contact h2, .contact .sub, .contact form, .social";
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          // Toggle in both directions so elements softly fade away
          // after leaving the viewport, then reveal again on re-entry.
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      }, { threshold: 0.04, rootMargin: "-4% 0px -10% 0px" })
    : null;

  window.NeoReveal = (root = document) => {
    const elements = root.querySelectorAll(selector);
    elements.forEach(element => {
      if (element.dataset.revealReady) return;
      element.dataset.revealReady = "true";
      element.classList.add("reveal-on-scroll");
      if (observer) observer.observe(element);
      else element.classList.add("is-visible");
    });
  };

  window.NeoReveal();

  const mainNavLinks = [...document.querySelectorAll(".site-nav-link")];
  const mainSections = ["home", "work", "services", "process", "pricing", "faq", "contact"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const activateMainLink = id => {
    mainNavLinks.forEach(link => link.classList.toggle(
      "active", (link.getAttribute("href") === "#" ? "home" : link.getAttribute("href").slice(1)) === id
    ));
  };
  if (mainNavLinks.length && "IntersectionObserver" in window) {
    const mainNavObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) activateMainLink(entry.target.id);
      });
    }, { rootMargin: "-34% 0px -56% 0px" });
    mainSections.forEach(section => mainNavObserver.observe(section));
  }
  mainNavLinks.forEach(link => link.addEventListener("click", event => {
    const id = link.getAttribute("href") === "#" ? "home" : link.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    activateMainLink(id);
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.history.replaceState(null, "", id === "home" ? location.pathname : "#" + id);
    window.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  }));

  const stickyNav = document.querySelector("#site > header.nav");
  const updateStickyNav = () => {
    if (stickyNav) stickyNav.classList.toggle("nav-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateStickyNav, { passive: true });
  updateStickyNav();

  const progress = document.getElementById("scroll-progress");
  const updateProgress = () => {
    if (!progress) return;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  document.addEventListener("pointerdown", event => {
    if (event.button !== 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#e9d5ff", "#c084fc", "#a855f7", "#f0abfc"];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.22;
      const distance = 18 + Math.random() * 24;
      const particle = document.createElement("span");
      particle.className = "click-particle";
      particle.style.setProperty("--click-x", event.clientX + "px");
      particle.style.setProperty("--click-y", event.clientY + "px");
      particle.style.setProperty("--particle-x", (Math.cos(angle) * distance) + "px");
      particle.style.setProperty("--particle-y", (Math.sin(angle) * distance) + "px");
      particle.style.setProperty("--particle-size", (3 + Math.random() * 3) + "px");
      particle.style.setProperty("--particle-color", colors[i % colors.length]);
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      fragment.appendChild(particle);
    }
    document.body.appendChild(fragment);
  }, { passive: true });

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const aura = document.getElementById("cursor-aura");
  if (finePointer && aura && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let frame = 0;
    window.addEventListener("pointermove", event => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", event.clientX + "px");
        root.style.setProperty("--pointer-y", event.clientY + "px");
        frame = 0;
      });
    }, { passive: true });

    document.addEventListener("pointermove", event => {
      const card = event.target.closest?.(".card, .services article, .plan-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--card-x", (event.clientX - rect.left) + "px");
      card.style.setProperty("--card-y", (event.clientY - rect.top) + "px");
    }, { passive: true });
  }
})();

(()=>{const cfg=window.NEO_CONFIG||{},ready=cfg.SUPABASE_URL&&!cfg.SUPABASE_URL.startsWith("YOUR_")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.startsWith("YOUR_"),db=ready?supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),status=(s,m)=>{if($(s))$(s).textContent=m},admin=location.pathname.replace(/\/+$/, "").endsWith("/admin") || location.hash==="#admin";$("#site").classList.toggle("hidden",admin);$("#admin").classList.toggle("hidden",!admin);$("#year").textContent=new Date().getFullYear();let settings={brand_name:"NeoGamerPie",display_name:"NEO",title:"Video Editor & Content Creator",availability:"AVAILABLE FOR PROJECTS",hero_headline:"YOUR VISION. MY EDIT.",hero_description:"I turn raw footage into engaging stories with thoughtful pacing, sound design and edits that make every frame count.",about_heading:"I watch the whole story before I make the first cut.",about_copy:"My process starts with observation. I review the footage as a whole, understand its story, then shape the pacing, B-roll, captions, transitions and sound around what the video needs.",photo_url:"",instagram:"NeoGamerPie",youtube:"https://www.youtube.com/@neogamerpie",public_email:"neogamerpie@gmail.com",page_title:"NeoGamerPie — Video Editor",meta_description:"NeoGamerPie — Video Editor & Content Creator.",work_label:"SELECTED PROJECTS",work_heading:"Work that speaks.",work_description:"Real edits. Real stories. Your next project could be here.",services_label:"WHAT I DO",services_heading:"Your content deserves better editing.",services_description:"Editing built around the message, audience and platform — not effects for the sake of effects.",contact_label:"HAVE A PROJECT IN MIND?",contact_heading:"Let’s make something matter.",contact_description:"Tell me what you’re creating. I’ll get back to you about the next steps.",whatsapp_number:"919166041623",brand_case:"title",nav_case:"normal",theme_accent:"#22D3EE",theme_background:"#0B1220",theme_surface:"#151F30",theme_text:"#F8FAFC",glass_opacity:14,glass_blur:8,glass_radius:18,nav_opacity:66,nav_border:14},projects=[],services=[],user=null;function apply(s){settings={...settings,...s};const rawBrand=String(settings.brand_name||"NeoGamerPie");const navBrand=/content creator|video editor/i.test(rawBrand)?"NeoGamerPie":rawBrand;const brandCase=settings.brand_case||"title";const shownBrand=brandCase==="upper"?navBrand.toUpperCase():brandCase==="lower"?navBrand.toLowerCase():navBrand;$("#footer-brand").textContent=shownBrand;const publicLogo=document.querySelector("#site .logo");if(publicLogo)publicLogo.innerHTML=esc(shownBrand)+"<span>.</span>";const rootStyle=document.documentElement.style;rootStyle.setProperty("--theme-accent",settings.theme_accent||"#22D3EE");rootStyle.setProperty("--purple",settings.theme_accent||"#22D3EE");rootStyle.setProperty("--muted",settings.theme_muted||"#A7B4C7");rootStyle.setProperty("--line",settings.theme_line||"#263449");rootStyle.setProperty("--theme-background",settings.theme_background||"#0B1220");rootStyle.setProperty("--theme-surface",settings.theme_surface||"#151F30");rootStyle.setProperty("--theme-text",settings.theme_text||"#F8FAFC");rootStyle.setProperty("--glass-opacity",Math.max(4,Math.min(45,Number(settings.glass_opacity??14)))/100);rootStyle.setProperty("--glass-blur",Math.max(0,Math.min(28,Number(settings.glass_blur??12)))+"px");rootStyle.setProperty("--glass-radius",Math.max(0,Math.min(36,Number(settings.glass_radius??18)))+"px");rootStyle.setProperty("--nav-opacity",Math.max(10,Math.min(95,Number(settings.nav_opacity??66)))/100);rootStyle.setProperty("--nav-border",Math.max(0,Math.min(60,Number(settings.nav_border??14)))/100);const navCase=settings.nav_case||"normal";document.querySelectorAll("#site .site-nav-link, #site .navbtn").forEach(el=>el.style.textTransform=navCase==="normal"?"none":navCase);$("#title").textContent=settings.title.toUpperCase();$("#title").textContent=settings.title.toUpperCase();$("#headline").innerHTML=esc(settings.hero_headline).replace(/\\.\\s/g,".<br>");$("#description").textContent=settings.hero_description;$("#about-heading").textContent=settings.about_heading;$("#about-copy").textContent=settings.about_copy;const workHeading=$("#work .heading h2"),workLabel=$("#work .heading .kicker"),workDescription=$("#work .heading>p"),servicesHeading=$("#services .heading h2"),servicesLabel=$("#services .heading .kicker"),servicesDescription=$("#services .heading>p"),contactHeading=$("#contact h2"),contactLabel=$("#contact .kicker"),contactDescription=$("#contact .sub");if(workHeading)workHeading.innerHTML=esc(settings.work_heading||"Work that speaks.").replace(/ speaks\./," <em>speaks.</em>");if(workLabel)workLabel.textContent=settings.work_label||"SELECTED PROJECTS";if(workDescription)workDescription.textContent=settings.work_description||"";if(servicesHeading)servicesHeading.textContent=settings.services_heading||"";if(servicesLabel)servicesLabel.textContent=settings.services_label||"WHAT I DO";if(servicesDescription)servicesDescription.textContent=settings.services_description||"";if(contactHeading)contactHeading.textContent=settings.contact_heading||"";if(contactLabel)contactLabel.textContent=settings.contact_label||"";if(contactDescription)contactDescription.textContent=settings.contact_description||"";$("#instagram").href="https://instagram.com/"+encodeURIComponent(settings.instagram.replace(/^@/,""));$("#youtube").href=settings.youtube||"#";$("#email").href="mailto:"+settings.public_email;
  const contentText={ "process-label":"process_label","process-heading":"process_heading","process-description":"process_description",
    "process-step1-title":"process_step1_title","process-step1-description":"process_step1_description",
    "process-step2-title":"process_step2_title","process-step2-description":"process_step2_description",
    "process-step3-title":"process_step3_title","process-step3-description":"process_step3_description",
    "process-step4-title":"process_step4_title","process-step4-description":"process_step4_description",
    "pricing-label":"pricing_label","pricing-heading":"pricing_heading","pricing-description":"pricing_description",
    "price-short-description":"price_short_description","price-bundle-description":"price_bundle_description","price-youtube-description":"price_youtube_description","pricing-note":"pricing_note",
    "faq-label":"faq_label","faq-heading":"faq_heading","faq-description":"faq_description",
    "faq-q1":"faq_q1","faq-a1":"faq_a1","faq-q2":"faq_q2","faq-a2":"faq_a2","faq-q3":"faq_q3","faq-a3":"faq_a3","faq-q4":"faq_q4","faq-a4":"faq_a4","faq-q5":"faq_q5","faq-a5":"faq_a5"};
  Object.entries(contentText).forEach(([id,key])=>{const node=document.getElementById(id);if(node&&settings[key]!=null)node.textContent=settings[key];});
  document.title=settings.page_title||"NeoGamerPie";const photoUrl=String(settings.photo_url||"").trim();const portrait=$("#portrait"),aboutMonogram=document.querySelector("#about .monogram");if(portrait){portrait.innerHTML=photoUrl?`<img src="${esc(photoUrl)}" alt="Profile photo" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`:`<b>＋</b><strong>YOUR PHOTO HERE</strong><small>Change this in Admin → Profile</small>`}if(aboutMonogram){aboutMonogram.innerHTML=photoUrl?`<img src="${esc(photoUrl)}" alt="Profile photo">`:`N<span>.</span>`}}function formData(f){return Object.fromEntries(new FormData(f).entries())}function fill(f,o){Object.entries(o||{}).forEach(([k,v])=>{if(f.elements[k]){if(f.elements[k].type==="checkbox")f.elements[k].checked=!!v;else f.elements[k].value=v??""}})}function renderProjects(){
  if(!projects.length)return;

  const phone = (settings.whatsapp_number||"919166041623").replace(/\D/g,"");

  $("#projects").innerHTML = projects.map(p => {
    const message = encodeURIComponent(
      `Hi! I saw your ${p.title} project on your portfolio. I'm interested in hiring you for a video edit.`
    );

    const whatsapp = `https://wa.me/${phone}?text=${message}`;

    return `
      <div class="project-showcase">
        <article class="card">
          <a href="${esc(p.project_url || "#")}"
             ${p.project_url ? 'target="_blank" rel="noreferrer"' : ""}>
            <div class="art">
              ${p.thumbnail_url ? `<img class="project-thumbnail" src="${esc(p.thumbnail_url)}" alt="${esc(p.title)} thumbnail" loading="lazy" decoding="async" onerror="this.hidden=true">` : ""}
              <span class="art-title">${esc(p.title).toUpperCase()}</span>
            </div>
          </a>
          <h3>${esc(p.title)}</h3>
          <small>${esc(p.category)} · ${esc(p.description)}</small>
        </article>
        <div class="project-actions">
          <a class="btn" href="${esc(p.project_url || "#")}" target="_blank" rel="noreferrer">Watch Project</a>
          <a class="btn" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Hire Me on WhatsApp</a>
        </div>
      </div>
    `;
  }).join("");

  $("#placeholder-note").classList.add("hidden");
  window.NeoReveal?.($("#projects"));
}function renderServices(){
  if(!services.length)return;
  const groups=[
    {key:"short-form",label:"Short-form",match:/reel|short|instagram|tiktok|vertical/i},
    {key:"long-form",label:"Long-form",match:/long.?form|youtube|documentary|podcast|full.?length/i},
    {key:"gaming",label:"Gaming",match:/gaming|gameplay|minecraft|bgmi|esports/i},
    {key:"fitness",label:"Fitness",match:/gym|fitness|workout|trainer/i},
    {key:"business",label:"Business",match:/business|brand|promo|advert|commercial/i}
  ];
  const buckets=new Map(groups.map(g=>[g.key,[]]));
  const other=[];
  services.forEach(service=>{
    const text=[service.title,service.description,service.price_label].join(" ");
    const group=groups.find(g=>g.match.test(text));
    (group?buckets.get(group.key):other).push(service);
  });
  if(other.length)groups.push({key:"more",label:"More"});
  const activeGroups=groups.filter(g=>g.key==="more"?other.length:buckets.get(g.key).length);
  const markup=activeGroups.map((g,index)=>{
    const items=g.key==="more"?other:buckets.get(g.key);
    const cards=items.map((s,i)=>`<article class="plan-card" style="--card-delay:${Math.min(i,8)*90}ms"><div class="plan-card-top"><span class="plan-index">${String(i+1).padStart(2,"0")}</span><span class="plan-price">${esc(s.price_label||"CUSTOM QUOTE")}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><a class="plan-contact" href="https://wa.me/919166041623?text=Hi%21%20I%E2%80%99m%20interested%20in%20your%20${encodeURIComponent(s.title)}%20editing%20plan.%20Please%20share%20the%20details." target="_blank" rel="noopener noreferrer">Discuss this plan <span>↗</span></a></article>`).join("");
    return `<section class="plan-category" id="plan-${g.key}" style="--category-delay:${index*110}ms"><div class="plan-category-heading"><span>0${index+1} / CATEGORY</span><h3>${g.label}</h3></div><div class="plan-grid">${cards}</div></section>`;
  }).join("");
  const tabs=activeGroups.map((g,i)=>`<a class="plan-tab${i===0?" active":""}" href="#plan-${g.key}">${g.label}<span>↘</span></a>`).join("");
  $("#services-list").innerHTML=`<nav class="plan-tabs" aria-label="Editing plan categories"><span class="plan-tab-indicator" aria-hidden="true"></span>${tabs}</nav><div class="plan-groups">${markup}</div>`;
  const tabLinks=$("#services-list .plan-tabs").querySelectorAll(".plan-tab");
  const sections=activeGroups.map(g=>$("#plan-"+g.key));
  const indicator=$("#services-list .plan-tab-indicator");
  const setActiveTab=link=>{
    tabLinks.forEach(tab=>tab.classList.toggle("active",tab===link));
    if(!indicator||!link) return;
    // Measure the tab in the nav's own coordinate space; keep the glass
    // highlight exactly the same size as the selected tab.
    indicator.style.width=link.offsetWidth+"px";
    indicator.style.height=link.offsetHeight+"px";
    indicator.style.transform="translate3d("+link.offsetLeft+"px,"+link.offsetTop+"px,0)";
  };
  tabLinks.forEach(link=>{
    link.addEventListener("click",event=>{
      const target=document.querySelector(link.getAttribute("href"));
      if(!target) return;
      event.preventDefault();
      setActiveTab(link);
      const top=target.getBoundingClientRect().top+window.scrollY-108;
      window.history.replaceState(null,"",link.getAttribute("href"));
      window.scrollTo({top,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    });
  });
  if(tabLinks.length){
    setActiveTab(tabLinks[0]);
    window.addEventListener("resize",()=>setActiveTab($("#services-list .plan-tab.active")||tabLinks[0]),{passive:true});
  }
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const active=Array.from(tabLinks).find(link=>link.hash==="#"+entry.target.id);
          if(active) setActiveTab(active);
        }
      });
    },{rootMargin:"-25% 0px -60% 0px"});
    sections.forEach(section=>observer.observe(section));
  }
  window.NeoReveal?.($("#services-list"));
}async function publicLoad() {
  if (!db) {
    console.error("Supabase client not initialized");
    return;
  }

  const [s, p, v] = await Promise.all([
    db.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    db.from("projects").select("*").eq("published", true).order("sort_order"),
    db.from("services").select("*").eq("published", true).order("sort_order")
  ]);

  console.log("PROFILE:", s.error || s.data);
  console.log("PROJECTS:", p.error || p.data);
  console.log("SERVICES:", v.error || v.data);

  if (s.data) apply(s.data);

  if (p.data) {
    projects = p.data;
    renderProjects();
  }

  if (v.data) {
    services = v.data;
    renderServices();
  }
}$("#contact-form").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.target),name=d.name.trim(),email=d.email.trim(),phone=d.phone.trim(),projectType=d.project_type||"Not specified",budget=d.budget||"Not specified",message=d.message.trim(),fullDetails=["Project type: "+projectType,"Budget: "+budget,"Project details: "+message].join("\n"),whatsappText=["Hi NeoGamerPie! I want to discuss a video editing project.","","Name: "+name,"Email: "+email,"Phone: "+phone,fullDetails].join("\n"),whatsappUrl="https://wa.me/"+(settings.whatsapp_number||"919166041623").replace(/\D/g,"")+"?text="+encodeURIComponent(whatsappText);window.open(whatsappUrl,"_blank","noopener,noreferrer");status("#contact-status","Opening WhatsApp with your enquiry…");if(db){const saved=await db.from("inquiries").insert({name,email,message:"Phone: "+phone+"\n"+fullDetails});if(saved.error){status("#contact-status","WhatsApp opened. The enquiry could not be saved to the website inbox.");return}}status("#contact-status","WhatsApp opened — press Send there to deliver your enquiry.");e.target.reset()});if(!admin){publicLoad();return}if(!db){status("#login-status","Connect Supabase in config.js and run supabase_schema.sql first.");$("#login-form").onsubmit=e=>{e.preventDefault();status("#login-status","Supabase setup is required before login.")};return}async function check(){const {data:{session}}=await db.auth.getSession();if(!session){$("#login").classList.remove("hidden");$("#dashboard").classList.add("hidden");return}user=session.user;const {data}=await db.from("admin_users").select("user_id").eq("user_id",user.id).maybeSingle();if(!data){await db.auth.signOut();status("#login-status","This account has no admin permission.");return}$("#login").classList.add("hidden");$("#dashboard").classList.remove("hidden");await loadAdmin()}$("#login-form").onsubmit=async e=>{e.preventDefault();const d=formData(e.target);status("#login-status","Signing in…");const r=await db.auth.signInWithPassword({email:d.email,password:d.password});status("#login-status",r.error?"Login failed. Check your credentials.":"");if(!r.error)check()};$("#logout").onclick=async()=>{await db.auth.signOut();location.reload()};$$(".tab").forEach(b=>b.onclick=()=>{$$(".tab").forEach(x=>x.classList.toggle("active",x===b));$$(".tabpanel").forEach(x=>x.classList.toggle("hidden",x.id!=="tab-"+b.dataset.tab));$("#dash-title").textContent=b.textContent;status("#admin-status","")});async function loadAdmin(){const [s,p,v,m]=await Promise.all([db.from("site_settings").select("*").eq("id",1).maybeSingle(),db.from("projects").select("*").order("sort_order"),db.from("services").select("*").order("sort_order"),db.from("inquiries").select("*").order("created_at",{ascending:false}).limit(100)]);if(s.data){settings={...settings,...s.data};fill($("#profile-form"),settings);fill($("#settings-form"),settings);fill($("#appearance-form"),settings);fill($("#content-form"),settings);updateAppearanceOutputs()}projects=p.data||[];services=v.data||[];renderList("project-list",projects,"project");renderList("service-list",services,"service");$("#messages-list").innerHTML=(m.data||[]).map(x=>`<div class="item"><div><h3>${esc(x.name)} · ${esc(x.email)}</h3><p>${esc(x.message)}</p></div><button class="btn danger del-message" data-id="${x.id}">Delete</button></div>`).join("")||"<p>No enquiries yet.</p>";$$(".del-message").forEach(b=>b.onclick=async()=>{if(confirm("Delete enquiry?")){await db.from("inquiries").delete().eq("id",b.dataset.id);loadAdmin()}})}function renderList(id,items,type){$( "#"+id).innerHTML=items.map(x=>`<div class="item"><div><h3>${esc(x.title)}</h3><p>${esc(x.category||x.price_label||x.description||"")}</p></div><div><button class="btn edit" data-id="${x.id}" data-type="${type}">Edit</button> <button class="btn danger del" data-id="${x.id}" data-type="${type}">Delete</button></div></div>`).join("")||"<p>Nothing here yet — add your first item.</p>";$$(`#${id} .edit`).forEach(b=>b.onclick=()=>{const item=items.find(x=>x.id===b.dataset.id),f=$("#"+type+"-form");fill(f,item);f.elements.id.value=item.id;f.classList.remove("hidden")});$$(`#${id} .del`).forEach(b=>b.onclick=async()=>{if(confirm("Delete this item?")){await db.from(type==="project"?"projects":"services").delete().eq("id",b.dataset.id);loadAdmin()}})}$("#profile-form").onsubmit=async e=>{e.preventDefault();const d=formData(e.target);d.id=1;const r=await db.from("site_settings").upsert(d);status("#admin-status",r.error?"Save failed. Check SQL setup and RLS.":"Profile saved.")};$("#settings-form").onsubmit=async e=>{e.preventDefault();const d=formData(e.target);d.id=1;const r=await db.from("site_settings").upsert(d);status("#admin-status",r.error?"Save failed.":"Settings saved.")};$("#content-form").onsubmit=async e=>{e.preventDefault();const d=formData(e.target);d.id=1;const r=await db.from("site_settings").upsert(d);if(!r.error)apply(d);status("#admin-status",r.error?"Section content save failed. Run the content editor SQL migration first.":"Process, pricing and FAQ content saved.")};function updateAppearanceOutputs(){const f=$("#appearance-form");if(!f)return;[["glass_opacity","glass-opacity-value","%"],["glass_blur","glass-blur-value","px"],["glass_radius","glass-radius-value","px"],["nav_opacity","nav-opacity-value","%"],["nav_border","nav-border-value","%"]].forEach(([name,id,unit])=>{const out=$("#"+id),field=f.elements[name];if(out&&field)out.textContent=field.value+unit})}if($("#appearance-form")){$("#appearance-form").querySelectorAll('input[type="range"]').forEach(input=>input.addEventListener("input",updateAppearanceOutputs));$("#appearance-form").onsubmit=async e=>{e.preventDefault();const d=formData(e.target);["glass_opacity","glass_blur","glass_radius","nav_opacity","nav_border"].forEach(k=>d[k]=Number(d[k]));d.id=1;const r=await db.from("site_settings").upsert(d);if(!r.error)apply(d);status("#admin-status",r.error?"Appearance save failed. Run the appearance SQL migration first.":"Appearance saved and applied.")};}function wireCrud(type){const f=$("#"+type+"-form"),table=type==="project"?"projects":"services";$("#add-"+type).onclick=()=>{f.reset();f.elements.id.value="";f.classList.remove("hidden")};$("#cancel-"+type).onclick=()=>f.classList.add("hidden");f.onsubmit=async e=>{e.preventDefault();const d=formData(f),id=d.id;delete d.id;if(type==="project"){d.sort_order=Number(d.sort_order||0);d.featured=f.elements.featured.checked;d.published=true}else{d.sort_order=Number(d.sort_order||0);d.published=true}const r=id?await db.from(table).update(d).eq("id",id):await db.from(table).insert(d);status("#admin-status",r.error?"Save failed. Check required fields and RLS.":"Saved.");if(!r.error){f.classList.add("hidden");loadAdmin()}}}wireCrud("project");wireCrud("service");$("#upload-photo").onclick=async()=>{const file=$("#photo-file").files[0];if(!file||!file.type.startsWith("image/")||file.size>5*1024*1024){status("#admin-status","Choose an image under 5 MB.");return}const path=`profile/${user.id}-${Date.now()}.${file.name.split(".").pop()}`;const r=await db.storage.from("portfolio-media").upload(path,file,{upsert:true});if(r.error){status("#admin-status","Upload failed. Check storage policies.");return}const u=db.storage.from("portfolio-media").getPublicUrl(path).data.publicUrl;$("#profile-form").elements.photo_url.value=u;status("#admin-status","Photo uploaded. Click Save profile to publish.")};check()})();


/* True eased page scrolling (wheel + trackpad + anchor links) via Lenis. */
(()=>{
 const site=document.querySelector('#site');
 if(!site || !window.Lenis) return;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce) return;
 const lenis=new Lenis({
   autoRaf:true,
   duration:1.12,
   lerp:0.085,
   smoothWheel:true,
   wheelMultiplier:0.92,
   touchMultiplier:1.15,
   syncTouch:false,
   easing:t=>Math.min(1,1.001-Math.pow(2,-10*t))
 });
 window.neoLenis=lenis;
 document.addEventListener('click',event=>{
   const link=event.target.closest('#site a[href^="#"]');
   if(!link) return;
   const id=decodeURIComponent(link.getAttribute('href').slice(1));
   const target=document.getElementById(id);
   if(!target) return;
   event.preventDefault();
   lenis.scrollTo(target,{offset:-104,duration:1.25,lock:false});
   if(id) history.replaceState(null,'','#'+id);
 },true);
})();


/* Animated role title: cycles between Content Creator and Video Editor. */
(()=>{
 const el=document.getElementById('role-type'); if(!el) return;
 const roles=['CONTENT CREATOR','VIDEO EDITOR'];
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=roles[0]+' / '+roles[1];return;}
 let index=0,pos=roles[0].length,deleting=true;
 const tick=()=>{
  const word=roles[index];
  if(deleting){pos--;el.textContent=word.slice(0,Math.max(0,pos));}
  else{pos++;el.textContent=word.slice(0,pos);}
  let delay=deleting?48:82;
  if(!deleting&&pos>=word.length){deleting=true;delay=1450;}
  else if(deleting&&pos<=0){deleting=false;index=(index+1)%roles.length;delay=260;}
  window.setTimeout(tick,delay);
 };
 window.setTimeout(tick,1100);
})();


/* Lightweight cyan/ice particle trail and click bursts for the public portfolio. */
(()=>{
 const site=document.querySelector('#site');
 if(!site || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 if(window.matchMedia('(pointer: coarse)').matches) return;

 const canvas=document.createElement('canvas');
 canvas.className='neo-particle-layer';
 canvas.setAttribute('aria-hidden','true');
 document.body.appendChild(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx) return;

 let width=0,height=0,dpr=1,raf=0,lastMove=0;
 const particles=[];
 const pointer={x:-1000,y:-1000,active:false};
 const colors=['rgba(103,232,249,','rgba(186,230,253,','rgba(255,255,255,'];
 const resize=()=>{
   dpr=Math.min(window.devicePixelRatio||1,1.6);
   width=window.innerWidth;height=window.innerHeight;
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   canvas.style.width=width+'px';canvas.style.height=height+'px';
   ctx.setTransform(dpr,0,0,dpr,0,0);
 };
 const addParticle=(x,y,burst=false)=>{
   if(particles.length>100) particles.splice(0,particles.length-100);
   const angle=Math.random()*Math.PI*2;
   const speed=burst?(.7+Math.random()*2.4):(.25+Math.random()*.85);
   const life=burst?(28+Math.random()*24):(18+Math.random()*18);
   particles.push({
     x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-(burst?0:.35),
     life,max:life,size:burst?(1+Math.random()*2.2):(.8+Math.random()*1.5),
     color:colors[Math.floor(Math.random()*colors.length)]
   });
 };
 const move=e=>{
   if(!e.target.closest('#site')) return;
   const x=e.clientX,y=e.clientY;
   pointer.x=x;pointer.y=y;pointer.active=true;
   const now=performance.now();
   if(now-lastMove>13){addParticle(x,y);lastMove=now;}
 };
 const burst=e=>{
   if(!e.target.closest('#site')) return;
   for(let i=0;i<18;i++) addParticle(e.clientX,e.clientY,true);
 };
 const draw=()=>{
   ctx.clearRect(0,0,width,height);
   for(let i=particles.length-1;i>=0;i--){
     const p=particles[i];
     p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.008;p.life--;
     const alpha=Math.max(0,p.life/p.max);
     ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
     ctx.fillStyle=p.color+(.72*alpha)+')';ctx.fill();
     if(p.life<=0) particles.splice(i,1);
   }
   if(pointer.active){
     const nearby=particles.filter(p=>Math.hypot(p.x-pointer.x,p.y-pointer.y)<76);
     nearby.slice(-8).forEach(p=>{
       const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy)||1;
       ctx.beginPath();ctx.moveTo(pointer.x,pointer.y);ctx.lineTo(p.x,p.y);
       ctx.strokeStyle='rgba(103,232,249,'+(0.10*(1-d/76))+')';ctx.lineWidth=.7;ctx.stroke();
     });
   }
   if(particles.length) raf=requestAnimationFrame(draw);
   else raf=0;
 };
 const wake=()=>{if(!raf) raf=requestAnimationFrame(draw);};
 document.addEventListener('pointermove',e=>{move(e);wake();},{passive:true});
 document.addEventListener('click',e=>{burst(e);wake();},true);
 window.addEventListener('resize',resize,{passive:true});
 resize();
})();
