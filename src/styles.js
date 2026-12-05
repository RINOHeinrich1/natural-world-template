export const CSS = `
:host{display:block;width:100%;min-height:100%;color:#31482b;contain:none;overflow:visible;scroll-behavior:smooth}
:host(.nw-scroll-frame){display:block;min-height:0;height:var(--nw-viewport-height,100dvh);max-height:var(--nw-viewport-height,100dvh);overflow-y:auto;overflow-x:hidden;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
button,input,textarea{font:inherit}
button{cursor:pointer}
a{color:inherit}
.nw-app{--nw-ink:#31482b;--nw-deep:#334f29;--nw-sage:#7f9f6a;--nw-leaf:#5e7945;--nw-cream:#f1f0df;--nw-lime:#dff69a;--nw-radius:15px;background:var(--nw-cream);color:var(--nw-ink);font-family:var(--nw-body-font,Arial,Helvetica,sans-serif);line-height:1.5;overflow-x:clip;overflow-y:visible;isolation:isolate;font-size:15px}
.nw-app h1,.nw-app h2,.nw-app h3,.nw-app h4,.nw-app p{margin:0}
.nw-app h1,.nw-app h2,.nw-app h3,.nw-app h4{font-family:var(--nw-heading-font,'Trebuchet MS',Arial,sans-serif);letter-spacing:-.055em;line-height:1.045;font-weight:800}
.nw-app h1{font-size:clamp(3.2rem,6.4vw,7.2rem);max-width:890px}
.nw-app h2{font-size:clamp(2.5rem,4.5vw,5rem)}
.nw-app h3{font-size:clamp(1.5rem,2.5vw,2.7rem)}
.nw-app button{transition:transform .2s ease,background .2s ease,opacity .2s ease}
.nw-app button:not(:disabled):hover{transform:translateY(-2px)}
.nw-app button:focus-visible,.nw-app a:focus-visible,.nw-app textarea:focus-visible,.nw-app input:focus-visible{outline:3px solid var(--nw-lime);outline-offset:3px}
.nw-container{width:min(100% - 80px,1280px);margin:0 auto}
.nw-overline{font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;margin-bottom:22px!important}
.nw-hero{min-height:620px;height:min(77vh,830px);position:relative;background:#263c28;color:var(--nw-cream);display:flex;flex-direction:column;justify-content:space-between}
.nw-hero-image,.nw-hero-shade{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.nw-hero-image{object-position:center 38%;filter:saturate(.8)}
.nw-hero-shade{pointer-events:none;background:linear-gradient(90deg,rgba(13,28,20,.71) 0%,rgba(13,28,20,.38) 47%,rgba(13,28,20,.03) 100%),linear-gradient(0deg,rgba(8,18,12,.54),transparent 47%)}
.nw-topbar{z-index:1;position:relative;display:flex;justify-content:space-between;align-items:center;padding-top:27px}
.nw-wordmark{display:flex;align-items:center;gap:13px;color:var(--nw-ink)}
.nw-wordmark-light{color:var(--nw-cream)}
.nw-wordmark-text{display:flex;flex-direction:column;gap:2px;line-height:1.1}
.nw-wordmark strong{max-width:230px;font-size:20px;letter-spacing:-.055em;line-height:.96}
.nw-wordmark small{font-size:9px;font-weight:700;letter-spacing:.14em;margin-top:3px;opacity:.85}
.nw-mark{display:flex;width:51px;height:51px;min-width:51px;border-radius:50%;border:2px solid currentColor;position:relative;align-items:center;justify-content:center;overflow:hidden}
.nw-mark-ring{width:38px;height:38px;border:1px solid currentColor;border-radius:50%;position:absolute}
.nw-mark-tree{width:25px;height:25px;position:absolute;bottom:7px;border-bottom:1px solid currentColor;transform:rotate(45deg)}
.nw-mark-tree:before,.nw-mark-tree:after{content:'';position:absolute;border:1.4px solid currentColor;border-left:0;border-bottom:0}
.nw-mark-tree:before{width:18px;height:18px;left:3px;top:3px}.nw-mark-tree:after{width:11px;height:11px;left:6px;top:6px}
.nw-nav{display:flex;align-items:center;gap:35px;font-size:12px;font-weight:700}
.nw-nav .nw-nav-link{background:transparent;border:0;color:inherit;font-size:12px;font-weight:700;padding:4px 0}.nw-nav .nw-nav-link:hover{text-decoration:underline}
.nw-nav button:not(.nw-nav-link){background:var(--nw-lime);color:var(--nw-deep);border:0;padding:13px 25px;border-radius:100px;font-size:12px;font-weight:800}
.nw-hero-copy{position:relative;z-index:1;padding:40px 0 84px}
.nw-hero-eyebrow{font-size:11px;letter-spacing:.18em;font-weight:800;display:block;margin-bottom:23px}
.nw-hero-copy p{font-size:clamp(15px,1.6vw,20px);max-width:445px;margin-top:24px;line-height:1.55;opacity:.92}
.nw-hero-index{position:absolute;bottom:30px;right:max(40px,calc((100% - 1280px)/2));font-size:10px;letter-spacing:.18em;opacity:.8;z-index:1}
.nw-green-ribbon{background:var(--nw-deep);color:var(--nw-cream)}
.nw-ribbon-content{min-height:95px;display:flex;align-items:center;justify-content:space-between;gap:25px}
.nw-ribbon-content p{font-size:17px;letter-spacing:-.01em}
.nw-ribbon-content button{background:var(--nw-lime);border:0;border-radius:6px;color:var(--nw-deep);padding:13px 20px;display:flex;align-items:center;gap:35px;font-size:12px;font-weight:800}
.nw-mission-section{padding:100px 0 88px}
.nw-mission-head{display:grid;grid-template-columns:1.25fr .75fr;align-items:end;gap:110px}
.nw-mission-head h2{max-width:765px}.nw-mission-head>p{max-width:420px;line-height:1.65;font-size:17px;padding-bottom:12px}
.nw-benefits{border-top:1px solid rgba(49,72,43,.22);padding:24px 0 26px}
.nw-benefits-grid{display:grid;grid-template-columns:1.2fr repeat(3,1fr);gap:14px;align-items:stretch}
.nw-benefits-heading{display:flex;flex-direction:column;justify-content:flex-end;padding:24px 18px 18px 0}.nw-benefits-heading h3{font-size:clamp(25px,2.2vw,35px);max-width:245px}.nw-benefits-heading .nw-overline{font-size:10px}
.nw-benefit{min-height:255px;background:#8aa778;border-radius:var(--nw-radius);padding:25px;display:flex;flex-direction:column;align-items:flex-start;position:relative;color:white}
.nw-benefit-2{background:var(--nw-leaf)}.nw-benefit-3{background:var(--nw-deep)}
.nw-symbol{border:1px solid currentColor;border-radius:50%;display:grid;place-items:center;width:43px;height:43px;font-size:25px;font-weight:400;line-height:1;margin-bottom:auto}
.nw-benefit h4{font-size:clamp(16px,1.5vw,20px);letter-spacing:-.025em;line-height:1.18;max-width:180px;margin:35px 0 10px}
.nw-benefit p{font-size:12px;line-height:1.5;max-width:205px;opacity:.94}.nw-benefit-count{position:absolute;right:25px;top:30px;font-size:10px;opacity:.6}
.nw-impact-section{position:relative;background:var(--nw-deep);color:var(--nw-cream);min-height:640px;padding:90px 0;overflow:hidden}
.nw-impact-photo,.nw-impact-scrim{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.nw-impact-photo{object-position:left center;filter:saturate(.9)}
.nw-impact-scrim{pointer-events:none;background:linear-gradient(90deg,rgba(19,36,24,.60),rgba(29,54,29,.38) 54%,rgba(27,46,27,.48))}
.nw-impact-grid{position:relative;z-index:1;display:grid;grid-template-columns:1fr .8fr;gap:80px}
.nw-impact-copy{max-width:570px}.nw-impact-copy h2{font-size:clamp(2.8rem,5vw,5.6rem)}.nw-impact-copy>p:last-child{font-size:17px;margin-top:23px;max-width:300px}
.nw-metric-stack{display:flex;flex-direction:column;gap:16px}.nw-metric-card{background:var(--nw-cream);color:var(--nw-ink);padding:28px 30px;min-height:130px;display:grid;grid-template-columns:150px 1fr;align-items:center;gap:15px;border-radius:var(--nw-radius)}
.nw-metric-value{font-family:var(--nw-heading-font,'Trebuchet MS',Arial,sans-serif);font-size:clamp(29px,3vw,43px);line-height:.95;letter-spacing:-.06em}.nw-metric-label{font-size:13px;line-height:1.5;max-width:210px}
.nw-testimonials-section{padding:95px 0 105px}.nw-section-top{margin-bottom:45px}.nw-section-top h2{max-width:850px}
.nw-testimonials-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.nw-testimonial{border:1px solid rgba(49,72,43,.34);padding:27px;min-height:310px;border-radius:var(--nw-radius);display:flex;flex-direction:column}
.nw-portrait{height:96px;width:96px;object-fit:cover;border-radius:50%;margin-bottom:30px}
.nw-quote{font-size:15px;line-height:1.65;margin-bottom:30px!important;max-width:350px}
.nw-person{margin-top:auto;display:flex;gap:5px;flex-direction:column}.nw-person strong{font-size:12px}.nw-person span{font-size:11px;opacity:.72}
.nw-conversation-section{border-top:1px solid rgba(49,72,43,.18);padding:110px 0 125px;scroll-margin-top:30px}
.nw-conversation-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:90px;align-items:center}
.nw-conversation-intro{display:flex;flex-direction:column;align-items:flex-start}.nw-conversation-intro h2{max-width:570px}.nw-conversation-intro>p:nth-of-type(2){max-width:390px;margin-top:25px;line-height:1.7;font-size:17px}.nw-small-flower{font-size:120px;line-height:1;color:#86a56e;margin-top:38px;font-weight:normal}
.nw-conversation-card{background:#fbfaf0;border:1px solid rgba(49,72,43,.14);border-radius:var(--nw-radius);box-shadow:0 20px 70px rgba(41,58,34,.065);min-height:405px;overflow:hidden}
.nw-conversation-content{padding:38px}.nw-panel-kicker{font-size:10px;letter-spacing:.14em;font-weight:800;color:var(--nw-leaf);display:flex;align-items:center;gap:8px;margin-bottom:19px}
.nw-online-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#6fa86e}
.nw-conversation-card h3{font-size:29px;margin:0 0 14px}.nw-muted{color:#64715f;font-size:13px;line-height:1.6}
.nw-identity-form{display:flex;flex-direction:column;gap:17px;margin-top:28px}.nw-field{display:flex;flex-direction:column;gap:7px}.nw-field span{font-size:12px;font-weight:700}.nw-field input{width:100%;padding:13px 14px;min-height:47px;border:1px solid #d8decf;background:var(--nw-cream);border-radius:7px;outline:none;color:var(--nw-ink);font-size:14px}
.nw-consent{font-size:11px;display:flex;align-items:flex-start;gap:9px;color:#5e6959;line-height:1.45}.nw-consent input{accent-color:var(--nw-deep);margin:3px 0 0}.nw-consent-link{font-size:11px;text-decoration:underline;margin-top:-12px}.nw-local-privacy{background:transparent;color:var(--nw-ink);border:0;padding:0;text-align:left;width:max-content}
.nw-action-button{margin-top:4px;border:0;background:var(--nw-deep);color:white;min-height:49px;padding:12px 18px;border-radius:8px;display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700}
.nw-chat-live{display:flex;flex-direction:column;height:510px}.nw-chat-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding:26px 28px 18px;border-bottom:1px solid #e5e7d9}.nw-chat-head h3{font-size:23px;margin:0}.nw-chat-head .nw-panel-kicker{margin-bottom:9px}.nw-close-chat{background:transparent;border:1px solid #cbd4c4;border-radius:50px;padding:8px 12px;font-size:10px;color:var(--nw-ink)}
.nw-chat-scroll{padding:22px 25px;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:16px}.nw-chat-message{display:flex;align-items:flex-start;gap:9px;max-width:92%}.nw-chat-message-user{margin-left:auto;justify-content:flex-end}.nw-chat-avatar{display:grid;place-items:center;border-radius:50%;background:var(--nw-leaf);color:white;width:28px;height:28px;min-width:28px;font-size:13px;font-weight:800}.nw-chat-bubble{background:var(--nw-cream);padding:12px 16px;border-radius:4px 13px 13px 13px;font-size:13px;line-height:1.6;overflow-wrap:anywhere}.nw-chat-bubble p{white-space:pre-wrap}.nw-chat-message-user .nw-chat-bubble{background:var(--nw-deep);color:#fff;border-radius:13px 4px 13px 13px}.nw-typing{letter-spacing:.1em}.nw-chat-ended{text-align:center;font-size:12px;color:#76806f;margin:16px 0!important}
.nw-chat-compose{margin:0 18px 18px;display:flex;gap:10px;border:1px solid #d7dfcd;background:var(--nw-cream);border-radius:12px;padding:8px}.nw-chat-compose textarea{resize:none;background:transparent;border:0;outline:0;min-height:40px;max-height:100px;flex:1;padding:10px 8px;color:var(--nw-ink);font-size:13px}.nw-send-button{border:0;border-radius:8px;background:var(--nw-deep);color:white;width:43px;align-self:flex-end;height:43px;font-size:23px}.nw-send-button:disabled{opacity:.5;cursor:wait}
.nw-attachments{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}.nw-media-button{background:transparent;padding:0;border:0}.nw-response-img{width:140px;max-height:130px;object-fit:cover;border-radius:6px}.nw-media-link{font-size:11px;border:1px solid #cbd4c4;padding:5px;border-radius:6px}
.nw-resource-section{background:#e5ead7;padding:65px 0}.nw-resource-heading{margin-bottom:25px}.nw-resource-heading h2{font-size:33px}.nw-gallery{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.nw-gallery-item{border:0;padding:0;text-align:left;background:transparent;color:var(--nw-ink);font-size:12px;font-weight:700}.nw-gallery-photo{width:100%;height:180px;object-fit:cover;border-radius:var(--nw-radius);margin-bottom:9px}.nw-links{display:flex;flex-wrap:wrap;gap:9px;margin-top:20px}.nw-link-item{background:var(--nw-cream);border:1px solid #ced7c5;display:flex;gap:30px;padding:10px 15px;border-radius:50px;font-size:12px}
.nw-final-banner{height:530px;position:relative;color:var(--nw-cream);background:var(--nw-deep)}.nw-final-image,.nw-final-dark{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.nw-final-image{object-position:center 37%}.nw-final-dark{pointer-events:none;background:linear-gradient(90deg,rgba(17,33,21,.76) 0%,rgba(17,33,21,.28) 55%,rgba(17,33,21,.05))}.nw-final-copy{position:relative;z-index:1;padding-top:70px}.nw-final-copy h2{max-width:800px}.nw-final-copy button{margin-top:33px;border:1px solid #e1eacb;background:transparent;color:inherit;padding:13px 19px;border-radius:50px;font-size:12px;font-weight:700}
.nw-footer{background:var(--nw-deep);color:var(--nw-cream);padding:26px 0}.nw-footer-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:65px;align-items:stretch}.nw-footer-brand{display:flex;flex-direction:column;min-height:380px;padding:34px 0 18px}.nw-footer-brand h3{max-width:280px;margin-top:35px;color:var(--nw-lime);font-size:28px}.nw-footer-brand address{display:flex;flex-direction:column;gap:4px;font-size:12px;font-style:normal;margin-top:auto;line-height:1.5}.nw-footer-brand address a{text-decoration:none}.nw-footer-brand small{font-size:10px;margin-top:23px;opacity:.7}.nw-footer-image{width:100%;height:410px;object-fit:cover;border-radius:var(--nw-radius)}
/* Legal content is navigable like a full page, not an external dependency. */
.nw-site-home[hidden],.nw-legal-page[hidden],[hidden]{display:none!important}
.nw-footer-legal{display:flex;flex-direction:column;align-items:flex-start;gap:7px;margin-top:22px}
.nw-footer-legal-title{font-size:11px!important;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px!important;color:var(--nw-lime)}
.nw-footer-legal-link{padding:2px 0;border:0;background:transparent;color:var(--nw-cream);font-size:12px;text-align:left;text-decoration:underline;text-decoration-color:#d5e5c36e;text-underline-offset:3px}
.nw-footer-legal-link:hover{color:var(--nw-lime)}
.nw-legal-page{min-height:100dvh;background:var(--nw-cream);display:flex;flex-direction:column}
.nw-legal-header{background:var(--nw-deep);color:var(--nw-cream);padding:23px 0}
.nw-legal-header-inner{display:flex;align-items:center;justify-content:space-between;gap:20px}
.nw-legal-back{border:1px solid #d1ddbf;background:transparent;color:inherit;font-weight:700;font-size:13px;border-radius:40px;padding:12px 18px}
.nw-legal-article{flex:1;padding-top:105px;padding-bottom:115px;max-width:980px}
.nw-legal-context{font-size:13px;opacity:.75;margin-bottom:20px!important}
.nw-legal-article h1{font-size:clamp(2.7rem,6.7vw,5.5rem);margin-bottom:32px}
.nw-legal-introduction{font-size:19px;line-height:1.7;color:var(--nw-leaf);max-width:760px;margin-bottom:60px!important;white-space:pre-wrap}
.nw-legal-content{border-top:1px solid #bdc8ad}
.nw-legal-block{padding:30px 0;border-bottom:1px solid #bdc8ad}
.nw-legal-block h2{font-size:clamp(1.4rem,3.5vw,2.1rem);letter-spacing:-.035em;margin-bottom:14px!important}
.nw-legal-block p{font-size:16px;line-height:1.85;white-space:pre-wrap;overflow-wrap:anywhere}
.nw-legal-page-footer{padding:30px 0;background:var(--nw-deep);color:var(--nw-cream);font-size:12px}
.nw-legal-page-footer>.nw-container{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.nw-legal-siblings{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.nw-legal-siblings button{color:var(--nw-lime);background:transparent;border:0;text-decoration:underline;font-size:12px}
@media (max-width:950px){.nw-container{width:min(100% - 50px,1280px)}.nw-hero{height:700px}.nw-mission-head{gap:45px}.nw-benefits-grid{grid-template-columns:repeat(3,1fr)}.nw-benefits-heading{grid-column:1/-1;min-height:130px}.nw-benefits-heading h3{max-width:650px}.nw-impact-grid{gap:40px}.nw-metric-card{grid-template-columns:1fr;gap:10px}.nw-conversation-grid{gap:35px}.nw-testimonial{padding:20px}}
@media (max-width:650px){
 .nw-container{width:calc(100% - 36px)}.nw-app{font-size:14px}.nw-app h1{font-size:clamp(2.6rem,11vw,4.3rem)}.nw-app h2{font-size:clamp(2.35rem,8.6vw,3.6rem)}
 .nw-hero{height:600px;min-height:600px}.nw-hero-image{object-position:48% center}.nw-hero-shade{pointer-events:none;background:linear-gradient(90deg,rgba(12,25,16,.67),rgba(12,25,16,.18)),linear-gradient(0deg,rgba(10,20,12,.65),transparent 70%)}
 .nw-topbar{padding-top:19px}.nw-wordmark{gap:8px}.nw-wordmark strong{font-size:15px;max-width:180px}.nw-wordmark small{font-size:7px}.nw-mark{height:38px;width:38px;min-width:38px}.nw-mark-ring{height:29px;width:29px}.nw-mark-tree{transform:scale(.7) rotate(45deg)}
 .nw-nav .nw-nav-link{display:none}.nw-nav button{padding:10px 16px}.nw-hero-copy{padding-bottom:85px}.nw-hero-eyebrow{font-size:9px}.nw-hero-copy p{font-size:15px;max-width:300px}.nw-hero-index{right:18px;bottom:20px}
 .nw-ribbon-content{min-height:103px;gap:15px}.nw-ribbon-content p{font-size:14px;max-width:225px}.nw-ribbon-content button{padding:11px 12px;gap:9px;font-size:10px;white-space:nowrap}
 .nw-mission-section{padding:70px 0 60px}.nw-mission-head{grid-template-columns:1fr;gap:20px}.nw-mission-head>p{font-size:14px}.nw-overline{font-size:9px!important;margin-bottom:15px!important}
 .nw-benefits{padding:18px 0}.nw-benefits-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.nw-benefits-heading{grid-column:1/-1;min-height:120px}.nw-benefits-heading h3{font-size:26px}.nw-benefit{padding:15px 12px;min-height:228px;border-radius:10px}.nw-symbol{width:30px;height:30px;font-size:18px}.nw-benefit h4{font-size:14px;margin:30px 0 8px}.nw-benefit p{font-size:10px;line-height:1.45}.nw-benefit-count{display:none}
 .nw-impact-section{padding:66px 0}.nw-impact-grid{grid-template-columns:1fr;gap:32px}.nw-impact-copy h2{max-width:490px}.nw-impact-copy>p:last-child{font-size:14px}.nw-metric-stack{gap:9px}.nw-metric-card{grid-template-columns:115px 1fr;padding:18px;min-height:92px}.nw-metric-value{font-size:30px}.nw-metric-label{font-size:11px}.nw-impact-scrim{pointer-events:none;background:linear-gradient(90deg,rgba(17,34,20,.78),rgba(17,34,20,.5))}
 .nw-testimonials-section{padding:65px 0}.nw-section-top{margin-bottom:25px}.nw-testimonials-grid{grid-template-columns:1fr;gap:12px}.nw-testimonial{min-height:unset;display:grid;grid-template-columns:78px 1fr;column-gap:18px;align-items:start;padding:20px}.nw-portrait{width:74px;height:74px;grid-row:span 2;margin:0}.nw-quote{font-size:13px;margin-bottom:13px!important}.nw-person{margin-top:0}
 .nw-conversation-section{padding:65px 0}.nw-conversation-grid{grid-template-columns:1fr;gap:32px}.nw-conversation-intro h2{max-width:440px}.nw-conversation-intro>p:nth-of-type(2){font-size:14px}.nw-small-flower{display:none}.nw-conversation-content{padding:25px}.nw-chat-head{padding:20px}.nw-close-chat{max-width:120px;line-height:1.2}.nw-chat-scroll{padding:18px}.nw-chat-live{height:485px}
 .nw-gallery{grid-template-columns:repeat(2,1fr)}.nw-gallery-photo{height:145px}.nw-final-banner{height:440px}.nw-final-copy{padding-top:50px}.nw-final-copy h2{font-size:clamp(2.4rem,9vw,4.2rem)}
 .nw-legal-article{padding-top:65px;padding-bottom:70px}.nw-legal-introduction{font-size:16px;margin-bottom:35px!important}.nw-legal-header-inner{gap:10px}.nw-legal-back{font-size:11px;padding:9px 12px}
 .nw-footer{padding:18px 0}.nw-footer-grid{grid-template-columns:1fr;gap:25px}.nw-footer-brand{min-height:310px;padding:15px 0}.nw-footer-image{height:260px}.nw-footer-brand h3{font-size:26px}
}
@media (max-width:380px){.nw-benefits-grid{grid-template-columns:1fr}.nw-benefits-heading{min-height:100px}.nw-benefit{min-height:165px;padding:20px}.nw-benefit h4{font-size:19px;margin:14px 0 6px}.nw-benefit p{font-size:12px;max-width:240px}.nw-symbol{width:33px;height:33px}.nw-ribbon-content button{font-size:9px}}
@media (prefers-reduced-motion:reduce){.nw-app *, .nw-app *:before,.nw-app *:after{scroll-behavior:auto!important;transition:none!important}}

/* Navigation and bounded section catalogue (V2). */
.nw-menu-toggle{display:none;background:var(--nw-lime);color:var(--nw-deep);border:0;border-radius:8px;padding:8px 13px;font-size:24px;line-height:1.25}
.nw-topbar{z-index:5;gap:16px}.nw-nav{flex-wrap:wrap;justify-content:flex-end;gap:clamp(12px,2.5vw,35px)}.nw-nav a{text-decoration:none}.nw-nav a:hover{text-decoration:underline}
.nw-standalone-header{background:var(--nw-deep);color:var(--nw-cream);padding:0 0 20px}.nw-brand-logo{width:51px;height:51px;object-fit:contain;flex:none}
.nw-cover-slot .nw-hero-copy{margin-top:auto}.nw-section-slot{scroll-margin-top:12px;min-width:0}.nw-conversation-section{scroll-margin-top:12px}
.nw-standard-section{padding:clamp(35px,6vw,90px) 0;background:var(--nw-section-bg,var(--nw-cream));color:var(--nw-section-fg,var(--nw-ink));font-family:var(--nw-section-font,var(--nw-body-font,Arial,sans-serif));overflow-wrap:anywhere}
.nw-standard-section h2,.nw-standard-section h3{font-family:var(--nw-section-font,var(--nw-heading-font,Arial,sans-serif))}.nw-standard-description{margin-top:18px!important;white-space:pre-wrap;max-width:72ch}
.nw-standard-heading{margin-bottom:22px}.nw-standard-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:18px}.nw-standard-card{border:1px solid currentColor;border-radius:var(--nw-radius);padding:20px;display:grid;gap:12px;min-width:0}.nw-standard-card h3{font-size:1.4rem}.nw-standard-card small{opacity:.8}
.nw-standard-image{width:100%;max-height:420px;object-fit:cover;border-radius:var(--nw-radius)}.nw-standard-split{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:32px}.nw-standard-cover{position:relative;display:grid;min-height:280px;align-items:center}.nw-standard-cover>.nw-standard-image{position:absolute;inset:0;height:100%;max-height:none;filter:brightness(.48)}.nw-standard-cover-copy{position:relative;padding:clamp(20px,5vw,60px);overflow-wrap:anywhere}.nw-standard-cover:has(>.nw-standard-image) .nw-standard-cover-copy{color:white}
.nw-chat-icon{width:18px;height:15px;border:2px solid currentColor;border-radius:5px;position:relative;flex:none}.nw-chat-icon:after{content:'';position:absolute;left:2px;bottom:-5px;width:5px;height:5px;border-left:2px solid currentColor;transform:skewY(-35deg)}
.nw-floating-chat{position:fixed;z-index:20;bottom:max(16px,env(safe-area-inset-bottom));right:max(16px,env(safe-area-inset-right));display:flex;align-items:center;gap:9px;max-width:calc(100% - 32px);border:1px solid var(--nw-cream);background:var(--nw-deep);color:var(--nw-cream);padding:12px 18px;border-radius:40px;box-shadow:0 4px 18px #0003;font-weight:700;font-size:13px}
.nw-chat-message,.nw-chat-bubble{min-width:0}.nw-chat-bubble{max-width:100%}.nw-source-card{border:1px solid #80907077;border-radius:8px;padding:9px;margin-top:9px;min-width:0;overflow-wrap:anywhere}.nw-source-field{margin-top:7px}.nw-source-label{font-weight:700;opacity:.82;font-size:.9em}.nw-source-resource{margin-top:5px;min-width:0}.nw-source-preview{display:block;max-width:100%;max-height:260px;border-radius:6px}.nw-source-preview[hidden]{display:none}audio.nw-source-preview,video.nw-source-preview{width:100%;min-width:0}.nw-source-link{display:block;text-decoration:underline;overflow-wrap:anywhere}.nw-source-pending{margin-top:8px;opacity:.8;font-size:.9em}
@media(max-width:950px){.nw-menu-toggle{display:block;flex:none}.nw-nav{display:none;position:absolute;top:100%;right:0;width:min(340px,100%);background:var(--nw-deep);color:var(--nw-cream);padding:15px;border-radius:12px;box-shadow:0 8px 25px #0004;max-height:65vh;overflow-y:auto;align-items:stretch}.nw-nav.nw-menu-open{display:flex;flex-direction:column}.nw-nav.nw-menu-open .nw-nav-link{display:block;text-align:left;padding:10px 8px;font-size:14px}.nw-nav button:not(.nw-nav-link){padding:12px 18px}.nw-standard-split{grid-template-columns:1fr}}
@media(max-width:650px){.nw-brand-logo{width:38px;height:38px}.nw-floating-chat{padding:10px 14px;bottom:12px;right:12px}.nw-standard-cover-copy{padding:22px}.nw-standard-grid{grid-template-columns:1fr}}
`;
