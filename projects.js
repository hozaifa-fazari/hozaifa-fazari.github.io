/* ============================================================
   PROJECT DATABASE
   Grouped into categories of uniform frame geometry.
   cols = grid columns · ar = the single aspect ratio every card
   in that category uses.

   This file is loaded by a plain <script src="projects.js"></script>
   before the render script. No bundler, no module system, no build.
   Edit projects here; the grid, the sticky nav, the project counts
   and the case-file navigation all rebuild themselves.

   ai:true marks a project produced through the AI-assisted pipeline.
   It renders nothing. The disclosure belongs inside THE DECISION
   block of the case study, never on a grid card.
   ============================================================ */
const D = id => "https://drive.google.com/file/d/" + id + "/preview";

const SECTIONS = [
{
  id:"ads", short:"Commercial", name:"Commercial &amp; Ads", cols:4, ar:"9/16",
  blurb:"E-commerce and property advertising produced end to end &#8212; including three launch spots built without a single shoot day.",
  items:[
  {
    title:"Laiben EV Home Charger", client:"TechLink AE", year:"2025",
    role:"Concept &#183; AI Production &#183; Edit", img:"techlink-laiben.jpg",
    drive:D("1VRxaunwOEnSO6Up4sAHIyx2ue3-oS0c8"), stage:"v9x16", ai:true,
    tools:["Premiere Pro","After Effects","Generative Video","Sound Design"],
    b:{
      context:"TechLink sells smart-home hardware direct to UAE consumers. The Laiben EV charger needed a launch ad able to stand next to manufacturer-produced content in a crowded feed.",
      challenge:"No production budget, no camera package, no product sample, no location. The brief arrived as a spec sheet and a set of packshots &#8212; nothing that could be filmed.",
      strategy:"I built the entire spot generatively, then edited it like live action. <b>Product dimensions, cable gauge and brand colour were locked to the manufacturer spec before a single frame was generated</b>, so the charger reads as the real unit rather than an approximation. Generated environments and human interaction were graded to one consistent lens character, cut in Premiere for rhythm, and finished with sound design and CTA overlays built in After Effects.",
      impact:"A launch-ready vertical ad delivered <b>without a shoot day</b> &#8212; matching the visual fidelity of a funded production at the cost of compute and edit time."
    }
  },
  {
    title:"Pinsheng Smart Door Lock", client:"TechLink AE", year:"2025",
    role:"Concept &#183; AI Production &#183; Edit", img:"techlink-pinsheng.jpg",
    drive:D("1o13oe_BJP8sccAF82qKqJ_UOm_U6zWpf"), stage:"v9x16", ai:true,
    tools:["Premiere Pro","After Effects","Generative Video","Motion Graphics"],
    b:{
      context:"Second product in the TechLink e-commerce campaign &#8212; a smart door lock sold on convenience and, more importantly, on trust.",
      challenge:"Security products live or die on credibility, and credibility is hard to fake. The lock had to be shown in use &#8212; hands, door, entry &#8212; with no talent, no set and no way to shoot.",
      strategy:"Interaction first. I storyboarded around the three seconds that actually sell a smart lock: approach, unlock, open. <b>Generated human interaction was kept tight and partial</b> &#8212; hands and mechanism rather than full figures &#8212; which holds the generative pipeline inside its reliable range and keeps attention on the hardware. Finish, keypad layout and proportions were held to the real unit throughout.",
      impact:"A credible product demonstration built entirely in post, delivered ready for paid social."
    }
  },
  {
    title:"IeGeek Smart Camera", client:"TechLink AE", year:"2025",
    role:"Concept &#183; AI Production &#183; Edit", img:"techlink-iegeek.jpg",
    drive:D("1nHfVCrfMv9MWfOQe9Wo8tX6uhYzju1cM"), stage:"v9x16", ai:true,
    tools:["Premiere Pro","After Effects","Generative Video","Colour"],
    b:{
      context:"Third product in the TechLink campaign &#8212; a home security camera whose entire value proposition is the footage it captures.",
      challenge:"That footage didn't exist. The ad needed to show what the camera sees: at night, inside a home, from the device's own point of view.",
      strategy:"I treated the camera's output as a <b>second visual language</b>. The spot cuts between a graded real-world look and a generated night-vision POV with its own colour response, noise floor and lens distortion, so the switch reads as a device feed rather than an applied filter. Motion graphics carry the feature callouts and the edit keeps each one under a second.",
      impact:"A feature-dense spot that stays watchable &#8212; three product benefits communicated inside a single vertical cut."
    }
  },
  {
    title:"Aljdamy &#8212; Media Solutions", client:"Aljdamy Real Estate Development, UAE", year:"2025",
    role:"Edit &#183; Motion &#183; Generative Reconstruction", img:"aljdamy-film.jpg",
    drive:D("1u7zlpS3Rb-9FFC6zYX831bsT0DaViEPh"), stage:"v9x16", ai:true,
    tools:["Premiere Pro","After Effects","Generative Video","Sound Design"],
    b:{
      context:"A promotional brand film for a luxury UAE property developer, cut for social distribution and sales-suite playback.",
      challenge:"The approved brief called for lifestyle scenes the raw footage never covered &#8212; most conspicuously a private pool sequence that anchored the entire second act. Reshooting was off the table.",
      strategy:"I rebuilt the missing coverage with generative video and matched it into the live plates: same grade, same lens character, same grain structure. <b>The joins are hidden inside match cuts</b>, so the eye travels on shape and motion instead of registering a change of source. From there it's a rhythm edit &#8212; pacing tuned to the music bed, effects reinforcing every cut, and CTA overlays timed to land on the beat rather than float over it.",
      impact:"A complete brand film with <b>no reshoot and no visible seam</b> between filmed and generated footage, closing on a call to action that drives to contact."
    }
  }]
},
{
  id:"corporate", short:"Corporate", name:"Corporate &amp; Events", cols:3, ar:"16/9",
  blurb:"Documentary and B2B work &#8212; humanitarian storytelling, trade-conference profiles and one-take event coverage.",
  items:[
  {
    title:"Hand By Hand", client:"Caritas Egypt &#183; EU-supported", year:"2026",
    role:"Post-Production &#183; Restoration &#183; Motion", img:"caritas-hand-by-hand.jpg",
    drive:D("1YQwXEIrJ76Nh0MmGKbNQCxhrtr_jvSYJ"), stage:"v16x9", flag:{t:"Restored",c:""},
    tools:["DaVinci Resolve","Premiere Pro","After Effects","Audio Repair"],
    b:{
      context:"A humanitarian documentary following Caritas Egypt's Hand By Hand programme and the communities it supports, produced with European Union backing.",
      challenge:"The field footage arrived badly compromised &#8212; low resolution, inconsistent exposure between cameras, handheld drift, and dialogue buried under location noise. On a purely technical read, much of it was unusable.",
      strategy:"<b>Restoration first, story second.</b> I denoised and stabilised the salvageable takes, matched grades across mismatched cameras so the film reads as one shoot, and rebuilt the audio bed to bring the interviews forward. Then I cut for dignity: the edit leads with what people have built, not with what they lack. Custom EU and Caritas logo animations bookend the film so institutional credits sit inside the storytelling rather than interrupting it.",
      impact:"A presentable documentary recovered from footage that had effectively been written off &#8212; finished to a standard the partner organisations could screen publicly."
    }
  },
  {
    title:"Smart School Initiative", client:"Researcher Mohamed Abdelrahim &#183; Sudan", year:"2026",
    role:"Concept &#183; AI Production &#183; Edit", img:"smart-school-sudan.jpg",
    drive:D("12EQSqrAfVdlmMqXAA_bUlM6_Ntqd_pHq"), stage:"v16x9", ai:true,
    tools:["Premiere Pro","After Effects","Synthetic VO","Generative Visuals"],
    b:{
      context:"An explainer film for a proposed Smart School model in Sudan &#8212; a research-led education initiative that needed to be seen before it could be funded.",
      challenge:"There was nothing to film. No built school, no classrooms, no students, no access to shoot. The initiative existed as a document.",
      strategy:"I built the film end to end from generated material &#8212; synthetic voiceover, generated visuals, constructed environments &#8212; then <b>edited it by hand so it wouldn't feel machine-made</b>. The pacing is where the work is: pauses left in the narration, cuts held a beat longer than an algorithm would hold them, and a music bed that stays under rather than over. The result reads warm and specific instead of drifting into stock-explainer neutrality.",
      impact:"An unbuilt initiative made visible and pitchable &#8212; a fundable idea given a face."
    }
  },
  {
    title:"Aadiyat &#215; Lesaffre &#8212; Saf-Instant", client:"Aadiyat Sudan / Lesaffre", year:"2023",
    role:"Videography &#183; Edit", img:"adiyat-lesaffre.jpg",
    drive:D("1x_eOEEBNuFJCCsWi8JbuAcO9HssHPbYC"), stage:"v16x9",
    tools:["Premiere Pro","DaVinci Resolve","Field Production","Interview"],
    b:{
      context:"A B2B company profile produced for a major African trade conference in Egypt, presenting Aadiyat Sudan's distribution partnership with the French yeast manufacturer Lesaffre (Saf-Instant).",
      challenge:"B2B buyers don't move on adjectives. The film had to make a technical claim &#8212; that this yeast outperforms its competitors &#8212; credible to distributors who have heard every claim before.",
      strategy:"I built the arc on <b>evidence rather than assertion</b>. Working bakers, small pastry businesses and wholesale distributors carry the film; the product's key advantage &#8212; reliable proofing in cold conditions, where competing yeasts underperform &#8212; is demonstrated through their accounts instead of stated by a narrator. Conference-floor pacing throughout: the piece has to hold a standing viewer, so the first thirty seconds do the heavy lifting.",
      impact:"A profile that works as both a stand-and-watch conference asset and a distributor-facing sales tool."
    }
  },
  {
    title:"FMS Graduation Day", client:"Faculty of Medical Sciences, University of Khartoum", year:"2023",
    role:"Videography &#183; Edit", img:"fms-graduation.jpg",
    drive:D("1KIXneAlfcpmeotwH3D1_iEc9nCIn49qG"), stage:"v16x9",
    tools:["Premiere Pro","DaVinci Resolve","Event Coverage"],
    b:{
      context:"Graduation day for the Faculty of Medical Sciences &#8212; a highlight film made for the graduates and their families.",
      challenge:"One pass, no second take. Ceremonies don't pause for a reset, and the moments worth keeping are the ones nobody performs.",
      strategy:"Shot and cut on documentary instinct rather than a shot list. The priority was <b>proximity to real reaction</b> &#8212; the moment just before composure returns &#8212; over technically clean framing. In the edit, imperfect handheld takes were kept wherever the emotion was strongest, and the music was cut to the footage instead of the other way around.",
      impact:"A film graduates actually rewatch, which is the only real measure for this kind of work."
    }
  },
  {
    title:"Savola Ramadan Street Campaign", client:"Savola, via IAC &#183; Khartoum", year:"2023",
    role:"Independent Producer &#183; Videographer &#183; Post", img:"savola-campaign.jpg",
    drive:D("12aubhvIuu1lbMTYump2sNT16jefiDiCi"), stage:"v16x9", flag:{t:"Producer",c:""},
    tools:["Premiere Pro","Aerial Direction","Field Production","Colour"],
    b:{
      context:"A Ramadan street-activation campaign for Savola food products, commissioned through IAC and staged across neighbourhoods in Khartoum.",
      challenge:"Live street games with real crowds, multiple locations, and a single window each evening. No control over light, noise, or what anyone did next.",
      strategy:"I ran this as <b>independent producer as well as shooter</b> &#8212; directing ground and aerial camera teams, setting coverage priorities before each activation, and handling the full post. Because the events couldn't be repeated, crews were briefed to shoot for reaction rather than composition: keep rolling through the win, not just up to it. The cut is built almost entirely from unprompted moments.",
      impact:"A campaign film carrying genuine Ramadan street energy &#8212; produced, shot and finished end to end."
    }
  }]
},
{
  id:"reels", short:"Reels", name:"Creative &amp; Reels", cols:4, ar:"9/16",
  blurb:"Vertical short-form &#8212; a founder branding series and personal travel work, all cut for the first three seconds.",
  items:[
  {
    title:"Sunosi &#8212; Founder Reel 01", client:"Mohamad El Sanousi", year:"2025",
    role:"Remote Edit &#183; Motion", img:"sunosi-1.jpg",
    drive:D("1xVheqyGJ54IPMYicnDaNKp71b6Cd9jQy"), stage:"v9x16",
    tools:["Premiere Pro","After Effects","Kinetic Captions"],
    b:{
      context:"Short-form personal-branding content for an agency founder building authority on social.",
      challenge:"A talking head has about three seconds to earn the next thirty. The raw takes were strong on substance and slow on entry.",
      strategy:"<b>Hook-first restructure</b> &#8212; I move the sharpest line to frame one, even when it lands halfway through the take. From there the cut breathes with the speaker: trims on breath rather than on grid, kinetic captions carrying emphasis, and motion accents only where they mark a real turn in the argument.",
      impact:"Feed-native cuts delivered fully remote, on a repeatable turnaround."
    }
  },
  {
    title:"Sunosi &#8212; Founder Reel 02", client:"Mohamad El Sanousi", year:"2025",
    role:"Remote Edit &#183; Motion", img:"sunosi-2.jpg",
    drive:D("1TU_0Dsw9meJsZM8AelrNUvU790EQ-Cl4"), stage:"v9x16",
    tools:["Premiere Pro","After Effects","Design System"],
    b:{
      context:"Second in an ongoing short-form series for the same founder, cut for visual consistency across the feed.",
      challenge:"Series work has a different problem to one-offs: every piece needs to be recognisable as part of the set without becoming repetitive.",
      strategy:"I built a <b>fixed grammar for the series</b> &#8212; caption style, accent colour, transition vocabulary, cold-open length &#8212; then varied pacing and framing inside it. Consistency lives in the system; variety lives in the edit.",
      impact:"A visually coherent series that reads as one brand rather than a run of separate posts."
    }
  },
  {
    title:"Sunosi &#8212; Founder Reel 03", client:"Mohamad El Sanousi", year:"2025",
    role:"Remote Edit &#183; Motion", img:"sunosi-3.jpg",
    drive:D("1eDLy_YPJPaDWo3kzc4J-RoDVOmgQ9MUn"), stage:"v9x16",
    tools:["Premiere Pro","After Effects","Structural Edit"],
    b:{
      context:"Third instalment in the founder series.",
      challenge:"The strongest material sat in the middle of a long, unstructured take with no clean in or out point.",
      strategy:"Aggressive structural editing. I <b>rebuilt the argument in the timeline</b> &#8212; reordering points, cutting the connective tissue, and using B-roll and motion to hide the joins so the delivery still sounds continuous. The speaker never said it in this order; the audience can't tell.",
      impact:"A tight, argument-led cut recovered from an unshaped take."
    }
  },
  {
    title:"Morocco Vlog", client:"Personal Brand", year:"2025",
    role:"Edit &#183; Colour", img:"morocco-vlog.jpg",
    drive:D("1nXWA7CVh5bJP1PZ_vPrpmBCwEeSS3eeX"), stage:"v9x16",
    tools:["Premiere Pro","DaVinci Resolve","Colour"],
    b:{
      context:"A vertical travel piece built from personal footage shot in Morocco.",
      challenge:"Travel is the most saturated format on social. Without a shape imposed on it, the footage simply disappears into the feed.",
      strategy:"<b>Texture-led editing.</b> Cuts fall on colour and material rather than on location &#8212; tile to fabric, spice to wall &#8212; so the piece moves by association instead of itinerary. The grade leans warm and holds one palette across very different lighting conditions.",
      impact:"A travel cut with a point of view rather than a location list."
    }
  }]
},
{
  id:"youtube", short:"YouTube", name:"Vlogs &amp; YouTube", cols:2, ar:"16/9",
  blurb:"Long-form horizontal content &#8212; a hiking highlight plus faceless essays engineered around retention.",
  items:[
  {
    title:"Snowden Hiking Vlog &#8212; Highlight", client:"Personal Brand", year:"2025",
    role:"Edit &#183; Sound", img:"snowden-hiking.jpg",
    drive:D("1Z2pDNL-678yAsLeBdP3WjcTErmRZE-Fb"), stage:"v16x9",
    tools:["Premiere Pro","DaVinci Resolve","Sound Design"],
    b:{
      context:"A highlight cut condensing a full hiking vlog into a short, shareable piece.",
      challenge:"Hours of handheld trail footage with no narrative spine and a great deal of repetition &#8212; the walk was the entire event.",
      strategy:"I cut it as an <b>ascent rather than a chronology</b>. Landscape wides earn their length; travel sections get compressed hard. Sound does most of the work &#8212; wind, footfall and breath carried under the music &#8212; so the climb has physical weight rather than just visual variety.",
      impact:"A short-form cut that keeps the scale of the day without the running time."
    }
  },
  {
    title:"Money Saving Hacks", client:"Faceless YouTube", year:"2025",
    role:"Concept &#183; Edit &#183; Sound", img:"money-saving-hacks.jpg",
    drive:D("189OGkXzxxvkl5I7Zwq6HIdUDEkjMWO4H"), stage:"v16x9", flag:{t:"Faceless",c:""},
    tools:["Premiere Pro","After Effects","Stock Curation","Sound Design"],
    b:{
      context:"Long-form faceless YouTube content &#8212; no presenter, no original footage, built entirely from voiceover, licensed stock and design.",
      challenge:"Without a face on screen there is nothing holding the viewer except pace. Retention has to be engineered into the timeline.",
      strategy:"<b>Visual change is the retention mechanism.</b> I keep shot length moving so no frame outstays its usefulness, cut stock selections to the exact beat of the narration, and build a full sound design layer &#8212; stingers on reveals, ambience under sections &#8212; so the audio never flattens. Each tip gets its own visual identity so the viewer can feel progress through the list.",
      impact:"Platform-native long-form built for watch time rather than for the click."
    }
  },
  {
    title:"Psychological Traps", client:"Faceless YouTube", year:"2025",
    role:"Concept &#183; Edit &#183; Motion", img:"psychological-traps.jpg",
    drive:D("1aBJ1MQiWgz3GiFGN7Z30oqTHjajjOQJg"), stage:"v16x9", flag:{t:"Faceless",c:""},
    tools:["Premiere Pro","After Effects","Motion Graphics"],
    b:{
      context:"A faceless YouTube essay on cognitive traps and everyday decision-making.",
      challenge:"Abstract subject matter. The ideas have no natural visual, and literal stock illustration makes them feel cheap.",
      strategy:"I built a <b>visual metaphor for each trap and reused it</b> across the episode, so the viewer learns a small visual vocabulary as they watch. Motion graphics carry the definitions; stock carries the human context. The narration is cut with deliberate pauses before each reveal &#8212; the silence is what makes the point land.",
      impact:"Dense conceptual material delivered without losing the viewer to abstraction."
    }
  },
  {
    title:"New Year Motivation", client:"Faceless YouTube", year:"2025",
    role:"Concept &#183; Edit &#183; Colour", img:"new-year-motivation.jpg",
    drive:D("1w_MP_W8FRhU5Qhge1OmY2wxy7EZ4ec1K"), stage:"v16x9", flag:{t:"Faceless",c:""},
    tools:["Premiere Pro","DaVinci Resolve","Sound Design"],
    b:{
      context:"A motivational faceless piece timed for the new-year content window.",
      challenge:"The most clich&#233;d category on the platform. Every visual convention in it has been used to exhaustion.",
      strategy:"I resisted the montage-and-swell structure and built the piece on <b>restraint</b> &#8212; long holds, a slow build in the sound bed, and a grade that stays cold until the final third. The payoff works precisely because the preceding two minutes withhold it.",
      impact:"A saturated format handled with enough discipline to stand apart from it."
    }
  }]
},
{
  id:"logo", short:"Logo Anim", name:"Logo Animation", cols:3, ar:"1/1",
  blurb:"Identity animation built as bookends for real films &#8212; including two marks governed by strict institutional specification.",
  items:[
  {
    title:"Aljdamy &#8212; Logo Animation", client:"Aljdamy Real Estate Development", year:"2025",
    role:"Motion Design", img:"aljdamy-logo-anim.jpg",
    drive:D("1VzI2jnhIzjwSJWDyCaAy9vPP8sEj03b1"), stage:"v9x16",
    tools:["After Effects","Illustrator"],
    b:{
      context:"The opening identity animation for Aljdamy's promotional brand film.",
      challenge:"A brand intro has roughly two seconds before it becomes an obstacle between the viewer and the content.",
      strategy:"The build is <b>derived from the mark's own geometry</b> rather than applied to it &#8212; the logo assembles along the lines it is already drawn with, so the motion reads as a property of the identity instead of an effect layered over it. Timed to resolve exactly on the film's first beat.",
      impact:"An intro that sets the tone of the film instead of delaying it."
    }
  },
  {
    title:"Caritas Egypt &#8212; Logo Animation", client:"Caritas Egypt", year:"2026",
    role:"Motion Design", img:"caritas-logo-anim.jpg",
    drive:D("1djVXgOsadESCtplRQDdS1Vo9gJqKD8Eo"), stage:"v16x9",
    tools:["After Effects","Illustrator","Brand Compliance"],
    b:{
      context:"Identity animation built specifically as a bookend for the Hand By Hand documentary.",
      challenge:"Institutional marks come with strict usage rules, and humanitarian context rules out anything that reads as slick or promotional.",
      strategy:"<b>Quiet motion.</b> The mark builds gently, holds, and resolves &#8212; no snap, no flare, no impact sound. Every frame stays inside the brand's permitted usage, and the animation's tempo matches the documentary's own pacing so the bookend belongs to the film rather than sitting in front of it.",
      impact:"Institutional credit delivered with the tone the subject matter required."
    }
  },
  {
    title:"European Union &#8212; Logo Animation", client:"European Union &#183; via Caritas Egypt", year:"2026",
    role:"Motion Design", img:"eu-logo-anim.jpg",
    drive:D("1qqf9efPyVmH51-tIIREuKgXAuLrWWbJk"), stage:"v16x9",
    tools:["After Effects","Illustrator","Brand Compliance"],
    b:{
      context:"Funder identity animation produced alongside the Caritas bookend for the Hand By Hand documentary.",
      challenge:"The EU emblem is governed by precise specification &#8212; proportion, colour and star geometry are not open to interpretation.",
      strategy:"The animation works <b>within the constraint rather than around it</b>. The twelve stars resolve in sequence into their fixed circle; nothing distorts, rotates out of spec, or shifts colour. All the movement lives in timing and reveal, which is the only axis the specification leaves free.",
      impact:"A fully compliant funder credit that still carries motion and finish."
    }
  }]
},
{
  id:"branding", short:"Branding", name:"Branding &amp; Product", cols:4, ar:"1/1",
  blurb:"Identity systems and advertising key visuals built from flat packshots. Hover any product frame to scrub its before/after.",
  items:[
  {
    title:"Shemoa Holding Group &#8212; Identity", client:"Shemoa Holding Group", year:"2024",
    role:"Brand Identity &#183; Art Direction", img:"shemoa-logo.jpg",
    stage:"img", gallery:["shemoa-cards.jpg","shemoa-tote.jpg"],
    tools:["Illustrator","Photoshop","Brand Identity","Print"],
    b:{
      context:"A full visual identity for Shemoa Holding Group, built around the Arabic word for candle.",
      challenge:"Holding groups have a naming problem: the parent brand has to signal breadth across unrelated subsidiaries without collapsing into a generic corporate mark.",
      strategy:"The mark makes the name literal without making it decorative &#8212; <b>the S and the A are drawn as lit candles</b>, so the wordmark carries its meaning inside the letterforms rather than beside them. Two counter-rotating arrows enclose the type, reading as continuity and reinvestment: the cycle a holding group runs on. Navy and gold keep it institutional; the flame is the only warm element on the page, which is exactly where the eye goes. Line: <b>Lighting Up New Horizons</b>.",
      impact:"A complete system &#8212; mark, wordmark and applied collateral &#8212; with one idea holding all of it together."
    }
  },
  {
    title:"Parachute Coconut Oil &#8212; Key Visual", client:"Photoshop Study", year:"2023",
    role:"Compositing &#183; Retouching", img:"parachute-oil.jpg",
    loop:"parachute-ba.mp4", stage:"img", gallery:["parachute-ba-cover.jpg"],
    flag:{t:"Hover &#9656; Before/After",c:"hov"},
    tools:["Photoshop","Compositing","Retouching","Colour"],
    b:{
      context:"A self-directed key visual study rebuilding a Parachute coconut oil advertisement from a flat packshot.",
      challenge:"The starting asset is a plain bottle on white. Everything that makes it an advertisement &#8212; environment, splash, light, depth &#8212; has to be constructed.",
      strategy:"<b>Split-field composition:</b> the frame divides into a soft pastel side and a saturated blue side so the same bottle reads twice under two different lights. Water and coconut elements were composited with matched perspective and shadow direction, then the whole frame was unified with a single grade pass so nothing sits visibly on top of the image.",
      impact:"Hover the card in the grid to scrub the full before-and-after transformation."
    }
  },
  {
    title:"Salvest Mahlakas &#8212; Key Visual", client:"Photoshop Study", year:"2023",
    role:"Compositing &#183; Retouching", img:"salvest-milk.jpg",
    loop:"salvest-ba.mp4", stage:"img", gallery:["salvest-ba-cover.jpg"],
    flag:{t:"Hover &#9656; Before/After",c:"hov"},
    tools:["Photoshop","Compositing","Retouching","Colour"],
    b:{
      context:"Key visual study for Salvest's Mahlakas blueberry-and-apple juice, built from a supplied bottle shot.",
      challenge:"Dark glass against dark liquid &#8212; the product had almost no edge separation, and the fruit and dairy elements needed to feel like one splash rather than a collage.",
      strategy:"I <b>lit the bottle back into the frame</b> with constructed rim light, then built the milk and fruit dynamics in layers, each with its own shadow and contact point against the glass. The magenta-to-blush gradient does the separation work the original packshot couldn't.",
      impact:"Hover the card in the grid to scrub the full before-and-after transformation."
    }
  },
  {
    title:"Vatika Olive Hair Oil &#8212; Key Visual", client:"Photoshop Study", year:"2023",
    role:"Compositing &#183; Retouching", img:"vatika-oil.jpg",
    loop:"vatika-ba.mp4", stage:"img", gallery:["vatika-ba-cover.jpg"],
    flag:{t:"Hover &#9656; Before/After",c:"hov"},
    tools:["Photoshop","Compositing","Retouching","Colour"],
    b:{
      context:"Key visual study for Vatika's olive multivitamin hair oil.",
      challenge:"A translucent product. Oil in clear glass picks up whatever sits behind it, so every background change breaks the product's own colour.",
      strategy:"The composition splits white against olive green, which meant <b>grading the bottle twice</b> and blending the two states across the seam. Oil ribbons and olives were composited with depth of field matched to the bottle's focal plane, so the foreground fruit sits in front of the glass rather than beside it.",
      impact:"Hover the card in the grid to scrub the full before-and-after transformation."
    }
  }]
},
{
  id:"posters", short:"Posters", name:"Posters &amp; Key Art", cols:4, ar:"3/4",
  blurb:"Single-frame work &#8212; broadcast key art, a published book cover, event credentials and local campaign posters.",
  items:[
  {
    title:"&#1575;&#1604;&#1605;&#1580;&#1607;&#1608;&#1604; &#8212; Series Poster", client:"Sudan National TV", year:"2026",
    role:"Key Art", img:"al-majhoul.jpg", stage:"img", flag:{t:"Broadcast",c:""},
    tools:["Photoshop","Illustrator","Arabic Typography"],
    b:{
      context:"The official poster for Al-Majhoul (The Unknown), a television drama series broadcast on Sudanese National TV.",
      challenge:"Broadcast key art has to work as a schedule thumbnail, a social asset and a printed poster &#8212; and it has to set genre expectation in under a second.",
      strategy:"<b>The composition withholds.</b> Faces are partially obscured and the palette is pulled toward the cold end, so the poster promises tension without spelling out the plot. Arabic and Latin type are balanced rather than stacked, which keeps the title legible in both reading directions.",
      impact:"Official key art for a nationally broadcast drama series."
    }
  },
  {
    title:"I'm Still Here &#8212; Book Cover", client:"Ahmed Haj Elfadul", year:"2026",
    role:"Cover Design", img:"im-still-here.jpg", stage:"img",
    tools:["Photoshop","Illustrator","Typography"],
    b:{
      context:"Cover design for a novel by the Sudanese author Ahmed Haj Elfadul.",
      challenge:"A cover has one job at thumbnail size: communicate the book's register before anyone reads the title. Literary fiction has to signal weight without becoming austere.",
      strategy:"The design is built around <b>a single held image rather than a composed scene</b>, so it stays readable when it shrinks to a listing thumbnail. Typography is set quietly and given room &#8212; the title carries the tension, not the treatment.",
      impact:"A cover that holds at shelf scale and at thumbnail scale."
    }
  },
  {
    title:"WPU Spring Festival &#8212; Credentials", client:"World Peace University", year:"2024",
    role:"Event Identity &#183; Design", img:"wpu-badge.jpg",
    hoverImg:"wpu-badge-mockup.jpg", stage:"img", gallery:["wpu-badge-mockup.jpg"],
    flag:{t:"Hover &#9656; Mockup",c:"hov"},
    tools:["Photoshop","Illustrator","Print","Mockup"],
    b:{
      context:"Event branding for World Peace University's Welcome Spring Festival &#8212; organiser credentials produced as part of a full collateral set.",
      challenge:"Event collateral has to be produced as a family. Badges, brochure and signage are seen minutes apart by the same people, and any drift between them reads as disorganisation.",
      strategy:"<b>One botanical duotone system applied across every surface.</b> The badge holds a single flower in pink monochrome so that role titles stay the loudest element on it &#8212; which is the badge's actual job at an event, where people read them at a glance and from a distance.",
      impact:"Hover the card to see the design applied in mockup."
    }
  },
  {
    title:"Her Gym &#8212; Campaign Poster", client:"Her Gym, Cairo", year:"2024",
    role:"Art Direction &#183; Design", img:"her-gym.jpg", stage:"img",
    tools:["Photoshop","Illustrator","Print"],
    b:{
      context:"An advertising poster for a women's fitness centre in Cairo.",
      challenge:"Gym advertising defaults to intensity &#8212; high contrast, shouting type, aspirational bodies. That register doesn't serve a women-only space where the appeal is the environment, not the intimidation.",
      strategy:"The poster leads with <b>atmosphere and legibility instead of aggression</b>. Type hierarchy is set so the offer stays readable from across a street, and the colour work keeps the piece warm rather than clinical.",
      impact:"A local advertising asset that speaks to the audience the space was actually built for."
    }
  },
  {
    title:"JUCE MASTER &#8212; Promo Poster", client:"JUCE MASTER", year:"2023",
    role:"Design", img:"juce-master.jpg", stage:"img",
    tools:["Photoshop","Illustrator"],
    b:{
      context:"A promotional poster for an independent artisan juice maker.",
      challenge:"A one-person operation with no brand system, no photography budget, and a product that has to look fresh to sell at all.",
      strategy:"<b>Colour does the selling.</b> The poster is built on the fruit's own palette at full saturation, with the product name set large enough to function as the logo the business didn't yet have. Everything is designed to survive a phone screen and a printed A3 equally.",
      impact:"A single asset doing the work of a brand identity."
    }
  },
  {
    title:"KARKAP Travel &amp; Tourism", client:"KARKAP Agency", year:"2021",
    role:"Design &#183; Campaign", img:"karkap.png", stage:"img",
    tools:["Photoshop","Illustrator","Retouching"],
    b:{
      context:"Promotional assets for KARKAP, a travel agency working the domestic Sudanese tourism market &#8212; produced alongside the Mother Nature retouching work as part of a wider push on local travel.",
      challenge:"Domestic tourism has to overcome familiarity: persuading people that what's already near them is worth travelling to.",
      strategy:"The design treats local destinations with the <b>visual language usually reserved for international travel advertising</b> &#8212; strong single-image compositions, confident type, no clutter. Framing the familiar as a destination is the entire argument.",
      impact:"Campaign assets for a market that rarely receives this level of treatment."
    }
  }]
},
{
  id:"print", short:"Print", name:"Print &amp; Social", cols:2, ar:"16/9",
  blurb:"Landscape collateral &#8212; a folded programme designed to the fold, and an educational post that explains itself in one frame.",
  items:[
  {
    title:"WPU Spring Festival &#8212; Trifold", client:"World Peace University", year:"2024",
    role:"Print Design", img:"wpu-trifold.jpg",
    hoverImg:"wpu-trifold-mockup.jpg", stage:"img", gallery:["wpu-trifold-back.jpg","wpu-trifold-mockup.jpg"],
    flag:{t:"Hover &#9656; Mockup",c:"hov"},
    tools:["Illustrator","Photoshop","Print Production"],
    b:{
      context:"The printed programme for the WPU Welcome Spring Festival, produced alongside the organiser credentials.",
      challenge:"Six panels, a fold pattern that changes the reading order, and a programme that has to stay scannable while someone is standing up holding it.",
      strategy:"<b>Laid out to the fold rather than to the flat sheet.</b> Each panel is designed to work as its own reveal, and the schedule sits on the panel that opens first. The botanical duotone from the badge system carries straight across, so the two pieces are unmistakably one event.",
      impact:"Print-ready collateral, mocked up for client sign-off."
    }
  },
  {
    title:"B2B vs B2C &#8212; Explainer Post", client:"Educational Series", year:"2024",
    role:"Concept &#183; Design", img:"b2b-b2c-post.jpg", stage:"img",
    tools:["Photoshop","Illustrator","Arabic Typography"],
    b:{
      context:"An educational social post explaining the difference between B2B and B2C transactions to an Arabic-speaking business audience.",
      challenge:"Two abstract acronyms that people routinely confuse &#8212; and a format that gives you one image to fix it.",
      strategy:"<b>One concrete example carries both definitions.</b> The frame tears down the middle: on one side Samsung manufacturing iPhone screens for Apple, on the other a customer buying the finished phone. Same supply chain, two entirely different relationships &#8212; the split is the explanation. Colour temperature separates the halves so the eye reads two states before it reads a single word.",
      impact:"A single-frame explanation that doesn't need a caption to work."
    }
  }]
},
{
  id:"culinary", short:"Culinary", name:"Culinary &amp; Hospitality Imagery", cols:3, ar:"4/5",
  blurb:"Food, dessert and beverage photography with the poster design that carries it &#8212; shot, styled, retouched and published in-house for two hospitality clients.",
  items:[
  {
    title:"Blue Berry Mojeto", client:"Basbousa &amp; More Cafe", year:"2024",
    role:"Photography &#183; Styling &#183; Poster Design", img:"basbousa-blueberry-mojeto.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Illustrator"],
    b:{
      context:"Menu photography and paid-social advertising for Basbousa &amp; More, a dessert and specialty-coffee house where I handled the full visual production and ran the local marketing.",
      challenge:"A layered blue drink is the hardest item on a caf&#233; menu to photograph honestly. The colour blows out under warm interior light, and the gradient that makes it worth ordering flattens into a single block.",
      strategy:"Shot in the caf&#233;'s own brass-and-timber setting so the cold blue reads as <b>deliberate contrast rather than a colour cast</b>. Exposure was set for the glass rather than the room, then the background was brought back in post so the run from cyan to deep blue survives intact. The title block is keyed to the drink's own blue and locked to the upper third, clear of the mint and lemon.",
      impact:"A feed-ready ad that doubles as menu photography, built in the house template used across the whole drinks range."
    }
  },
  {
    title:"Gishta Basbousa", client:"Basbousa &amp; More Cafe", year:"2024",
    role:"Photography &#183; Styling &#183; Poster Design", img:"basbousa-gishta.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Illustrator"],
    b:{
      context:"The signature dessert in the Basbousa &amp; More range, shot for menu and social use.",
      challenge:"Basbousa is a genuinely difficult subject &#8212; a beige square on a plate. Photographed flat it reads as a slab, and the cream layer that justifies the price disappears entirely.",
      strategy:"<b>The cross-section is the product</b>, so the camera sits low and close on a three-quarter angle where the semolina, cream and base all read as separate strata. A deep green plate was chosen against the warm crumb for separation, and that same green carries the title bar so the poster and the food share one palette.",
      impact:"The layering sells the dessert before the caption does."
    }
  },
  {
    title:"Cinnamon Basbousa", client:"Basbousa &amp; More Cafe", year:"2024",
    role:"Photography &#183; Styling &#183; Poster Design", img:"basbousa-cinnamon.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Illustrator"],
    b:{
      context:"A flavour variant within the same dessert range, produced to the established house template.",
      challenge:"Variants of one product have to be told apart at thumbnail size while still reading as part of the same family. Two beige squares photographed identically are two wasted posts.",
      strategy:"<b>Props carry the flavour before the caption does.</b> Cinnamon quills sit in the near foreground at shallow depth of field, so the sense of the spice arrives ahead of the word. The title block is keyed to a burnt orange drawn from the dusting on the cream, which separates it instantly from the green Gishta frame in the feed.",
      impact:"A recognisable variant inside a consistent series &#8212; distinct at a glance, unmistakably the same brand."
    }
  },
  {
    title:"Lotus Frapp&#233;", client:"Basbousa &amp; More Cafe", year:"2024",
    role:"Photography &#183; Styling &#183; Poster Design", img:"basbousa-lotus-frap.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Illustrator"],
    b:{
      context:"The hero blended-coffee drink in the Basbousa &amp; More range.",
      challenge:"Blended coffee has a very short window. The crema separates and the cream collapses within about two minutes of the drink being built, which leaves no time to be finding the frame.",
      strategy:"<b>Everything was set on a stand-in glass first</b> &#8212; framing, focus, lighting and prop placement &#8212; then the hero drink was swapped in and shot immediately. Caramel drizzle and biscuit crumb were placed for the camera rather than for the counter. The backdrop drops to near-black, a departure from the rest of the range, so the whipped cream and caramel keep their highlights.",
      impact:"The highest-contrast frame in the set, and the one used to lead the campaign."
    }
  },
  {
    title:"Sudanese Coffee", client:"Basbousa &amp; More Cafe", year:"2024",
    role:"Photography &#183; Styling &#183; Poster Design", img:"basbousa-sudanese-coffee.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Illustrator"],
    b:{
      context:"The cultural anchor of the menu, shot as part of the same social series.",
      challenge:"Black coffee in a small cup is the least photogenic item on any menu, and it also carries more meaning for this audience than anything else on it. Overproducing it would have been the wrong answer.",
      strategy:"<b>Restraint.</b> The cup sits centred on a warm wooden tray with roasted beans as the only prop, and the frame is left quiet &#8212; no steam trick, no splash, no clutter. It is lit so the surface of the coffee holds one clean reflection, which is the single highlight in the shot. The title is set in plain black on white, the most neutral treatment in the range.",
      impact:"The quietest image in the series and the one that anchors the caf&#233;'s identity."
    }
  },
  {
    title:"Extra Food &#8212; Sheesh Meal", client:"Extra Food Restaurant", year:"2024",
    role:"Food Photography &#183; Post", img:"extra-food.jpg", stage:"img",
    tools:["Photography","Lighting","Photoshop","Styling"],
    b:{
      context:"Commercial food photography for Extra Food, a Syrian grill house, shot for menu boards, delivery listings and social.",
      challenge:"Grilled meat is the hardest food subject to photograph well &#8212; grey under flat light, greasy under hard light, and cooling fast. This frame also had to carry a complete combo: meat, fries, salad, sauces and two drinks, without collapsing into clutter.",
      strategy:"<b>Lit for texture along the char rather than across it</b>, so the grill marks read as depth instead of shadow. The tray was built to lead the eye &#8212; fries and skewers on the diagonal, sauces and bottles stepped back into softer focus &#8212; and shot outdoors against foliage so the red tray and the branding stay the only saturated elements in the frame.",
      impact:"A single frame doing menu, delivery-platform and social duty for a small independent kitchen."
    }
  }]
},
{
  id:"retouching", short:"Retouching", name:"Editorial Retouching &amp; Colour Grading", cols:2, ar:"4/5",
  blurb:"Where the grade is the work &#8212; a two-colour portrait study shot on a phone, and landscape material taken to campaign finish.",
  items:[
  {
    title:"RED &#8212; Editorial Study 01", client:"Self-Directed", year:"2021",
    role:"Photography &#183; Retouching &#183; Grade", img:"red-1.jpg",
    stage:"img", gallery:["red-2.jpg"], flag:{t:"Shot on iPhone",c:""},
    tools:["iPhone","Photoshop","Frequency Separation","Duotone Grade"],
    b:{
      context:"A self-directed editorial photography study exploring a strict two-colour grade &#8212; black and red, nothing else.",
      challenge:"The whole series was shot on an iPhone. The real constraint isn't resolution, it's dynamic range and skin tone under a hard grade, which is exactly where phone sensors fall apart.",
      strategy:"<b>Retouching carries what the sensor couldn't.</b> Skin was rebuilt with frequency separation before any grade was applied, so the colour work had clean material underneath it. The grade itself is a controlled duotone: red is allowed to clip in the highlights but never in the skin, which keeps the subject readable inside an aggressive palette.",
      impact:"A cohesive editorial set produced with a phone and Photoshop."
    }
  },
  {
    title:"RED &#8212; Editorial Study 02", client:"Self-Directed", year:"2021",
    role:"Photography &#183; Retouching &#183; Grade", img:"red-2.jpg", stage:"img",
    flag:{t:"Shot on iPhone",c:""},
    tools:["iPhone","Photoshop","Duotone Grade"],
    b:{
      context:"The second frame from the RED editorial study.",
      challenge:"Series consistency across separate sittings &#8212; this frame had different ambient light and needed to match the first one exactly.",
      strategy:"Rather than matching by eye, I <b>matched by channel</b>: setting the black point and red curve identically across both frames, then adjusting subject exposure inside that fixed grade. Consistency is built into the process instead of corrected afterwards.",
      impact:"Two frames that read as one shoot."
    }
  },
  {
    title:"Mother Nature &#8212; Retouch &amp; Grade", client:"Sudanese Nature Creator", year:"2021",
    role:"Retouching &#183; Colour Grading", img:"mother-nature-1.jpg",
    span:2, ar:"16/9",
    stage:"img", gallery:["mother-nature-2.jpg"],
    tools:["Photoshop","Lightroom","Dodge &amp; Burn","Selective Colour"],
    b:{
      context:"High-end retouching and colour grading for a prominent Sudanese nature and travel creator, produced alongside the KARKAP tourism work as part of a wider push on domestic Sudanese travel.",
      challenge:"Natural landscape material that had to look elevated without looking synthetic &#8212; over-graded nature photography loses exactly the credibility it needs to sell a destination.",
      strategy:"<b>Restraint in the grade, precision in the retouch.</b> Local contrast and dodge-and-burn do most of the shaping, so the light reads as though it were captured that way. Saturation is pushed selectively &#8212; vegetation and sky handled separately rather than globally &#8212; which keeps the frame from tipping into postcard.",
      impact:"Portfolio-grade imagery for a creator whose audience is the tourism market itself."
    }
  }]
},
{
  id:"heritage", short:"Heritage", name:"Heritage &amp; Destination Imagery", cols:1, ar:"16/9",
  blurb:"Documentary tourism photography at Sudan's UNESCO-listed Nubian necropolis, shot to sell a destination rather than to admire a monument.",
  items:[
  {
    title:"Tajoj Tourism &#8212; Pyramids of Mero&#235;", client:"Tajoj Tourism Agency", year:"2018",
    role:"Photography &#183; Post", img:"tajoj-meroe.jpg", stage:"img",
    tools:["Photography","Lightroom","Photoshop"],
    b:{
      context:"Documentary tourism photography for Tajoj, shot at the Mero&#235; pyramids &#8212; Sudan's UNESCO-listed Nubian royal necropolis.",
      challenge:"Mero&#235; has been photographed as an empty monument for a century. An agency selling trips needs the opposite: proof that people actually go there.",
      strategy:"I shot for <b>presence, not for the postcard</b>. Sudanese visitors stay in frame and at scale against the pyramids, which does two things at once &#8212; it gives the structures a human measure, and it shows a prospective traveller someone like them already standing there.",
      impact:"Documentary imagery that functions as a sales argument for domestic tourism."
    }
  }]
}
];
